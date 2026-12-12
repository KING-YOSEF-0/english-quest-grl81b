/* Reusable lesson engine: renders lesson sections, bilingual summaries and topic progress. */
(function () {
  const $ = id => document.getElementById(id);
  let activeWorldId = "world1";
  let activeTopicId = null;
  let sectionIndex = 0;

  function worlds() { return window.ENGLISH_QUEST_WORLDS || []; }
  function findWorld(id) { return worlds().find(w => w.id === id); }
  function findTopic(world, id) { return world && world.topics.find(t => t.id === id); }
  function profile() { return window.EnglishQuestProfile.get(); }
  function completed(id) { return (profile()?.completedTopics || []).includes(id); }

  function openLibrary(worldId) {
    activeWorldId = worldId || "world1";
    activeTopicId = null;
    $("dashboardScreen").classList.add("hidden");
    $("lessonLibraryScreen").classList.remove("hidden");
    renderTopicList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToDashboard() {
    $("lessonLibraryScreen").classList.add("hidden");
    $("lessonViewScreen").classList.add("hidden");
    $("dashboardScreen").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderTopicList() {
    const world = findWorld(activeWorldId);
    $("libraryWorldTitle").textContent = world.title;
    $("libraryWorldDescription").textContent = world.description;
    const list = $("topicList");
    list.innerHTML = "";
    world.topics.forEach((topic, index) => {
      const isDone = completed(topic.id);
      const ready = topic.status === "ready";
      const card = document.createElement("article");
      card.className = "topic-row" + (isDone ? " topic-done" : "") + (!ready ? " topic-unavailable" : "");
      const number = document.createElement("span");
      number.className = "topic-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const copy = document.createElement("div");
      copy.className = "topic-row-copy";
      const title = document.createElement("strong");
      title.textContent = topic.title;
      const sub = document.createElement("small");
      sub.textContent = isDone ? "Completed · revisit any time" : (ready ? "Lesson available · start learning" : "Content is being prepared");
      copy.append(title, sub);
      const action = document.createElement("button");
      action.type = "button";
      action.className = "topic-action";
      action.textContent = isDone ? "Review →" : (ready ? "Start →" : "Soon");
      action.disabled = !ready;
      if (ready) action.addEventListener("click", () => openLesson(world.id, topic.id));
      card.append(number, copy, action);
      list.append(card);
    });
    const doneCount = world.topics.filter(t => completed(t.id)).length;
    $("worldTopicProgress").textContent = `${doneCount} / ${world.topics.length} topics completed`;
  }

  function openLesson(worldId, topicId) {
    activeWorldId = worldId;
    activeTopicId = topicId;
    sectionIndex = 0;
    $("lessonLibraryScreen").classList.add("hidden");
    $("lessonViewScreen").classList.remove("hidden");
    renderLesson();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderLesson() {
    const world = findWorld(activeWorldId);
    const topic = findTopic(world, activeTopicId);
    if (!topic || topic.status !== "ready") return;
    $("lessonWorldLabel").textContent = `WORLD ${world.number} · ${world.title.toUpperCase()}`;
    $("lessonTitle").textContent = topic.title;
    $("lessonObjective").textContent = topic.objective || "Learn this topic step by step.";
    const sections = topic.sections || [];
    const section = sections[sectionIndex];
    $("lessonStepLabel").textContent = `LESSON ${sectionIndex + 1} OF ${sections.length}`;
    $("lessonStepTitle").textContent = section.heading;
    $("lessonEnglish").textContent = section.english;
    $("lessonRomanUrdu").textContent = section.romanUrdu;
    $("lessonExample").textContent = section.example || "";
    $("lessonTip").textContent = section.tip || "";
    $("lessonSectionProgress").style.width = `${((sectionIndex + 1) / sections.length) * 100}%`;
    $("lessonPrevious").disabled = sectionIndex === 0;
    $("lessonNext").textContent = sectionIndex === sections.length - 1 ? "Go to summary →" : "Next lesson step →";
    $("lessonContentPanel").classList.remove("hidden");
    $("lessonSummaryPanel").classList.add("hidden");
    $("lessonCompleteButton").classList.toggle("hidden", completed(topic.id));
    $("lessonAlreadyComplete").classList.toggle("hidden", !completed(topic.id));
  }

  function renderSummary() {
    const topic = findTopic(findWorld(activeWorldId), activeTopicId);
    $("lessonContentPanel").classList.add("hidden");
    $("lessonSummaryPanel").classList.remove("hidden");
    $("summaryEnglishList").innerHTML = "";
    $("summaryUrduList").innerHTML = "";
    (topic.summary?.english || []).forEach(line => {
      const li = document.createElement("li"); li.textContent = line; $("summaryEnglishList").append(li);
    });
    (topic.summary?.romanUrdu || []).forEach(line => {
      const li = document.createElement("li"); li.textContent = line; $("summaryUrduList").append(li);
    });
    $("summaryVocabulary").innerHTML = "";
    (topic.vocabulary || []).forEach(item => {
      const row = document.createElement("div"); row.className = "vocab-row";
      const word = document.createElement("strong"); word.textContent = item.word;
      const meaning = document.createElement("span"); meaning.textContent = item.meaning;
      const urdu = document.createElement("small"); urdu.textContent = item.urdu;
      row.append(word, meaning, urdu); $("summaryVocabulary").append(row);
    });
    $("lessonCompleteButton").classList.toggle("hidden", completed(topic.id));
    $("lessonAlreadyComplete").classList.toggle("hidden", !completed(topic.id));
  }

  function completeTopic() {
    const topic = findTopic(findWorld(activeWorldId), activeTopicId);
    if (completed(topic.id)) return;
    const updated = window.EnglishQuestProfile.update(p => {
      p.completedTopics.push(topic.id);
      p.xp += 25;
      return p;
    });
    window.dispatchEvent(new CustomEvent("quest:updated", { detail: updated }));
    $("lessonCompleteButton").classList.add("hidden");
    $("lessonAlreadyComplete").classList.remove("hidden");
    $("lessonAlreadyComplete").textContent = "Topic completed · +25 XP earned!";
  }

  function init() {
    $("enterWorldButton").addEventListener("click", () => openLibrary("world1"));
    const world2Button = $("enterWorld2Button");
    if (world2Button) world2Button.addEventListener("click", () => openLibrary("world2"));
    $("libraryBackButton").addEventListener("click", backToDashboard);
    $("lessonBackButton").addEventListener("click", () => {
      $("lessonViewScreen").classList.add("hidden");
      $("lessonLibraryScreen").classList.remove("hidden");
      renderTopicList();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $("lessonPrevious").addEventListener("click", () => {
      if (sectionIndex > 0) { sectionIndex--; renderLesson(); }
    });
    $("lessonNext").addEventListener("click", () => {
      const topic = findTopic(findWorld(activeWorldId), activeTopicId);
      if (sectionIndex < topic.sections.length - 1) { sectionIndex++; renderLesson(); }
      else renderSummary();
    });
    $("lessonCompleteButton").addEventListener("click", completeTopic);
    $("startTopicQuiz").addEventListener("click", () => window.EnglishQuestQuiz.open(activeTopicId));
    $("summaryBackToLesson").addEventListener("click", () => {
      sectionIndex = 0; renderLesson();
    });
    $("summaryBackToTopics").addEventListener("click", () => {
      $("lessonSummaryPanel").classList.add("hidden");
      $("lessonViewScreen").classList.add("hidden");
      $("lessonLibraryScreen").classList.remove("hidden");
      renderTopicList();
    });
    window.addEventListener("quest:updated", () => {
      if (!$("lessonLibraryScreen").classList.contains("hidden")) renderTopicList();
    });
  }

  window.EnglishQuestLessons = { openLibrary, openLesson };
  document.addEventListener("DOMContentLoaded", init);
})();