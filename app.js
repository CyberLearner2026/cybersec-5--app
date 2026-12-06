const STORAGE_KEY = 'cybersec50_completed_v1';

let completedIds = loadCompleted();
let activeFilter = 'all'; // 'all', 'ready', 'done', or module name
let searchQuery = '';
let currentLessonId = null;
let deferredInstallPrompt = null;

function loadCompleted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveCompleted() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
  } catch (e) {
    // ignoruj błąd storage w trybie prywatnym
  }
}

function getModules() {
  const seen = [];
  for (const l of LESSONS) {
    if (!seen.includes(l.module)) {
      seen.push(l.module);
    }
  }
  return seen;
}

function renderProgress() {
  const total = LESSONS.length;
  const doneCount = completedIds.length;
  const readyCount = LESSONS.filter((l) => l.ready).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  document.getElementById('progressStats').textContent = `${doneCount} / ${total} (${pct}%)`;
  document.getElementById('progressFill').style.width = `${pct}%`;
  document.getElementById('readyCounter').textContent = `Gotowe lekcje: ${readyCount} / ${total}`;
  document.getElementById('completedCounter').textContent = `Ukończone: ${doneCount}`;
}

function renderFilters() {
  const row = document.getElementById('filterRow');
  const modules = getModules();
  const chips = [
    { id: 'all', label: 'Wszystkie (50)' },
    { id: 'ready', label: `Gotowe (${LESSONS.filter((l) => l.ready).length})` },
    { id: 'done', label: 'Ukończone' },
    ...modules.map((m, idx) => ({ id: m, label: `M${idx + 1}` }))
  ];

  row.innerHTML = '';
  for (const ch of chips) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip' + (activeFilter === ch.id ? ' active' : '');
    btn.textContent = ch.label;
    btn.title = ch.id;
    btn.addEventListener('click', () => {
      activeFilter = ch.id;
      renderFilters();
      renderLessons();
    });
    row.appendChild(btn);
  }
}

function matchesFilter(lesson) {
  if (activeFilter === 'ready' && !lesson.ready) return false;
  if (activeFilter === 'done' && !completedIds.includes(lesson.id)) return false;
  if (
    activeFilter !== 'all' &&
    activeFilter !== 'ready' &&
    activeFilter !== 'done' &&
    lesson.module !== activeFilter
  ) {
    return false;
  }

  if (!searchQuery) return true;
  const q = searchQuery.toLowerCase();
  const hay = `${lesson.id} ${lesson.title} ${lesson.summary} ${lesson.module}`.toLowerCase();
  return hay.includes(q);
}

