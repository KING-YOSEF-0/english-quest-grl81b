/* Student profile + persistent game state.
   Storage is local to this browser/device. Export a backup to move devices. */
(function () {
  const STORAGE_KEY = "englishQuest.student.v1";
  const defaults = {
    xp: 0,
    hints: 5,
    completedTopics: [],
    unlockedWorld: 1,
    sideQuestsCompleted: 0,
    sideQuestCorrect: 0,
    sideQuestAttempted: 0,
    totalStudySeconds: 0,
    lastSideQuestAt: null,
    progressVersion: 2
  };

  function normalize(profile) {
    const safe = { ...defaults, ...(profile || {}) };
    safe.xp = Math.max(0, Number(safe.xp) || 0);
    safe.hints = Math.max(0, Number(safe.hints) || 0);
    safe.completedTopics = Array.isArray(safe.completedTopics) ? safe.completedTopics : [];
    safe.unlockedWorld = Math.min(4, Math.max(1, Number(safe.unlockedWorld) || 1));
    safe.sideQuestsCompleted = Math.max(0, Number(safe.sideQuestsCompleted) || 0);
    safe.sideQuestCorrect = Math.max(0, Number(safe.sideQuestCorrect) || 0);
    safe.sideQuestAttempted = Math.max(0, Number(safe.sideQuestAttempted) || 0);
    safe.totalStudySeconds = Math.max(0, Number(safe.totalStudySeconds) || 0);
    safe.progressVersion = 2;
    return safe;
  }

  function saveProfile(profile) {
    const safe = normalize(profile);
    safe.lastSavedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    return safe;
  }

  window.EnglishQuestProfile = {
    get() {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        return raw ? normalize(raw) : null;
      } catch (error) {
        console.warn("Could not read student profile.", error);
        return null;
      }
    },
    save(name) {
      const cleanName = String(name || "").trim().replace(/\s+/g, " ").slice(0, 24);
      if (!cleanName) return null;
      const existing = this.get();
      const profile = normalize(existing || {
        name: cleanName,
        createdAt: new Date().toISOString()
      });
      profile.name = cleanName;
      profile.lastSeenAt = new Date().toISOString();
      return saveProfile(profile);
    },
    update(mutator) {
      const current = this.get();
      if (!current) return null;
      const next = mutator({ ...current }) || current;
      return saveProfile(next);
    },
    replace(profile) {
      if (!profile || typeof profile !== "object" || !String(profile.name || "").trim()) {
        throw new Error("This backup does not contain a valid student profile.");
      }
      return saveProfile(normalize(profile));
    },
    clear() {
      localStorage.removeItem(STORAGE_KEY);
    },
    storageKey: STORAGE_KEY
  };
})();