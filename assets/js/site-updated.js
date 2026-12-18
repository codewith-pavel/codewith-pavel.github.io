(function() {
  const updatedTime = document.getElementById("site-updated-time");
  if (!updatedTime) {
    return;
  }

  const updatedAt = new Date(updatedTime.dateTime);
  if (Number.isNaN(updatedAt.getTime())) {
    return;
  }

  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60]
  ];
  const formatter = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

  function updateTimeframe() {
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - updatedAt.getTime()) / 1000));
    if (elapsedSeconds < 60) {
      updatedTime.textContent = "just now";
      return;
    }

    const [unit, secondsPerUnit] = units.find(function(entry) {
      return elapsedSeconds >= entry[1];
    });
    const value = Math.round(elapsedSeconds / secondsPerUnit);
    updatedTime.textContent = formatter.format(-value, unit);
  }

  updateTimeframe();
  window.setInterval(updateTimeframe, 60000);
})();