const STORAGE_KEY = "dexter_eng_core_v2";
const CUSTOM_LESSONS_KEY = "dexter_eng_custom_lessons_v1";

const FALLBACK_EPISODES = [
  { id: "s01e01", number: 1, title: "Dexter (Пилот)", file: "data/s01e01.json", available: true }
];

const FALLBACK_S01E01 = {
  id: "s01e01",
  number: 1,
  title: "1 серия — Dexter",
  subtitle: "Майами, брызги крови, ночная охота и Кодекс Гарри",
  lessons: [
    {
      id: "s01e01-l1", number: 1, title: "Ночь в Майами",
      description: "Открывающая сцена 1 серии: Декстер выходит на ночную охоту и вводит зрителя в тему анализа крови.",
      isFinal: false,
      words: [
        { id: "w_tonight", en: "Tonight", transcription: "[təˈnaɪt]", ru: "сегодня ночью", context: "Знаковая фраза пилота перед выходом на охоту.", exampleEn: "Tonight's the night.", exampleRu: "Сегодня та самая ночь." },
        { id: "w_blood", en: "blood", transcription: "[blʌd]", ru: "кровь", context: "Основной материал работы Декстера в полиции Майами.", exampleEn: "I analyze blood spatter.", exampleRu: "Я анализирую брызги крови." },
        { id: "w_pattern", en: "pattern", transcription: "[ˈpætərn]", ru: "узор / закономерность", context: "Декстер читает форму капель, чтобы понять движение.", exampleEn: "Look at the pattern on the wall.", exampleRu: "Посмотри на узор на стене." },
        { id: "w_hunt", en: "hunt", transcription: "[hʌnt]", ru: "охота / охотиться", context: "Внутренний ритуал Декстера после смены.", exampleEn: "It is time to hunt.", exampleRu: "Пришло время охоты." }
      ],
      tasks: [
        { type: "choice", wordId: "w_tonight", prompt: "Как переводится «Tonight»?", options: ["сегодня ночью", "вчера утром", "завтра днём", "каждый год"], answer: "сегодня ночью" },
        { type: "reverse", wordId: "w_blood", prompt: "Выбери английский вариант для «кровь»", options: ["blood", "night", "pattern", "hunt"], answer: "blood" },
        { type: "fill", wordId: "w_pattern", prompt: "Контекст: «Look at the ___ on the wall.»", options: ["pattern", "blood", "tonight", "hunt"], answer: "pattern" },
        { type: "build", wordId: "w_hunt", prompt: "Собери фразу: «Пришло время охоты.»", tokens: ["It", "is", "time", "to", "hunt."], answer: ["It", "is", "time", "to", "hunt."] }
      ]
    },
    {
      id: "s01e01-l2", number: 2, title: "Работа в полиции",
      description: "Будни судмедэксперта: осмотр мест преступлений, сбор улик и разговоры с детективами.",
      isFinal: false,
      words: [
        { id: "w_crime_scene", en: "crime scene", transcription: "[kraɪm siːn]", ru: "место преступления", context: "Точка вызова убойного отдела Майами.", exampleEn: "See you at the crime scene.", exampleRu: "Увидимся на месте преступления." },
        { id: "w_evidence", en: "evidence", transcription: "[ˈevɪdəns]", ru: "улики / доказательства", context: "То, что связывает жертву и убийцу.", exampleEn: "The evidence never lies.", exampleRu: "Улики никогда не лгут." },
        { id: "w_lab", en: "lab", transcription: "[læb]", ru: "лаборатория", context: "Рабочее место Декстера, где он проверяет пробы.", exampleEn: "I need to take this to the lab.", exampleRu: "Мне нужно отнести это в лабораторию." },
        { id: "w_killer", en: "killer", transcription: "[ˈkɪlər]", ru: "убийца", context: "Цель как полиции, так и самого Декстера.", exampleEn: "This killer leaves no prints.", exampleRu: "Этот убийца не оставляет отпечатков." }
      ],
      tasks: [
        { type: "choice", wordId: "w_crime_scene", prompt: "Переведи «crime scene»", options: ["место преступления", "ночная смена", "участок", "архив"], answer: "место преступления" },
        { type: "reverse", wordId: "w_evidence", prompt: "Как по-английски «улики / доказательства»?", options: ["evidence", "lab", "killer", "scene"], answer: "evidence" },
        { type: "fill", wordId: "w_lab", prompt: "Контекст: «I need to take this to the ___.»", options: ["lab", "killer", "evidence", "night"], answer: "lab" },
        { type: "build", wordId: "w_killer", prompt: "Собери фразу: «Этот убийца не оставляет отпечатков.»", tokens: ["This", "killer", "leaves", "no", "prints."], answer: ["This", "killer", "leaves", "no", "prints."] }
      ]
    },
    {
      id: "s01e01-l3", number: 3, title: "Тёмный попутчик",
      description: "Внутренний монолог Декстера: маска обычного человека и скрытая сущность.",
      isFinal: false,
      words: [
        { id: "w_dark", en: "dark", transcription: "[dɑːrk]", ru: "тёмный", context: "Эпитет для скрытой стороны Декстера.", exampleEn: "My dark passenger is awake.", exampleRu: "Мой тёмный попутчик проснулся." },
        { id: "w_monster", en: "monster", transcription: "[ˈmɒnstər]", ru: "монстр", context: "Самооценка Декстера в разговоре с самим собой.", exampleEn: "I am a very neat monster.", exampleRu: "Я очень аккуратный монстр." },
        { id: "w_mask", en: "mask", transcription: "[mæsk]", ru: "маска", context: "Образ дружелюбного коллеги и брата Дебры.", exampleEn: "I wear a mask every day.", exampleRu: "Я ношу маску каждый день." },
        { id: "w_urge", en: "urge", transcription: "[ɜːrdʒ]", ru: "тяга / порыв", context: "Импульс, который требует выхода.", exampleEn: "I cannot ignore the urge.", exampleRu: "Я не могу игнорировать эту тягу." }
      ],
      tasks: [
        { type: "choice", wordId: "w_dark", prompt: "Что значит «dark»?", options: ["тёмный", "тихий", "чистый", "резкий"], answer: "тёмный" },
        { type: "reverse", wordId: "w_mask", prompt: "Выбери английский вариант для «маска»", options: ["mask", "urge", "monster", "dark"], answer: "mask" },
        { type: "fill", wordId: "w_urge", prompt: "Контекст: «I cannot ignore the ___.»", options: ["urge", "mask", "lab", "blood"], answer: "urge" },
        { type: "build", wordId: "w_monster", prompt: "Собери фразу: «Я очень аккуратный монстр.»", tokens: ["I", "am", "a", "very", "neat", "monster."], answer: ["I", "am", "a", "very", "neat", "monster."] }
      ]
    },
    {
      id: "s01e01-l4", number: 4, title: "Кодекс Гарри",
      description: "Правила выживания и отбора целей, которым Декстера научил приёмный отец.",
      isFinal: false,
      words: [
        { id: "w_code", en: "code", transcription: "[koʊd]", ru: "кодекс / свод правил", context: "Система правил Гарри Моргана.", exampleEn: "I always follow the code.", exampleRu: "Я всегда следую кодексу." },
        { id: "w_caught", en: "don't get caught", transcription: "[doʊnt ɡet kɔːt]", ru: "не попадись", context: "Главное правило безопасности.", exampleEn: "Rule number one: don't get caught.", exampleRu: "Правило номер один: не попадись." },
        { id: "w_proof", en: "proof", transcription: "[pruːf]", ru: "доказательство", context: "Убеждение в вине жертвы до начала действий.", exampleEn: "I need proof of guilt.", exampleRu: "Мне нужно доказательство вины." },
        { id: "w_rule", en: "rule", transcription: "[ruːl]", ru: "правило", context: "Любой пункт Кодекса, нарушать который нельзя.", exampleEn: "Never break the rule.", exampleRu: "Никогда не нарушай правило." }
      ],
      tasks: [
        { type: "choice", wordId: "w_code", prompt: "Переведи «code»", options: ["кодекс / свод правил", "ошибка", "допрос", "улика"], answer: "кодекс / свод правил" },
        { type: "reverse", wordId: "w_proof", prompt: "Как по-английски «доказательство»?", options: ["proof", "rule", "code", "hunt"], answer: "proof" },
        { type: "fill", wordId: "w_caught", prompt: "Контекст: «Rule number one: ___.»", options: ["don't get caught", "follow the code", "leave prints", "wake up"], answer: "don't get caught" },
        { type: "build", wordId: "w_rule", prompt: "Собери фразу: «Никогда не нарушай правило.»", tokens: ["Never", "break", "the", "rule."], answer: ["Never", "break", "the", "rule."] }
      ]
    },
    {
      id: "s01e01-l5", number: 5, title: "Финал серии",
      description: "Итоговая проверка по всем 4 урокам 1 серии: слова, обратный перевод, контекст и сборка фраз.",
      isFinal: true,
      words: [],
      tasks: [
        { type: "choice", wordId: "w_tonight", prompt: "Финал: что значит «Tonight's the night»?", options: ["Сегодня та самая ночь", "Завтра будет дождь", "Это место преступления", "Следуй кодексу"], answer: "Сегодня та самая ночь" },
        { type: "reverse", wordId: "w_crime_scene", prompt: "Финал: «место преступления» по-английски", options: ["crime scene", "blood spatter", "dark urge", "proof"], answer: "crime scene" },
        { type: "fill", wordId: "w_evidence", prompt: "Финал: «The ___ never lies.»", options: ["evidence", "mask", "rule", "lab"], answer: "evidence" },
        { type: "choice", wordId: "w_pattern", prompt: "Финал: переведи «pattern»", options: ["узор / закономерность", "маска", "тяга", "лаборатория"], answer: "узор / закономерность" },
        { type: "reverse", wordId: "w_urge", prompt: "Финал: «тяга / порыв» по-английски", options: ["urge", "hunt", "code", "killer"], answer: "urge" },
        { type: "fill", wordId: "w_code", prompt: "Финал: «I always follow the ___.»", options: ["code", "monster", "night", "print"], answer: "code" },
        { type: "build", wordId: "w_hunt", prompt: "Финал: собери «Пришло время охоты.»", tokens: ["It", "is", "time", "to", "hunt."], answer: ["It", "is", "time", "to", "hunt."] },
        { type: "build", wordId: "w_rule", prompt: "Финал: собери «Никогда не нарушай правило.»", tokens: ["Never", "break", "the", "rule."], answer: ["Never", "break", "the", "rule."] }
      ]
    }
  ]
};

