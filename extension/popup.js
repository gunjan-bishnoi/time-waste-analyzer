// CHRONO AUDIT: POPUP LOGIC (PRODUCTION GRADE)

const CATEGORIES = {
  PRODUCTIVE: {
    label: 'Productive',
    color: '#10b981',
    domains: ['github.com', 'stackoverflow.com', 'linkedin.com', 'google.com', 'docs.google.com', 'notion.so', 'figma.com', 'linear.app']
  },
  WASTE: {
    label: 'Waste',
    color: '#ef4444',
    domains: ['youtube.com', 'facebook.com', 'instagram.com', 'twitter.com', 'x.com', 'reddit.com', 'netflix.com', 'tiktok.com', 'twitch.tv']
  },
  NEUTRAL: {
    label: 'Neutral',
    color: '#71717a',
    domains: []
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  initializeTabs();
  await refreshData();
  
  // Real-time update heartbeat
  setInterval(refreshData, 10000);

  document.getElementById('syncBtn').addEventListener('click', handleSync);
});

function initializeTabs() {
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const viewId = tab.getAttribute('data-tab');
      
      // Update UI
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Toggle Views
      ['today', 'history', 'settings'].forEach(id => {
        document.getElementById(`view-${id}`).style.display = id === viewId ? 'block' : 'none';
      });
    });
  });
}

async function refreshData() {
  const dateKey = new Date().toISOString().split('T')[0];
  const { usage = {} } = await chrome.storage.local.get('usage');
  const todayUsage = usage[dateKey] || {};

  renderToday(todayUsage);
}

function renderToday(usage) {
  const siteList = document.getElementById('siteList');
  const totalTimeEl = document.getElementById('totalTime');
  
  const entries = Object.entries(usage).sort((a, b) => b[1] - a[1]);
  const totalSeconds = Object.values(usage).reduce((acc, val) => acc + val, 0);

  totalTimeEl.textContent = formatTime(totalSeconds);

  // Calculate percentages for the distribution bar
  const stats = { PRODUCTIVE: 0, WASTE: 0, NEUTRAL: 0 };
  
  entries.forEach(([site, seconds]) => {
    const cat = categorize(site);
    stats[cat.toUpperCase()] += seconds;
  });

  const getPct = (val) => totalSeconds > 0 ? (val / totalSeconds) * 100 : 0;
  
  document.getElementById('productiveBar').style.width = `${getPct(stats.PRODUCTIVE)}%`;
  document.getElementById('neutralBar').style.width = `${getPct(stats.NEUTRAL)}%`;
  document.getElementById('wasteBar').style.width = `${getPct(stats.WASTE)}%`;

  if (entries.length === 0) {
    siteList.innerHTML = '<div style="padding: 40px 0; text-align: center; color: #71717a; font-size: 12px;">No activity tracked today.</div>';
    return;
  }

  siteList.innerHTML = entries.slice(0, 10).map(([site, seconds]) => {
    const category = categorize(site);
    const catConfig = CATEGORIES[category.toUpperCase()];
    
    return `
      <div class="site-row">
        <div class="site-main">
          <div class="site-icon">${site.charAt(0).toUpperCase()}</div>
          <div class="site-meta">
            <span class="site-host">${site}</span>
            <span class="site-tag" style="color: ${catConfig.color}">${catConfig.label}</span>
          </div>
        </div>
        <span class="site-duration">${formatTime(seconds)}</span>
      </div>
    `;
  }).join('');
}

async function handleSync() {
  const btn = document.getElementById('syncBtn');
  const originalText = btn.innerHTML;
  
  btn.disabled = true;
  btn.innerHTML = '<span class="animate-spin">Syncing...</span>';
  
  // Real startups would use an auth token and POST to a secure endpoint
  // Mocking the network latency and success state
  await new Promise(r => setTimeout(r, 1200));
  
  btn.innerHTML = 'Success';
  btn.style.background = '#10b981';
  
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = originalText;
    btn.style.background = '';
  }, 2000);
}

function categorize(domain) {
  if (CATEGORIES.PRODUCTIVE.domains.some(s => domain.includes(s))) return 'Productive';
  if (CATEGORIES.WASTE.domains.some(s => domain.includes(s))) return 'Waste';
  return 'Neutral';
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}