function renderLessons() {
  const container = document.getElementById('lessonsContainer');
  const filtered = LESSONS.filter(matchesFilter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <strong>Brak wyników</strong>
        <p>Zmień hasło wyszukiwania lub wybierz inny filtr.</p>
      </div>
    `;
    return;
  }

  const grouped = new Map();
  for (const l of filtered) {
    if (!grouped.has(l.module)) grouped.set(l.module, []);
    grouped.get(l.module).push(l);
  }

  container.innerHTML = '';
  for (const [modName, items] of grouped.entries()) {
    const groupEl = document.createElement('section');
    groupEl.className = 'module-group';

    const doneInMod = items.filter((i) => completedIds.includes(i.id)).length;
    groupEl.innerHTML = `
      <div class="module-header">
        <h2 class="module-title">${escapeHtml(modName)}</h2>
        <span class="module-count">${doneInMod}/${items.length}</span>
      </div>
    `;

    const listEl = document.createElement('div');
    listEl.className = 'lesson-list';

    for (const lesson of items) {
      const isDone = completedIds.includes(lesson.id);
      const card = document.createElement('article');
      card.className = 'lesson-card' + (isDone ? ' done' : '');

      const statusBadge = isDone
        ? '<span class="badge badge-done">Ukończona</span>'
        : lesson.ready
        ? '<span class="badge badge-ready">Pełna lekcja</span>'
        : '<span class="badge badge-draft">Wkrótce</span>';

      card.innerHTML = `
        <div class="lesson-card-top">
          <span class="lesson-num">Lekcja ${lesson.id}</span>
          ${statusBadge}
        </div>
        <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
        <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>
      `;

      card.addEventListener('click', () => openLesson(lesson.id));
      listEl.appendChild(card);
    }

    groupEl.appendChild(listEl);
    container.appendChild(groupEl);
  }
}

function openLesson(id) {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) return;
  currentLessonId = id;

  document.getElementById('listView').classList.add('hidden');
  document.getElementById('readerView').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });

  const isDone = completedIds.includes(lesson.id);
  const metaEl = document.getElementById('readerMeta');
  metaEl.innerHTML = `
    <span class="lesson-num">Lekcja ${lesson.id} / ${LESSONS.length}</span>
    <span class="badge ${lesson.ready ? 'badge-ready' : 'badge-draft'}">${lesson.ready ? 'Pełna treść' : 'Szkic'}</span>
    ${isDone ? '<span class="badge badge-done">Ukończona</span>' : ''}
  `;

  document.getElementById('readerModule').textContent = lesson.module;
  document.getElementById('readerTitle').textContent = lesson.title;

  const bodyEl = document.getElementById('readerBody');
  let html = '';

  for (const sec of lesson.sections || []) {
    if (sec.heading) {
      html += `<h2 class="reader-h2">${escapeHtml(sec.heading)}</h2>`;
    }
    for (const p of sec.paragraphs || []) {
      html += `<p class="reader-p">${escapeHtml(p)}</p>`;
    }
    if (sec.bullets && sec.bullets.length > 0) {
      html += '<ul class="reader-ul">';
      for (const b of sec.bullets) {
        html += `<li>${b}</li>`;
      }
      html += '</ul>';
    }
  }

  if (lesson.warning) {
    html += `<div class="callout"><strong>Uwaga / bez ściemniania:</strong> ${escapeHtml(lesson.warning)}</div>`;
  }
  if (lesson.tip) {
    html += `<div class="callout tip"><strong>Wskazówka praktyczna:</strong> ${escapeHtml(lesson.tip)}</div>`;
  }

  bodyEl.innerHTML = html;

  const btnComplete = document.getElementById('btnComplete');
  btnComplete.className = 'btn-complete' + (isDone ? ' completed' : '');
  btnComplete.textContent = isDone ? '✓ Oznaczono jako ukończoną' : 'Oznacz lekcję jako ukończoną';

  const prevBtn = document.getElementById('btnPrev');
  const nextBtn = document.getElementById('btnNext');
  prevBtn.disabled = lesson.id <= 1;
  nextBtn.disabled = lesson.id >= LESSONS.length;
}

function closeReader() {
  currentLessonId = null;
  document.getElementById('readerView').classList.remove('active');
  document.getElementById('listView').classList.remove('hidden');
  renderProgress();
  renderLessons();
}

function toggleCompleteCurrent() {
  if (currentLessonId === null) return;
  const idx = completedIds.indexOf(currentLessonId);
  if (idx >= 0) {
    completedIds.splice(idx, 1);
  } else {
    completedIds.push(currentLessonId);
  }
  saveCompleted();
  renderProgress();
  openLesson(currentLessonId);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Instalacja PWA z Chrome
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById('btnInstall');
  if (btn) btn.classList.add('visible');
});

document.addEventListener('DOMContentLoaded', () => {
  renderProgress();
  renderFilters();
  renderLessons();

  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderLessons();
  });

  document.getElementById('btnBack').addEventListener('click', closeReader);
  document.getElementById('btnComplete').addEventListener('click', toggleCompleteCurrent);

  document.getElementById('btnPrev').addEventListener('click', () => {
    if (currentLessonId > 1) openLesson(currentLessonId - 1);
  });

  document.getElementById('btnNext').addEventListener('click', () => {
    if (currentLessonId < LESSONS.length) openLesson(currentLessonId + 1);
  });

  document.getElementById('btnInstall').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById('btnInstall').classList.remove('visible');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
});
