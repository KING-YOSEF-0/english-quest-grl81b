/* Progress backup / restore. The JSON file contains only this browser's English Quest profile. */
(function () {
  function exportProgress() {
    const profile = window.EnglishQuestProfile.get();
    if (!profile) throw new Error("No student progress is available to export.");
    const payload = {
      app: "ENGLISH-QUEST",
      formatVersion: 1,
      exportedAt: new Date().toISOString(),
      profile
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "english-quest-progress-" + profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function importProgress(file) {
    if (!file) return;
    const text = await file.text();
    const data = JSON.parse(text);
    if (data.app !== "ENGLISH-QUEST" || !data.profile) {
      throw new Error("This is not a valid English Quest progress backup.");
    }
    const restored = window.EnglishQuestProfile.replace(data.profile);
    window.dispatchEvent(new CustomEvent("quest:updated", { detail: restored }));
    return restored;
  }

  window.EnglishQuestProgress = { exportProgress, importProgress };
})();