const state = {
  view: "map",
  episodes: [],
  loadedEpisodes: {},
  customLessons: loadCustomLessons(),
  progress: loadProgress(),
  session: null,
  endlessWord: null,
  editorOpen: false,
  draftWords: [],
  draftTasks: []
};

function showFatalError(err) {
  const root = document.getElementById("app-view");
  if (!root) return;
  root.innerHTML = `
    <div class="card">
      <span class="badge">Ошибка запуска</span>
      <p class="context-note" style="color:var(--text);">${err?.message || String(err)}</p>
    </div>
  `;
}

window.addEventListener("error", (e) => showFatalError(e.error || e.message));

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completedLessons: [], learnedWords: {} };
  } catch {
    return { completedLessons: [], learnedWords: {} };
  }
}
function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  updateStats();
}

function loadCustomLessons() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_LESSONS_KEY)) || {};
  } catch {
    return {};
  }
}
function saveCustomLessons() {
  localStorage.setItem(CUSTOM_LESSONS_KEY, JSON.stringify(state.customLessons));
}

function updateStats() {
  const wEl = document.getElementById("stat-words");
  const lEl = document.getElementById("stat-lessons");
  if (wEl) wEl.textContent = Object.keys(state.progress.learnedWords).length;
  if (lEl) lEl.textContent = state.progress.completedLessons.length;
}

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__t);
  window.__t = setTimeout(() => el.classList.add("hidden"), 2600);
}

