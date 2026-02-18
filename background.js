const GUIDE_URL = chrome.runtime.getURL('guide.html');

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: GUIDE_URL });
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(['ma_enabled'], (stored) => {
    if (typeof stored.ma_enabled === 'undefined') {
      chrome.storage.local.set({ ma_enabled: true });
    }
  });
});
