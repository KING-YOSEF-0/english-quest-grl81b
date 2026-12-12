/* Part 1 + Part 2 application controller. */
(function () {
  const $ = (id) => document.getElementById(id);
  const welcome = $("welcomeScreen");
  const dashboard = $("dashboardScreen");
  const form = $("registrationForm");
  const nameInput = $("studentName");

  function renderStats(profile) {
    if (!profile) return;
    $("studentGreeting").textContent = profile.name;
    $("profileName").textContent = profile.name;
    if ($("xpValue")) $("xpValue").textContent = profile.xp || 0;
    if ($("hintValue")) $("hintValue").textContent = profile.hints || 0;
    if ($("questValue")) $("questValue").textContent = profile.sideQuestsCompleted || 0;
    if ($("progressValue")) $("progressValue").textContent = Math.min(100, Math.round(((profile.completedTopics || []).filter(id => !id.includes("-mastery")).length / 26) * 100)) + "%";
    if ($("studyTimeValue")) $("studyTimeValue").textContent = formatTime(profile.totalStudySeconds || 0);
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const hrs = Math.floor(mins / 60);
    return hrs ? `${hrs}h ${mins % 60}m` : `${mins}m`;
  }

  function showDashboard(profile) {
    renderStats(profile);
    welcome.classList.add("hidden");
    dashboard.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showWelcome() {
    dashboard.classList.add("hidden");
    welcome.classList.remove("hidden");
    nameInput.value = "";
    nameInput.focus();
  }

  const savedProfile = window.EnglishQuestProfile.get();
  if (savedProfile && savedProfile.name) showDashboard(savedProfile);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const profile = window.EnglishQuestProfile.save(nameInput.value);
    if (!profile) {
      $("formError").textContent = "Please enter a name to begin.";
      return;
    }
    $("formError").textContent = "";
    showDashboard(profile);
  });

  $("changeNameButton").addEventListener("click", showWelcome);



  if ($("exportProgressButton")) $("exportProgressButton").addEventListener("click", function () {
    try { window.EnglishQuestProgress.exportProgress(); }
    catch (error) { if ($("backupMessage")) $("backupMessage").textContent = error.message; }
  });

  if ($("importProgressInput")) $("importProgressInput").addEventListener("change", async function (event) {
    try {
      const profile = await window.EnglishQuestProgress.importProgress(event.target.files[0]);
      if (profile) {
        renderStats(profile);
        if ($("backupMessage")) $("backupMessage").textContent = "Progress restored successfully for " + profile.name + ".";
      }
    } catch (error) {
      if ($("backupMessage")) $("backupMessage").textContent = error.message || "Could not restore this backup.";
    }
    event.target.value = "";
  });

  window.addEventListener("quest:updated", event => renderStats(event.detail));
})();