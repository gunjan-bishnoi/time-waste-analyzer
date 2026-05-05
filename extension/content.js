// CHRONO AUDIT: CONTENT SCRIPT
// Reports activity to the background script to refine idle detection.

let lastActivity = Date.now();
const REPORT_THRESHOLD = 30000; // Report activity every 30 seconds

function reportActivity() {
  const now = Date.now();
  if (now - lastActivity > REPORT_THRESHOLD) {
    chrome.runtime.sendMessage({ type: 'ACTIVITY_PING' });
    lastActivity = now;
  }
}

// User interactions
['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
  window.addEventListener(event, reportActivity, { passive: true });
});

console.log('[Chrono] Content monitor active.');
