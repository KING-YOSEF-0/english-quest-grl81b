/* Timed side quests. Timer counts only while the page is visible and focused. */
(function () {
  const INTERVAL_SECONDS = 5 * 60;
  let elapsed = 0;
  let lastTick = Date.now();
  let intervalId = null;
  let currentQuest = null;
  let answered = false;

  const quests = [
    {
      title: "The Missing Verb",
      prompt: "They ___ playing cricket.",
      options: ["is", "are", "am"],
      answer: "are",
      clue: "They is a plural subject. Which form of 'be' goes with you, we, and they?",
      explanation: "'They' is plural, so we use 'are'. The correct sentence is: They are playing cricket.",
      difficulty: "Starter"
    },
    {
      title: "Subject–Verb Detective",
      prompt: "My brother ___ to school every day.",
      options: ["go", "goes", "going"],
      answer: "goes",
      clue: "My brother means one person. In the simple present, what happens to the verb with he/she/it?",
      explanation: "'My brother' is singular (he), so the simple-present verb takes -s/-es: goes.",
      difficulty: "Starter"
    },
    {
      title: "Find the Adjective",
      prompt: "The clever student solved the puzzle. Which word describes the student?",
      options: ["student", "solved", "clever"],
      answer: "clever",
      clue: "An adjective describes a noun. Look for the word that tells us what kind of student.",
      explanation: "'Clever' describes the noun 'student', so it is an adjective.",
      difficulty: "Starter"
    }
  ];
  let questIndex = 0;

  function visible() { return !document.hidden && document.hasFocus(); }

  function tick() {
    const now = Date.now();
    const delta = Math.max(0, Math.floor((now - lastTick) / 1000));
    lastTick = now;
    if (visible()) {
      elapsed += delta;
      window.EnglishQuestGame.addStudySeconds(delta);
      if (elapsed >= INTERVAL_SECONDS) {
        elapsed = 0;
        openNext();
      }
    }
    updateCountdown();
  }

  function updateCountdown() {
    const node = document.getElementById("sideQuestCountdown");
    if (!node) return;
    const remaining = INTERVAL_SECONDS - elapsed;
    const mins = Math.floor(remaining / 60);
    const secs = remaining % 60;
    node.textContent = `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function openNext() {
    currentQuest = quests[questIndex % quests.length];
    questIndex += 1;
    answered = false;
    const modal = document.getElementById("sideQuestModal");
    document.getElementById("sideQuestTitle").textContent = currentQuest.title;
    document.getElementById("sideQuestDifficulty").textContent = currentQuest.difficulty;
    document.getElementById("sideQuestPrompt").textContent = currentQuest.prompt;
    document.getElementById("sideQuestOptions").innerHTML = currentQuest.options.map(option =>
      `<button class="quest-option" type="button" data-answer="${option.replace(/"/g, "&quot;")}">${option}</button>`
    ).join("");
    document.getElementById("sideQuestFeedback").textContent = "";
    document.getElementById("sideQuestFeedback").className = "quest-feedback";
    document.getElementById("sideQuestHintText").textContent = "";
    document.getElementById("sideQuestHintButton").disabled = false;
    document.getElementById("sideQuestSubmit").disabled = false;
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const modal = document.getElementById("sideQuestModal");
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }

  function selectedAnswer() {
    const selected = document.querySelector(".quest-option.selected");
    return selected ? selected.dataset.answer : "";
  }

  function submit() {
    if (!currentQuest || answered) return;
    const answer = selectedAnswer();
    if (!answer) {
      document.getElementById("sideQuestFeedback").textContent = "Choose an answer first.";
      return;
    }
    answered = true;
    const correct = answer.toLowerCase() === currentQuest.answer.toLowerCase();
    window.EnglishQuestGame.recordSideQuest(correct);
    const feedback = document.getElementById("sideQuestFeedback");
    feedback.className = "quest-feedback " + (correct ? "correct" : "incorrect");
    feedback.textContent = correct
      ? "Correct! +10 XP. " + currentQuest.explanation
      : "Not quite. Correct answer: " + currentQuest.answer + ". " + currentQuest.explanation;
    document.getElementById("sideQuestSubmit").disabled = true;
    document.getElementById("sideQuestHintButton").disabled = true;
    document.getElementById("sideQuestClose").textContent = "Continue";
  }

  function showHint() {
    if (!currentQuest || answered) return;
    const result = window.EnglishQuestHints.request();
    const feedback = document.getElementById("sideQuestHintText");
    if (!result.ok) {
      feedback.textContent = "Not enough XP. You need 30 XP for another hint.";
      return;
    }
    feedback.textContent = "HINT: " + currentQuest.clue;
    document.getElementById("sideQuestHintButton").disabled = true;
    window.dispatchEvent(new CustomEvent("quest:updated", { detail: window.EnglishQuestProfile.get() }));
  }

  function start() {
    document.getElementById("sideQuestOptions").addEventListener("click", event => {
      const button = event.target.closest(".quest-option");
      if (!button || answered) return;
      document.querySelectorAll(".quest-option").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
    });
    document.getElementById("sideQuestSubmit").addEventListener("click", submit);
    document.getElementById("sideQuestHintButton").addEventListener("click", showHint);
    document.getElementById("sideQuestClose").addEventListener("click", closeModal);
    document.getElementById("practiceSideQuestButton").addEventListener("click", openNext);
    document.addEventListener("visibilitychange", () => { lastTick = Date.now(); });
    window.addEventListener("focus", () => { lastTick = Date.now(); });
    window.addEventListener("blur", () => { lastTick = Date.now(); });
    lastTick = Date.now();
    intervalId = window.setInterval(tick, 1000);
    updateCountdown();
  }

  window.addEventListener("DOMContentLoaded", start);
})();