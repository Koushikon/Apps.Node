// 1. Fetch data immediately when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  fetchData();

  // 2. Set up a repeating alarm to fetch new data every 5 minutes
  chrome.alarms.create("fetchApiData", { periodInMinutes: 5 });
});

// 3. Listen for the alarm to trigger
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "fetchApiData") {
    fetchData();
  }
});

// 4. The actual API call
async function fetchData() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();

    // 5. Save the data to Chrome's local storage
    chrome.storage.local.set({ apiUsers: data });
    console.log("Background fetch successful and saved to storage.");
  } catch (error) {
    console.error("Failed to fetch API data:", error);
  }
}
