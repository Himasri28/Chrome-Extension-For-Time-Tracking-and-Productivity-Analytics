function displayData() {
  chrome.storage.local.get("timeData", (data) => {
    const container = document.getElementById("stats");
    container.innerHTML = "";
    if (!data.timeData) return;
    for (const [site, seconds] of Object.entries(data.timeData)) {
      const minutes = (seconds / 60).toFixed(2);
      container.innerHTML += `<p>${site}: ${minutes} min</p>`;
    }
  });
}

document.getElementById("clear").addEventListener("click", () => {
  chrome.storage.local.clear();
  displayData();
});

displayData();