function validateEpisode(ep) {
  if (!ep || !Array.isArray(ep.lessons) || ep.lessons.length < 5) {
    throw new Error("Ожидается минимум 5 уроков в серии.");
  }
  return true;
}

function getMergedEpisode(epId) {
  const base = state.loadedEpisodes[epId];
  if (!base) return null;
  const extra = state.customLessons[epId] || [];
  return { ...base, lessons: [...base.lessons, ...extra] };
}

async function init() {
  if (window.location.protocol !== "file:") {
    try {
      const res = await fetch("data/episodes.json");
      if (res.ok) state.episodes = await res.json();
    } catch {}
  }
  if (!state.episodes.length) state.episodes = FALLBACK_EPISODES;

  await loadEpisode("s01e01");
  bindNav();
  updateStats();
  render();
}

async function loadEpisode(epId) {
  const meta = state.episodes.find(e => e.id === epId) || FALLBACK_EPISODES[0];
  if (window.location.protocol !== "file:") {
    try {
      const res = await fetch(meta.file);
      if (res.ok) {
        const data = await res.json();
        validateEpisode(data);
        state.loadedEpisodes[epId] = data;
        return data;
      }
    } catch {}
  }
  if (epId === "s01e01") {
    validateEpisode(FALLBACK_S01E01);
    state.loadedEpisodes[epId] = FALLBACK_S01E01;
    return FALLBACK_S01E01;
  }
  return null;
}

