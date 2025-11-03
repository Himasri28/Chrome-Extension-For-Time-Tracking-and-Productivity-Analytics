let activeTab = null;
let startTime = null;
let timeData = {};

// ✅ Triggered when a tab finishes loading
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url && tab.url.startsWith("http")) {
    console.log("User visited:", tab.url);

    const website = new URL(tab.url).hostname;
    console.log("Website:", website);
  }
});

// ✅ When user switches tabs
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  // Save previous tab’s time
  if (activeTab && startTime) {
    const duration = (Date.now() - startTime) / 1000; // seconds
    timeData[activeTab] = (timeData[activeTab] || 0) + duration;
    chrome.storage.local.set({ timeData });
  }

  // Get newly active tab info
  const tab = await chrome.tabs.get(activeInfo.tabId);
  
  // ✅ Check if URL is valid before using it
  if (tab.url && tab.url.startsWith("http")) {
    activeTab = new URL(tab.url).hostname;
    startTime = Date.now();
  } else {
    activeTab = null;
    startTime = null;
  }
});

// ✅ Update when active tab reloads or completes loading
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.status === "complete" && tab.url && tab.url.startsWith("http")) {
    activeTab = new URL(tab.url).hostname;
    startTime = Date.now();
  }
});

// ✅ Save time every few seconds
setInterval(() => {
  if (activeTab && startTime) {
    const duration = (Date.now() - startTime) / 1000;
    timeData[activeTab] = (timeData[activeTab] || 0) + duration;
    startTime = Date.now();
    chrome.storage.local.set({ timeData });
  }
}, 5000);
