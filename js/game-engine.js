/* English Quest game engine: XP, hints, side quests, study time and progression. */
(function () {
  const Profile = () => window.EnglishQuestProfile;
  const HINT_COST = 30;
  const SIDE_QUEST_XP = 10;
  const FREE_HINTS_AT_START = 5;

  function profileOrThrow() {
    const p = Profile().get();
    if (!p) throw new Error("Create a student profile before playing.");
    return p;
  }

  function awardXP(amount, reason) {
    const value = Math.max(0, Math.floor(Number(amount) || 0));
    const updated = Profile().update(p => {
      p.xp += value;
      p.lastAward = { amount: value, reason: reason || "Activity", at: new Date().toISOString() };
      return p;
    });
    emit("quest:updated", updated);
    return updated;
  }

  function spendHint() {
    const p = profileOrThrow();
    if (p.hints > 0) {
      const updated = Profile().update(s => { s.hints -= 1; return s; });
      emit("quest:updated", updated);
      return { ok: true, source: "free", remaining: updated.hints, profile: updated };
    }
    if (p.xp < HINT_COST) return { ok: false, reason: "not-enough-xp", cost: HINT_COST, xp: p.xp };
    const updated = Profile().update(s => { s.xp -= HINT_COST; return s; });
    emit("quest:updated", updated);
    return { ok: true, source: "purchased", cost: HINT_COST, profile: updated };
  }

  function recordSideQuest(correct) {
    const updated = Profile().update(p => {
      p.sideQuestAttempted += 1;
      if (correct) {
        p.sideQuestCorrect += 1;
        p.sideQuestsCompleted += 1;
        p.xp += SIDE_QUEST_XP;
      }
      p.lastSideQuestAt = new Date().toISOString();
      return p;
    });
    emit("quest:updated", updated);
    return updated;
  }

  function addStudySeconds(seconds) {
    const amount = Math.max(0, Math.floor(seconds || 0));
    if (!amount) return;
    const updated = Profile().update(p => { p.totalStudySeconds += amount; return p; });
    emit("quest:updated", updated);
  }

  function getProgressPercent() {
    const p = Profile().get();
    if (!p) return 0;
    // Topic count will be connected to the full syllabus in later content stages.
    return Math.min(100, Math.round((p.completedTopics.length / 26) * 100));
  }

  function emit(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail }));
  }

  window.EnglishQuestGame = {
    awardXP, spendHint, recordSideQuest, addStudySeconds,
    getProgressPercent,
    constants: { HINT_COST, SIDE_QUEST_XP, FREE_HINTS_AT_START }
  };
})();