function bindNav() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      state.session = null;
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      render();
    });
  });
}

function render() {
  const root = document.getElementById("app-view");
  if (!root) return;
  if (state.view === "map") renderMap(root);
  else if (state.view === "lesson") renderLesson(root);
  else if (state.view === "dictionary") renderDictionary(root);
  else if (state.view === "endless") renderEndless(root);
  else renderMap(root);
  renderEditorModal();
}

function renderMap(root) {
  const ep = getMergedEpisode("s01e01");
  if (!ep) {
    root.innerHTML = `<div class="card">Не удалось загрузить 1 серию.</div>`;
    return;
  }

  const rowsHtml = ep.lessons.map((lesson, idx) => {
    const done = state.progress.completedLessons.includes(lesson.id);
    const prevDone = idx === 0 || state.progress.completedLessons.includes(ep.lessons[idx - 1].id);
    const locked = !prevDone && !done && !lesson.id.includes("-custom-");
    const cls = ["lesson-node"];
    if (done) cls.push("done");
    if (lesson.isFinal) cls.push("final");
    if (locked) cls.push("locked");

    return `
      <div class="lesson-row">
        <button class="${cls.join(" ")}" data-lesson="${lesson.id}" ${locked ? "disabled" : ""}>
          <span class="node-num">${lesson.isFinal ? "★" : lesson.number}</span>
          <span>${lesson.isFinal ? "Финал" : `${lesson.number} урок`}</span>
        </button>
        <div class="lesson-meta-box">
          <div class="lesson-meta-title">${lesson.title}</div>
          <div class="lesson-meta-desc">${lesson.description || "Описание урока не задано."}</div>
        </div>
      </div>
    `;
  }).join("");

  root.innerHTML = `
    <section class="episode-card">
      <div class="episode-header">
        <h2>${ep.title}</h2>
        <p>${ep.subtitle}</p>
      </div>
      <div class="episode-toolbar">
        <button class="btn-ghost" id="btn-open-editor">+ Добавить урок</button>
        <button class="btn-ghost" id="btn-export-json">Экспорт JSON серии</button>
      </div>
      <div class="lesson-path">${rowsHtml}</div>
    </section>
  `;

  root.querySelectorAll(".lesson-node:not(.locked)").forEach(btn => {
    btn.addEventListener("click", () => startLesson("s01e01", btn.dataset.lesson));
  });
  document.getElementById("btn-open-editor").addEventListener("click", openEditor);
  document.getElementById("btn-export-json").addEventListener("click", () => exportEpisodeJson("s01e01"));
}

