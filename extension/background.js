// CHRONO AUDIT: BACKGROUND SERVICE WORKER
// Responsible for state management, tab tracking, and persistence.

let activeTabId = null;
let activeUrl = null;
let startTime = Date.now();

// Configuration
const SAVE_INTERVAL = 10; // Save every 10 seconds
const SYNC_INTERVAL = 60; // Sync with dashboard every minute (mock)

// Tracking Logic
async function trackCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  
  if (tab && tab.url && tab.url.startsWith('http')) {
    const url = new URL(tab.url).hostname;
    
    if (url !== activeUrl) {
      await saveDuration();
      activeUrl = url;
      startTime = Date.now();
    }
  } else {
    await saveDuration();
    activeUrl = null;
  }
}

async function saveDuration() {
  if (!activeUrl) return;
  
  const duration = Math.floor((Date.now() - startTime) / 1000);
  if (duration < 1) return;

  const dateKey = new Date().toISOString().split('T')[0];
  const { usage = {} } = await chrome.storage.local.get('usage');
  
  if (!usage[dateKey]) usage[dateKey] = {};
  usage[dateKey][activeUrl] = (usage[dateKey][activeUrl] || 0) + duration;
  
  await chrome.storage.local.set({ usage });
  console.log(`[Chrono] Logged ${duration}s for ${activeUrl}`);
}

// Events
chrome.tabs.onActivated.addListener(trackCurrentTab);
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') trackCurrentTab();
});

chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    saveDuration();
    activeUrl = null;
  } else {
    trackCurrentTab();
  }
});

// Idle Detection
chrome.idle.onStateChanged.addListener((state) => {
  if (state !== 'active') {
    saveDuration();
    activeUrl = null;
  } else {
    trackCurrentTab();
  }
});

// Periodic Save Heartbeat
chrome.alarms.create('save_heartbeat', { periodInMinutes: SAVE_INTERVAL / 60 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'save_heartbeat') {
    saveDuration();
    startTime = Date.now();
  }
});

console.log('[Chrono] Background tracker initialized.');