function exportEpisodeJson(epId) {
  const ep = getMergedEpisode(epId);
  if (!ep) return;
  const blob = new Blob([JSON.stringify(ep, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${epId}.json`;
  a.click();
  URL.revokeObjectURL(url);
  toast(`Скачан ${epId}.json`);
}

function openEditor() {
  state.editorOpen = true;
  state.draftWords = [
    { id: `w_${Date.now()}_1`, en: "", transcription: "", ru: "", context: "", exampleEn: "", exampleRu: "" }
  ];
  state.draftTasks = [
    { type: "choice", wordId: "", prompt: "", optionsText: "", answer: "" }
  ];
  renderEditorModal();
}

function renderEditorModal() {
  let host = document.getElementById("editor-modal-host");
  if (!host) {
    host = document.createElement("div");
    host.id = "editor-modal-host";
    document.body.appendChild(host);
  }
  if (!state.editorOpen) {
    host.innerHTML = "";
    return;
  }

  const wordsHtml = state.draftWords.map((w, i) => `
    <div class="sub-card">
      <b>Слово #${i + 1}</b>
      <div class="field"><label>Английское слово/фраза</label><input class="input dw-en" data-i="${i}" value="${w.en}"></div>
      <div class="field"><label>Транскрипция</label><input class="input dw-tr" data-i="${i}" value="${w.transcription}"></div>
      <div class="field"><label>Перевод</label><input class="input dw-ru" data-i="${i}" value="${w.ru}"></div>
      <div class="field"><label>Контекст из 1 сезона «Декстера»</label><input class="input dw-ctx" data-i="${i}" value="${w.context}"></div>
      <div class="field"><label>Пример (EN)</label><input class="input dw-exen" data-i="${i}" value="${w.exampleEn}"></div>
      <div class="field"><label>Перевод примера (RU)</label><input class="input dw-exru" data-i="${i}" value="${w.exampleRu}"></div>
    </div>
  `).join("");

  const tasksHtml = state.draftTasks.map((t, i) => `
    <div class="sub-card">
      <b>Задание #${i + 1}</b>
      <div class="field">
        <label>Тип</label>
        <select class="select dt-type" data-i="${i}">
          <option value="choice" ${t.type === "choice" ? "selected" : ""}>choice (выбор)</option>
          <option value="reverse" ${t.type === "reverse" ? "selected" : ""}>reverse (RU -> EN)</option>
          <option value="fill" ${t.type === "fill" ? "selected" : ""}>fill (пропуск)</option>
          <option value="build" ${t.type === "build" ? "selected" : ""}>build (сборка фразы через |)</option>
        </select>
      </div>
      <div class="field"><label>Вопрос / инструкция</label><input class="input dt-prompt" data-i="${i}" value="${t.prompt}"></div>
      <div class="field"><label>Варианты или токены (через |)</label><input class="input dt-opts" data-i="${i}" value="${t.optionsText}"></div>
      <div class="field"><label>Правильный ответ (для build — слова через |)</label><input class="input dt-ans" data-i="${i}" value="${t.answer}"></div>
    </div>
  `).join("");

  host.innerHTML = `
    <div class="modal-backdrop" id="editor-backdrop">
      <div class="modal-panel">
        <h3 style="margin:0 0 12px;">+ Новый урок (1 серия)</h3>
        <div class="field"><label>Название урока</label><input class="input" id="ed-title" placeholder="Например: Ночной дозор"></div>
        <div class="field"><label>Описание урока</label><textarea class="textarea" id="ed-desc" placeholder="Краткая суть урока и связь с сюжетом серии..."></textarea></div>
        <div class="field"><label><input type="checkbox" id="ed-final"> Финальный урок-проверка (isFinal)</label></div>

        <h4>Слова (${state.draftWords.length})</h4>
        ${wordsHtml}
        <button class="btn-ghost" id="ed-add-word" style="margin-bottom:14px;">+ Ещё слово</button>

        <h4>Задания (${state.draftTasks.length})</h4>
        ${tasksHtml}
        <button class="btn-ghost" id="ed-add-task" style="margin-bottom:16px;">+ Ещё задание</button>

        <div style="display:grid;gap:8px;">
          <button class="btn btn-primary" id="ed-save">Сохранить урок в серию</button>
          <button class="btn btn-secondary" id="ed-cancel">Отмена</button>
        </div>
      </div>
    </div>
  `;

  const syncDraftFromInputs = () => {
    host.querySelectorAll(".dw-en").forEach(el => state.draftWords[el.dataset.i].en = el.value.trim());
    host.querySelectorAll(".dw-tr").forEach(el => state.draftWords[el.dataset.i].transcription = el.value.trim());
    host.querySelectorAll(".dw-ru").forEach(el => state.draftWords[el.dataset.i].ru = el.value.trim());
    host.querySelectorAll(".dw-ctx").forEach(el => state.draftWords[el.dataset.i].context = el.value.trim());
    host.querySelectorAll(".dw-exen").forEach(el => state.draftWords[el.dataset.i].exampleEn = el.value.trim());
    host.querySelectorAll(".dw-exru").forEach(el => state.draftWords[el.dataset.i].exampleRu = el.value.trim());

    host.querySelectorAll(".dt-type").forEach(el => state.draftTasks[el.dataset.i].type = el.value);
    host.querySelectorAll(".dt-prompt").forEach(el => state.draftTasks[el.dataset.i].prompt = el.value.trim());
    host.querySelectorAll(".dt-opts").forEach(el => state.draftTasks[el.dataset.i].optionsText = el.value);
    host.querySelectorAll(".dt-ans").forEach(el => state.draftTasks[el.dataset.i].answer = el.value.trim());
  };

  document.getElementById("ed-add-word").addEventListener("click", () => {
    syncDraftFromInputs();
    state.draftWords.push({ id: `w_${Date.now()}_${state.draftWords.length}`, en: "", transcription: "", ru: "", context: "", exampleEn: "", exampleRu: "" });
    renderEditorModal();
  });

  document.getElementById("ed-add-task").addEventListener("click", () => {
    syncDraftFromInputs();
    state.draftTasks.push({ type: "choice", wordId: "", prompt: "", optionsText: "", answer: "" });
    renderEditorModal();
  });

  document.getElementById("ed-cancel").addEventListener("click", () => {
    state.editorOpen = false;
    renderEditorModal();
  });

  document.getElementById("ed-save").addEventListener("click", () => {
    syncDraftFromInputs();
    const title = document.getElementById("ed-title").value.trim();
    const description = document.getElementById("ed-desc").value.trim();
    const isFinal = document.getElementById("ed-final").checked;
    const validWords = state.draftWords.filter(w => w.en && w.ru);
    const validTasks = state.draftTasks.filter(t => t.prompt && t.answer).map(t => {
      if (t.type === "build") {
        const tokens = t.optionsText.split("|").map(s => s.trim()).filter(Boolean);
        const answer = t.answer.split("|").map(s => s.trim()).filter(Boolean);
        return { type: "build", wordId: validWords[0]?.id || "", prompt: t.prompt, tokens, answer };
      }
      const options = t.optionsText.split("|").map(s => s.trim()).filter(Boolean);
      return { type: t.type, wordId: validWords[0]?.id || "", prompt: t.prompt, options: options.length ? options : [t.answer], answer: t.answer };
    });

    if (!title || !description) return toast("Укажи название и описание урока");
    if (!isFinal && validWords.length === 0) return toast("Добавь хотя бы 1 слово");
    if (validTasks.length === 0) return toast("Добавь хотя бы 1 задание");

    const ep = getMergedEpisode("s01e01");
    const nextNum = ep.lessons.length + 1;
    const newLesson = {
      id: `s01e01-custom-${Date.now()}`,
      number: nextNum,
      title,
      description,
      isFinal,
      words: isFinal ? [] : validWords,
      tasks: validTasks
    };

    state.customLessons["s01e01"] = [...(state.customLessons["s01e01"] || []), newLesson];
    saveCustomLessons();
    state.editorOpen = false;
    toast("Урок добавлен в 1 серию");
    render();
  });
}

function startLesson(epId, lessonId) {
  const ep = getMergedEpisode(epId);
  const lesson = ep.lessons.find(l => l.id === lessonId);
  if (!lesson) return;

  const queue = [];
  lesson.words.forEach(w => queue.push({ kind: "study", word: w }));
  lesson.tasks.forEach(t => {
    const prepared = t.type === "build"
      ? { ...t, tokens: shuffle(t.tokens) }
      : { ...t, options: shuffle(t.options || []) };
    queue.push({ kind: "task", task: prepared });
  });

  state.session = {
    epId, lesson, queue, index: 0,
    checked: false, isCorrect: false, selectedOption: null, builtTokens: []
  };
  state.view = "lesson";
  render();
}

function renderLesson(root) {
  const s = state.session;
  if (!s) return renderMap(root);

  const total = s.queue.length;
  if (s.index >= total) return finishLesson(root, s);

  const pct = Math.round((s.index / total) * 100);
  const step = s.queue[s.index];
  let bodyHtml = "";

  if (step.kind === "study") {
    const w = step.word;
    bodyHtml = `
      <div class="card">
        <span class="badge">Новое слово</span>
        <div class="word-title"><span class="tappable" id="tap-word">${w.en}</span></div>
        <div class="transcription">${w.transcription || ""}</div>
        <div id="word-tr" class="tap-box hidden">Перевод: <b>${w.ru}</b></div>
        <div class="example-quote">
          <span class="tappable" id="tap-ex">${w.exampleEn || w.en}</span>
          <div id="ex-tr" class="tap-box hidden">${w.exampleRu || w.ru}</div>
        </div>
        <p class="context-note">${w.context || ""}</p>
      </div>
      <button class="btn btn-primary" id="btn-next-study">Запомнил — дальше</button>
    `;
  } else {
    const t = step.task;
    if (t.type === "build") {
      const answerChips = s.builtTokens.map(idx => `<button class="chip" data-remove="${idx}">${t.tokens[idx]}</button>`).join("");
      const bankChips = t.tokens.map((tok, i) => s.builtTokens.includes(i) ? "" : `<button class="chip" data-add="${i}">${tok}</button>`).join("");
      bodyHtml = `
        <div class="card">
          <span class="badge steel">Сборка фразы</span>
          <h3 style="margin:6px 0 10px;">${t.prompt}</h3>
          <div class="answer-zone">${answerChips || '<span style="color:#6b809a;font-size:13px;">Нажимай на слова ниже</span>'}</div>
          <div class="bank">${bankChips}</div>
          ${s.checked ? `<div class="feedback ${s.isCorrect ? "ok" : "err"}">${s.isCorrect ? "Точно!" : `Правильно: <b>${t.answer.join(" ")}</b>`}</div>` : ""}
        </div>
        <button class="btn btn-primary" id="btn-action">${s.checked ? "Далее" : "Проверить"}</button>
      `;
    } else {
      const badgeText = t.type === "reverse" ? "Обратный перевод (RU -> EN)" : t.type === "fill" ? "Вставь слово" : "Выбор перевода";
      const opts = t.options.map(opt => {
        const cls = ["option-btn"];
        if (s.selectedOption === opt) cls.push("selected");
        if (s.checked) {
          if (opt === t.answer) cls.push("correct");
          else if (opt === s.selectedOption) cls.push("wrong");
        }
        return `<button class="${cls.join(" ")}" data-opt="${opt}" ${s.checked ? "disabled" : ""}>${opt}</button>`;
      }).join("");
      bodyHtml = `
        <div class="card">
          <span class="badge steel">${badgeText}</span>
          <h3 style="margin:6px 0 12px;">${t.prompt}</h3>
          <div class="options-grid">${opts}</div>
          ${s.checked ? `<div class="feedback ${s.isCorrect ? "ok" : "err"}">${s.isCorrect ? "Верно!" : `Правильно: <b>${t.answer}</b>`}</div>` : ""}
        </div>
        <button class="btn btn-primary" id="btn-action">${s.checked ? "Далее" : "Проверить"}</button>
      `;
    }
  }

  root.innerHTML = `
    <div class="lesson-topbar">
      <button class="btn btn-ghost" id="btn-exit">✕</button>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <span style="font-size:13px;color:var(--text-dim);">${s.index + 1}/${total}</span>
    </div>
    <div class="lesson-intro-banner"><b>${s.lesson.title}:</b> ${s.lesson.description || ""}</div>
    ${bodyHtml}
  `;

  document.getElementById("btn-exit").addEventListener("click", () => {
    state.view = "map";
    state.session = null;
    render();
  });

  if (step.kind === "study") {
    document.getElementById("tap-word").addEventListener("click", () => document.getElementById("word-tr").classList.toggle("hidden"));
    document.getElementById("tap-ex").addEventListener("click", () => document.getElementById("ex-tr").classList.toggle("hidden"));
    document.getElementById("btn-next-study").addEventListener("click", () => {
      state.progress.learnedWords[step.word.id] = { ...step.word, episodeId: s.epId };
      saveProgress();
      s.index++;
      render();
    });
  } else {
    const t = step.task;
    if (t.type === "build") {
      root.querySelectorAll("[data-add]").forEach(btn => btn.addEventListener("click", () => {
        if (!s.checked) { s.builtTokens.push(Number(btn.dataset.add)); render(); }
      }));
      root.querySelectorAll("[data-remove]").forEach(btn => btn.addEventListener("click", () => {
        if (!s.checked) { s.builtTokens = s.builtTokens.filter(x => x !== Number(btn.dataset.remove)); render(); }
      }));
    } else {
      root.querySelectorAll(".option-btn").forEach(btn => btn.addEventListener("click", () => {
        s.selectedOption = btn.dataset.opt;
        render();
      }));
    }

    document.getElementById("btn-action").addEventListener("click", () => {
      if (!s.checked) {
        if (t.type === "build") {
          s.isCorrect = s.builtTokens.map(i => t.tokens[i]).join(" ") === t.answer.join(" ");
        } else {
          if (!s.selectedOption) return toast("Выбери вариант");
          s.isCorrect = s.selectedOption === t.answer;
        }
        s.checked = true;
        render();
      } else {
        s.index++;
        s.checked = false;
        s.isCorrect = false;
        s.selectedOption = null;
        s.builtTokens = [];
        render();
      }
    });
  }
}

function finishLesson(root, s) {
  if (!state.progress.completedLessons.includes(s.lesson.id)) {
    state.progress.completedLessons.push(s.lesson.id);
    saveProgress();
  }
  root.innerHTML = `
    <div class="card" style="text-align:center;padding:28px 18px;">
      <div style="font-size:40px;">${s.lesson.isFinal ? "🩸" : "✓"}</div>
      <h2>${s.lesson.title} — готово</h2>
      <p class="context-note">Прогресс сохранён.</p>
      <button class="btn btn-primary" id="btn-back-map">На карту серии</button>
    </div>
  `;
  document.getElementById("btn-back-map").addEventListener("click", () => {
    state.view = "map";
    state.session = null;
    render();
  });
}

function renderDictionary(root) {
  const words = Object.values(state.progress.learnedWords);
  root.innerHTML = `
    <h2 style="margin:0 0 12px;">Словарь (${words.length})</h2>
    <input type="text" id="dict-search" class="search-input" placeholder="Поиск по слову или переводу..." />
    <div id="dict-list"></div>
  `;
  const draw = (q = "") => {
    const filtered = words.filter(w => w.en.toLowerCase().includes(q) || w.ru.toLowerCase().includes(q));
    document.getElementById("dict-list").innerHTML = filtered.length
      ? filtered.map(w => `<div class="dict-item"><div><div class="dict-word">${w.en}</div><div class="dict-ru">${w.ru}</div></div><div class="dict-ep">${w.episodeId.toUpperCase()}</div></div>`).join("")
      : `<div class="card"><p class="context-note">Слов пока нет.</p></div>`;
  };
  draw();
  document.getElementById("dict-search").addEventListener("input", e => draw(e.target.value.trim().toLowerCase()));
}

function renderEndless(root) {
  const words = Object.values(state.progress.learnedWords);
  if (words.length < 2) {
    root.innerHTML = `<div class="card"><h2>∞ Бесконечный режим</h2><p class="context-note">Выучи минимум 2 слова в уроке.</p></div>`;
    return;
  }
  const current = state.endlessWord || words[Math.floor(Math.random() * words.length)];
  state.endlessWord = current;
  const options = shuffle([current.ru, ...shuffle(words.filter(w => w.id !== current.id)).slice(0, 3).map(w => w.ru)]);
  root.innerHTML = `
    <div class="card">
      <span class="badge">Бесконечный режим</span>
      <div class="word-title"><span class="tappable" id="endless-tap">${current.en}</span></div>
      <div id="endless-hint" class="tap-box hidden">${current.exampleEn || ""} — ${current.exampleRu || current.ru}</div>
      <div class="options-grid">${options.map(opt => `<button class="option-btn" data-ans="${opt}">${opt}</button>`).join("")}</div>
      <div id="endless-fb"></div>
    </div>
    <button class="btn btn-secondary" id="endless-next">Следующее слово</button>
  `;
  document.getElementById("endless-tap").addEventListener("click", () => document.getElementById("endless-hint").classList.toggle("hidden"));
  root.querySelectorAll(".option-btn").forEach(btn => btn.addEventListener("click", () => {
    const ok = btn.dataset.ans === current.ru;
    btn.classList.add(ok ? "correct" : "wrong");
    document.getElementById("endless-fb").innerHTML = ok ? `<div class="feedback ok">Верно!</div>` : `<div class="feedback err">Правильно: <b>${current.ru}</b></div>`;
  }));
  document.getElementById("endless-next").addEventListener("click", () => {
    state.endlessWord = words[Math.floor(Math.random() * words.length)];
    render();
  });
}

init();