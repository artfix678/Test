// ==========================================
// 1. АССЕТЫ И КОНСТАНТЫ
// ==========================================
const SECRET_CODE = 'GIFT2027';
const AUTH_KEY = 'marusya_rift_auth_v2';
const SAVE_KEY = 'marusya_vn_autosave_v2';
const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

const ASSETS = {
  posterUrl: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/9e759fb8075de370384a5633521e9b4ec3869e80/Gemini_Generated_Image_d3a4a63921ecbe72.jpeg',
  musicUrl: 'https://github.com/artfix678/Music/raw/refs/heads/main/Theme.mp3',
  cryoculusUrl: 'https://raw.githubusercontent.com/artfix678/Music/ef45f7ddee307ac408b36d0241d84d65c54ffd6b/%D0%9F%D1%80%D0%B5%D0%B4%D0%BC%D0%B5%D1%82_%D0%9A%D1%80%D0%B8%D0%BE%D0%BA%D1%83%D0%BB.png'
};

const LOADING_POSTERS = {
  prologue: 'https://raw.githubusercontent.com/artfix678/FilesKR/dbd5280c8a0dde94e1377455fae772e5045da27d/Sprites/poster_prologue.jpg',
  act1: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/9e759fb8075de370384a5633521e9b4ec3869e80/Gemini_Generated_Image_e01713e3e590baf9.jpeg',
  wardrobe: 'https://raw.githubusercontent.com/artfix678/FilesKR/dbd5280c8a0dde94e1377455fae772e5045da27d/Sprites/poster_wardrobe.jpg'
};

const PRELUDE_ASSETS = {
  nightRoomBg: 'https://github.com/artfix678/Music/blob/main/1796496892686.jpg?raw=true',
  roomExamMusicUrl: 'https://github.com/artfix678/Music/raw/a1ca2f3fdb993ed310cb7bdfd30fec63f9c66994/Dawn%20Winery%20Theme.mp3',
  nightmareVideoUrl: 'https://cdn.jsdelivr.net/gh/artfix678/Music@359c8be30a6d277551f7573b23ff3eaa6f158045/Nightmare.mp4',
  hallOfMirrorsBg: 'https://github.com/artfix678/FilesKR/blob/main/hall_of_mirrors.png?raw=true',
  bgmMirrors: 'https://github.com/artfix678/FilesKR/raw/refs/heads/main/bgm_mirrors.m4a',
  bgmFrequen: 'https://github.com/artfix678/FilesKR/raw/refs/heads/main/bgm_frequen.m4a',
  victor: {
    neutral: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/victor_neutral.png?v=3',
    shocked: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/victor_shocked.png?v=3',
    serious: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/victor_serious.png?v=3',
    soft: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/victor_soft.png?v=3'
  },
  outfits: {
    home: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/outfit_home.png?v=3',
    casual: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/outfit_casual.png?v=3',
    gothic: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/outfit_gothic.png?v=3',
    aristocrat: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/outfit_aristocrat.png?v=3',
    black_lace: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/outfit_black_lace.png?v=3'
  },
  emotions: {
    neutral: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/marusya_neutral.png?v=3',
    shocked: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/marusya_shocked.png?v=3',
    serious: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/marusya_serious.png?v=3',
    smile: 'https://raw.githubusercontent.com/artfix678/FilesKR/a4d361c2b7c45fd0a05fb3d49481698f3e8392bf/Sprites/marusya_smile.png?v=3'
  }
};

const WARDROBE_OUTFITS = [
  { id: 'casual', label: 'Свитер и джинсы' },
  { id: 'gothic', label: 'Бархатное платье' },
  { id: 'aristocrat', label: 'Аристократичный образ' },
  { id: 'black_lace', label: 'Чёрное платье со шнуровкой' }
];

const ACTS = [
  { kicker: 'Пролог', name: 'Трещина Разлива', title: 'Трещина Разлива', available: true },
  { kicker: 'Акт I', name: 'Серебро и Пески', title: 'Серебро, Пески и Осколок Жизни', available: true },
  { kicker: 'Акт II', name: 'Шёпот Архива', title: 'Шёпот Архива', available: false },
  { kicker: 'Акт III', name: 'Пепел и Пламя', title: 'Пепел и Пламя', available: false },
  { kicker: 'Финал', name: 'Терра-Замок', title: 'Терра-Замок', available: false }
];

// ==========================================
// 2. ПОЛНЫЙ СЦЕНАРИЙ ПРОЛОГА «ТРЕЩИНА РАЗЛИВА»
// ==========================================
const prologueLines = [
  { speaker: 'Автор', text: 'Поздний вечер. За окном давно стемнело, и только настольная лампа выхватывает из полумрака гору конспектов, сборников вариантов и исписанных черновиков.', bg: PRELUDE_ASSETS.nightRoomBg, music: PRELUDE_ASSETS.roomExamMusicUrl },
  { speaker: 'Автор', text: 'Часы на экране телефона перевалили за полночь. В висках глухо стучит от бесконечных правил, исключений и пробников к экзаменам.', bg: PRELUDE_ASSETS.nightRoomBg },
  { speaker: 'Маруся', text: 'И зачем я решила добить именно этот вариант по русскому на ночь глядя… Строчки уже просто плывут перед глазами.', bg: PRELUDE_ASSETS.nightRoomBg, marusya: { outfit: 'home', emotion: 'serious' } },
  { speaker: 'Автор', text: 'Рядом с тетрадью стоит кружка с давно остывшим чаем, а мягкая кровать в углу комнаты так и манит бросить всё до утра.', bg: PRELUDE_ASSETS.nightRoomBg },
  {
    speaker: 'Автор', text: '', bg: PRELUDE_ASSETS.nightRoomBg, action: 'choices',
    choices: [
      { text: 'Допить остывший чай и закрыть тетради', branch: 10, toast: null },
      { text: 'Уткнуться лицом в подушку прямо так', branch: 11, toast: null }
    ]
  },
  { speaker: 'Маруся', text: 'Ладно, на сегодня хватит. Завтра на свежую голову разберусь быстрее.', bg: PRELUDE_ASSETS.nightRoomBg, marusya: { outfit: 'home', emotion: 'neutral' }, branch: 10 },
  { speaker: 'Маруся', text: 'Пять минут… Просто закрою глаза на пять минут, и всё.', bg: PRELUDE_ASSETS.nightRoomBg, marusya: { outfit: 'home', emotion: 'neutral' }, branch: 11 },
  { speaker: 'Автор', text: 'Ты ложишься, укутываясь в одеяло. В комнате стоит тишина, нарушаемая лишь тихим гулом ночного города за окном.', bg: PRELUDE_ASSETS.nightRoomBg },
  { speaker: 'Автор', text: 'Стоит векам сомкнуться, как привычная усталость внезапно сменяется странным ледяным холодом — будто воздух вокруг загустел, а пространство под тобой провалилось в пустоту…', bg: PRELUDE_ASSETS.nightRoomBg },
  { speaker: 'Кошмар', text: '', bg: PRELUDE_ASSETS.nightRoomBg, action: 'video_nightmare' },
  { speaker: 'Автор', text: 'Ты судорожно вдыхаешь, распахивая глаза. Сердце колотится где-то в горле… но вместо знакомого потолка своей комнаты над тобой уходит ввысь тёмный готический свод.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, music: PRELUDE_ASSETS.bgmMirrors },
  { speaker: 'Маруся', text: 'Что… Где я? Это всё ещё сон?', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'shocked' } },
  { speaker: 'Автор', text: 'Вокруг тянется бесконечная галерея. Вместо стен здесь высятся огромные зеркала в тяжёлых серебряных рамах — и в каждом из них медленно расползается светящаяся фиолетовая трещина, будто само пространство вот-вот рухнет.', bg: PRELUDE_ASSETS.hallOfMirrorsBg },
  { speaker: 'Автор', text: 'Из тени между зеркалами бесшумно выходит высокий мужчина в безупречном тёмном костюме. В лунном свете его бледное лицо кажется высеченным из мрамора.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'neutral' },
  { speaker: 'Виктор', text: 'Тише. Дыши ровнее. Кошмар, который ты только что видела — не игра твоего уставшего разума. Это отголосок Разлива.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'neutral' },
  { speaker: 'Маруся', text: 'Виктор Ван Арт?!', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'shocked' } },
  { speaker: 'Виктор', text: 'А… Мы знакомы?..', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'shocked' },
  { speaker: 'Маруся', text: 'Князь вампиров! Я же буквально вчера читала историю «Рождённую Луной»!', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'smile' } },
  { speaker: 'Виктор', text: '«Читала»?.. Прости, но я не припомню, чтобы кто-то издавал мемуары о моей жизни. И уж тем более не понимаю, откуда смертная знает мой титул.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'shocked' },
  { speaker: 'Маруся', text: 'Ну… у нас в мире вы… как бы это сказать… очень популярный персонаж!', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'smile' } },
  { speaker: 'Виктор', text: 'Персонаж… Пожалуй, я предпочту не вдаваться в подробности того, что творится в твоём измерении. Сейчас у нас есть проблема куда серьёзнее.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Виктор', text: 'Древний Бог Хаоса пробудился. Его тени уже прорываются сквозь зеркала. Чтобы запечатать его душу, нам нужны три Осколка Первородной Силы — и только твоя Искра способна удержать их.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  {
    speaker: 'Автор', text: '', bg: PRELUDE_ASSETS.hallOfMirrorsBg, action: 'choices',
    choices: [
      { text: '«Бог Хаоса? Что за бред…»', branch: 0 },
      { text: '«Нет! Не может быть!»', branch: 1 },
      { text: '«Кто это такой?»', branch: 2 },
      { text: '«У меня тестик по русскому на завтра»', branch: 3 }
    ]
  },
  { speaker: 'Виктор', text: 'Понимаю, в это трудно поверить, но трещины на зеркалах говорят сами за себя.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious', branch: 0 },
  { speaker: 'Виктор', text: 'Отрицание не спасёт ни твой мир, ни наши. Нам придётся действовать.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious', branch: 1 },
  { speaker: 'Виктор', text: 'Тот, чьё пробуждение способно стереть границы всех измерений.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious', branch: 2 },
  { speaker: 'Виктор', text: 'Что?..', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'shocked', branch: 3 },
  { speaker: 'Виктор', text: 'Полагаю, экзамены придётся ненадолго отложить.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'soft', branch: 3 },
  { speaker: 'Виктор', text: 'Арктурус — неупокоенная душа останков дракона тьмы. Когда-то на одной планете жил мир, погребённый в хаосе. Этот мир не давал надежд на свободу и будущее. Каждое существо боролось за власть и своё существование, и Арктурус один из таких.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Виктор', text: 'Когда его планета была разрушена, его тело было запечатано Архонтами Космоса. Капсула стазиса долго странствовала среди звёзд и миров, и лишь на этой планете она упала, сломав запечатанный барьер. Выбравшись из капсулы, Арктурус сделал легендарный клич, который узнавали все воины того времени. Его голос способен оглушить и разорвать тела обычных людей, поскольку его душа состоит не только из физической… но и душевной оболочки.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Маруся', text: 'Как-то слишком запутанно… Что значит… оболочка?', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'shocked' } },
  { speaker: 'Виктор', text: 'Иначе говоря, Арктурус — Сосуд Зла. Этот сосуд поделён на две части, каждая из которых работает как единый механизм. И пока обе части целы — уничтожить его в одиночку невозможно.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Маруся', text: 'И мы прямо в таком виде пойдём спасать вселенную?', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'neutral' } },
  { speaker: 'Виктор', text: 'В Зале Отражений твоё сознание способно придать тебе любой облик, в котором ты будешь чувствовать себя увереннее. Подойди к зеркалу.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'soft' },
  { speaker: 'Автор', text: '', bg: PRELUDE_ASSETS.hallOfMirrorsBg, action: 'wardrobe' },
  { speaker: 'Виктор', text: 'Превосходно. Теперь пора идти — первый Осколок скрыт в песках Забытой Пирамиды, и медлить больше нельзя.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'soft' },
  { speaker: 'Автор', text: 'Зал Отражений затихает, открывая врата в новую главу. Твой путь начинается прямо сейчас.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, action: 'end_part1' }
];

// ==========================================
// 3. СОСТОЯНИЕ ДВИЖКА
// ==========================================
const state = {
  cups: 3,
  diamonds: 150,
  outfit: 'aristocrat',
  wardrobeUnlocked: false,
  unlockedActs: 2 // Поставь 1 перед релизом, чтобы Акт I открывался после Пролога
};

let currentAct = 0;
let activeScriptLines = prologueLines;
let currentScriptIndex = 0;
let selectedBranch = null;
let settingsVolume = 0.6;
let isMuted = false;

let activeMusicSlot = 'a';
let fadeOutTimer = null;
let fadeInTimer = null;
let lockedMusicUntilBg = null;

let typewriterTimer = null;
let typewriterBusy = false;
let typewriterSource = '';

let videoAdvanceLocked = false;
let activeBgVideoSlot = 'a';
let qteRafId = null;
let nightmareActive = false;
let cutsceneTimers = [];
let skipCutsceneTimer = null;

let wardrobeIndex = 0;
let wardrobeContext = 'story';
let wardrobeReturnMusic = '';

let pmgAngles = [180, 120, 240];
let audioCtx = null;
let titleClicks = [];

// ==========================================
// 4. УТИЛИТЫ И АУДИО (КРОССФЕЙД + SFX)
// ==========================================
function resolveAsset(key) {
  if (!key) return '';
  if (typeof ACT1_PART2_ALIASES !== 'undefined' && ACT1_PART2_ALIASES[key]) {
    return ACT1_PART2_ALIASES[key];
  }
  return key;
}

function isVideoUrl(url) {
  return /\.(mp4|webm|mov)(\?|$)/i.test(String(url || ''));
}

function getActiveMusicEl() {
  return document.getElementById(activeMusicSlot === 'a' ? 'bg-music' : 'bg-music-b');
}

function getInactiveMusicEl() {
  return document.getElementById(activeMusicSlot === 'a' ? 'bg-music-b' : 'bg-music');
}

function updateAudioToggleUI() {
  const btn = document.getElementById('audio-toggle');
  const muteBtn = document.getElementById('pm-mute-toggle');
  if (btn) btn.textContent = isMuted ? '🔇' : '🔊';
  if (muteBtn) muteBtn.textContent = isMuted ? 'Звук: Выключен 🔇' : 'Звук: Включён 🔊';
}

function playMusicCrossfade(url, loopFlag = true, durationMs = 850) {
  if (!url) return;
  const cur = getActiveMusicEl();
  const nxt = getInactiveMusicEl();
  if (!cur || !nxt) return;

  if (cur.dataset.url === url && !cur.paused) {
    cur.loop = loopFlag;
    return;
  }

  clearInterval(fadeOutTimer);
  clearInterval(fadeInTimer);

  const startVol = cur.paused ? 0 : cur.volume;
  const steps = 20;
  const stepMs = Math.max(25, Math.round(durationMs / steps));

  cur.onended = null;
  if (startVol > 0) {
    let s = 0;
    const oldEl = cur;
    fadeOutTimer = setInterval(() => {
      s++;
      oldEl.volume = Math.max(0, startVol * (1 - s / steps));
      if (s >= steps) {
        clearInterval(fadeOutTimer);
        oldEl.pause();
        oldEl.volume = 0;
      }
    }, stepMs);
  } else {
    cur.pause();
    cur.volume = 0;
  }

  activeMusicSlot = activeMusicSlot === 'a' ? 'b' : 'a';
  nxt.onended = null;
  nxt.dataset.url = url;
  nxt.src = url;
  nxt.loop = loopFlag;
  nxt.volume = 0;

  const audioToggle = document.getElementById('audio-toggle');
  if (audioToggle) audioToggle.classList.remove('hidden');

  if (!isMuted) {
    const p = nxt.play();
    if (p && p.catch) p.catch(() => {});
    let i = 0;
    fadeInTimer = setInterval(() => {
      i++;
      nxt.volume = Math.min(settingsVolume, settingsVolume * (i / steps));
      if (i >= steps) clearInterval(fadeInTimer);
    }, stepMs);
  }
  updateAudioToggleUI();
}

function fadeOutAllMusic(durationMs = 700) {
  clearInterval(fadeOutTimer);
  clearInterval(fadeInTimer);
  ['bg-music', 'bg-music-b'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.onended = null;
    if (el.paused) return;
    const startVol = el.volume;
    let s = 0;
    const t = setInterval(() => {
      s++;
      el.volume = Math.max(0, startVol * (1 - s / 16));
      if (s >= 16) { clearInterval(t); el.pause(); el.volume = 0; }
    }, Math.max(25, Math.round(durationMs / 16)));
  });
}

function playSfx(key) {
  const url = resolveAsset(key);
  const sfx = document.getElementById('sfx-audio');
  if (!sfx || !url || isMuted) return;
  sfx.pause();
  sfx.currentTime = 0;
  sfx.src = url;
  sfx.volume = Math.min(1, settingsVolume + 0.25);
  const p = sfx.play();
  if (p && p.catch) p.catch(() => {});
}

function playSynthChime(freq, duration = 0.24) {
  if (isMuted) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.14 * settingsVolume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

// ==========================================
// 5. ЭКРАНЫ, ЧАСТИЦЫ, КРИОКУЛ И ПРЕДЗАГРУЗКА
// ==========================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function showToast(msg) {
  const toast = document.getElementById('story-toast');
  if (!toast || !msg) return;
  toast.textContent = msg;
  toast.classList.remove('visible');
  void toast.offsetWidth;
  toast.classList.add('visible');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('visible'), 3000);
}

function initParticles() {
  const layer = document.getElementById('particles-layer');
  if (!layer) return;
  layer.innerHTML = '';
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 7 + 6}s`;
    p.style.animationDelay = `${Math.random() * 6}s`;
    layer.appendChild(p);
  }
}

function initAltarSparks() {
  const layer = document.getElementById('altar-sparks-layer');
  if (!layer) return;
  layer.innerHTML = '<div class="altar-glow"></div>';
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('div');
    s.className = 'altar-spark';
    const size = Math.random() * 5 + 3;
    s.style.width = `${size}px`;
    s.style.height = `${size}px`;
    s.style.left = `${30 + Math.random() * 40}%`;
    s.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 60)}px`);
    s.style.animationDuration = `${2.5 + Math.random() * 2.8}s`;
    s.style.animationDelay = `${Math.random() * 2.5}s`;
    layer.appendChild(s);
  }
}

function buildCryoSlices() {
  const box = document.getElementById('cryo-3d-object');
  if (!box) return;
  let html = '';
  const total = 20;
  for (let i = 0; i < total; i++) {
    const z = ((i - total / 2) * 0.45).toFixed(2);
    const br = (0.4 + (i / total) * 0.7).toFixed(2);
    html += `<div class="cryo-3d-slice" style="transform:translateZ(${z}px);filter:brightness(${br});"><img src="${ASSETS.cryoculusUrl}" alt="Криокул" /></div>`;
  }
  box.innerHTML = html;
}

function playCryoSequence(onDone) {
  showScreen('screen-cryo-loader');
  const fill = document.getElementById('cryo-loader-fill');
  const pct = document.getElementById('cryo-loader-percent');
  const hint = document.getElementById('cryo-loader-hint');
  const hints = ['Пробуждаем энергию Зимнего Разлома...', 'Синхронизируем Кристалл Небесного Щита...', 'Открываем портал...', 'Готово, Маруся!'];
  let p = 0;
  const timer = setInterval(() => {
    p = Math.min(100, p + 4);
    if (fill) fill.style.width = `${p}%`;
    if (pct) pct.textContent = `${p}%`;
    if (hint) hint.textContent = hints[Math.min(hints.length - 1, Math.floor((p / 100) * hints.length))];
    if (p >= 100) {
      clearInterval(timer);
      setTimeout(() => { if (onDone) onDone(); }, 320);
    }
  }, 45);
}

function setRingProgress(arcId, pctId, val) {
  const clamped = Math.max(0, Math.min(100, val));
  const arc = document.getElementById(arcId);
  const pct = document.getElementById(pctId);
  if (arc) arc.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - clamped / 100));
  if (pct) pct.textContent = `${Math.round(clamped)}%`;
}

function preloadActImages(actIndex, onDone) {
  const posterEl = document.getElementById('loading-poster');
  const tipEl = document.getElementById('loading-tip');
  if (posterEl) {
    posterEl.style.backgroundImage = `url('${actIndex === 1 ? LOADING_POSTERS.act1 : LOADING_POSTERS.prologue}')`;
  }
  if (tipEl) {
    tipEl.textContent = actIndex === 1
      ? 'Совет: в Забытой Пирамиде будь готова к быстрым реакциям и испытаниям Разлома.'
      : 'Совет: твои ответы влияют на реакцию спутников и атмосферу истории.';
  }
  showScreen('screen-loading');
  setRingProgress('load-ring-arc', 'progress-percent', 0);

  const urls = actIndex === 1
    ? [
        ACT1_PART2_ALIASES['bg_desert_night'],
        ACT1_PART2_ALIASES['Entrance Pyramid'],
        ACT1_PART2_ALIASES['bg_pyramid_entrance'],
        ACT1_PART2_ALIASES['Stena Pyramid'],
        ACT1_PART2_ALIASES['oskolki reference'],
        ACT1_PART2_ALIASES['Oskolok_after'],
        ACT1_PART2_ALIASES['oskolok_life_icon'],
        ACT1_PART2_ALIASES['hound_idle'],
        ACT1_PART2_ALIASES['hound_attack'],
        ...Object.values(LUCIFER_SPRITES),
        ...Object.values(PRELUDE_ASSETS.victor)
      ]
    : [
        PRELUDE_ASSETS.nightRoomBg,
        PRELUDE_ASSETS.hallOfMirrorsBg,
        ...Object.values(PRELUDE_ASSETS.victor),
        ...Object.values(PRELUDE_ASSETS.emotions)
      ];

  let loaded = 0;
  let done = false;
  const startAt = Date.now();
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(guard);
    setRingProgress('load-ring-arc', 'progress-percent', 100);
    const wait = Math.max(0, 1100 - (Date.now() - startAt));
    setTimeout(() => { if (onDone) onDone(); }, wait);
  };
  const guard = setTimeout(finish, 7000);

  if (actIndex === 1) {
    ['Terrocul.mp4', 'Terra-lock', 'Background Pyramid', 'Oskolok.gif'].forEach((k) => {
      const v = document.createElement('video');
      v.preload = 'auto';
      v.muted = true;
      v.src = ACT1_PART2_ALIASES[k];
      v.load();
    });
  }

  if (!urls.length) {
    finish();
    return;
  }

  urls.forEach((u) => {
    const img = new Image();
    const tick = () => {
      loaded++;
      setRingProgress('load-ring-arc', 'progress-percent', Math.round((loaded / urls.length) * 100));
      if (loaded >= urls.length) finish();
    };
    img.onload = tick;
    img.onerror = tick;
    img.src = u;
  });
}

// ==========================================
// 6. ВИЗУАЛЬНЫЕ ЭФФЕКТЫ, ФОНЫ И СПРАЙТЫ
// ==========================================
function triggerFlash(type) {
  const fx = document.getElementById('fx-flash');
  if (!fx) return;
  fx.className = '';
  void fx.offsetWidth;
  fx.classList.add(`fx-${type}`);
}

function triggerShake() {
  const sg = document.getElementById('screen-game');
  if (!sg) return;
  sg.classList.remove('screen-shake-anim');
  void sg.offsetWidth;
  sg.classList.add('screen-shake-anim');
}

function spawnFireEmbers() {
  const sg = document.getElementById('screen-game');
  if (!sg) return;
  for (let i = 0; i < 24; i++) {
    const ember = document.createElement('div');
    ember.className = 'fire-ember';
    const size = Math.random() * 8 + 4;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 170;
    ember.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
    ember.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist - 40)}px`);
    sg.appendChild(ember);
    setTimeout(() => ember.remove(), 1400);
  }
}

function getBgVideoEl(slot) {
  return document.getElementById(slot === 'a' ? 'game-bg-video' : 'game-bg-video-b');
}

function resetGameVisuals() {
  stopTypewriter();
  hideChoices();
  cutsceneTimers.forEach(clearTimeout);
  nightmareActive = false;

  const bg = document.getElementById('game-bg');
  const prev = document.getElementById('game-bg-prev');
  const vidA = document.getElementById('game-bg-video');
  const vidB = document.getElementById('game-bg-video-b');
  const mEl = document.getElementById('game-marusya');
  const vEl = document.getElementById('game-victor');
  const lEl = document.getElementById('game-lucifer');
  const monEl = document.getElementById('game-monster');
  const sparks = document.getElementById('altar-sparks-layer');
  const sg = document.getElementById('screen-game');
  const pmg = document.getElementById('pyramid-minigame-overlay');
  const cinema = document.getElementById('act1-intro-cinema');
  const wd = document.getElementById('wardrobe-overlay');
  const nm = document.getElementById('nightmare-video');
  const blk = document.getElementById('game-blackout');

  if (bg) { bg.style.backgroundImage = ''; bg.dataset.url = ''; bg.classList.remove('is-zoom-in'); }
  if (prev) prev.style.backgroundImage = '';
  [vidA, vidB].forEach((vid) => {
    if (!vid) return;
    clearTimeout(vid._hideT);
    vid.pause();
    vid.classList.add('hidden');
    vid.style.opacity = '0';
    vid.dataset.url = '';
    vid.dataset.fadingOut = '';
    vid.onended = null;
    vid.onerror = null;
  });
  activeBgVideoSlot = 'a';
  [mEl, vEl, lEl, monEl].forEach((el) => { if (el) el.classList.add('hidden'); });
  if (monEl) monEl.classList.remove('is-idle', 'is-attacking', 'is-burning', 'is-side-left', 'is-behind');
  if (sparks) sparks.classList.remove('active');
  if (sg) sg.classList.remove('is-crimson-vignette');
  if (pmg) { pmg.classList.remove('active'); pmg.setAttribute('aria-hidden', 'true'); }
  if (cinema) cinema.classList.remove('active');
  if (wd) wd.classList.remove('active');
  if (nm) { nm.pause(); nm.classList.add('hidden'); }
  if (blk) blk.classList.remove('is-visible', 'is-full');
  document.getElementById('app-container').classList.remove('is-cutscene');
  videoAdvanceLocked = false;
  lockedMusicUntilBg = null;
}

function applyBackground(line) {
  const url = resolveAsset(line.bg);
  if (!url) return;
  const bg = document.getElementById('game-bg');
  const prev = document.getElementById('game-bg-prev');
  const vidA = document.getElementById('game-bg-video');
  const vidB = document.getElementById('game-bg-video-b');
  const fadeOverlay = document.getElementById('bg-transition-fade');
  const dlg = document.getElementById('game-dialogue');
  const hint = document.getElementById('dialogue-hint');

  const unlockVideoAdvance = () => {
    videoAdvanceLocked = false;
    if (dlg) dlg.classList.remove('is-video-locked');
    if (hint) hint.textContent = 'НАЖМИТЕ В ЛЮБОМ МЕСТЕ ДЛЯ ПРОДОЛЖЕНИЯ ▶';
  };

  if (isVideoUrl(url)) {
    const curVid = getBgVideoEl(activeBgVideoSlot);
    const alreadyPlaying = curVid && curVid.dataset.url === url && !curVid.classList.contains('hidden') && curVid.dataset.fadingOut !== '1';

    if (!alreadyPlaying) {
      const oldVid = curVid;
      activeBgVideoSlot = activeBgVideoSlot === 'a' ? 'b' : 'a';
      const newVid = getBgVideoEl(activeBgVideoSlot);

      clearTimeout(newVid._hideT);
      newVid.dataset.fadingOut = '';
      newVid.onended = null;
      newVid.onerror = null;
      newVid.dataset.url = url;
      newVid.muted = true;
      newVid.loop = !line.waitVideo;

      newVid.style.zIndex = '3';
      if (oldVid) oldVid.style.zIndex = '2';
      newVid.style.transition = 'none';
      newVid.style.opacity = '0';
      newVid.classList.remove('hidden');
      newVid.src = url;
      newVid.currentTime = 0;

      let revealed = false;
      const revealNewVideo = () => {
        if (revealed || newVid.dataset.url !== url) return;
        revealed = true;
        clearTimeout(revealGuard);
        void newVid.offsetWidth;
        newVid.style.transition = 'opacity 0.6s ease';
        newVid.style.opacity = '1';

        if (oldVid && !oldVid.classList.contains('hidden')) {
          clearTimeout(oldVid._hideT);
          oldVid.dataset.fadingOut = '1';
          oldVid._hideT = setTimeout(() => {
            oldVid.pause();
            oldVid.classList.add('hidden');
            oldVid.style.opacity = '0';
            oldVid.dataset.url = '';
            oldVid.dataset.fadingOut = '';
          }, 650);
        }
      };

      const revealGuard = setTimeout(revealNewVideo, 1100);
      newVid.addEventListener('loadeddata', revealNewVideo, { once: true });
      newVid.addEventListener('playing', revealNewVideo, { once: true });

      const p = newVid.play();
      if (p && p.catch) {
        p.catch(() => {
          if (line.waitVideo) unlockVideoAdvance();
        });
      }
    } else {
      curVid.loop = !line.waitVideo;
    }

    const activeVid = getBgVideoEl(activeBgVideoSlot);
    if (line.waitVideo) {
      videoAdvanceLocked = true;
      if (dlg) dlg.classList.add('is-video-locked');
      if (hint) hint.textContent = 'СМОТРИТЕ СЦЕНУ...';
      if (activeVid) {
        activeVid.onended = unlockVideoAdvance;
        activeVid.onerror = unlockVideoAdvance;
      }
    } else {
      unlockVideoAdvance();
    }
    return;
  }

  unlockVideoAdvance();

  const visibleVideos = [vidA, vidB].filter((v) => v && !v.classList.contains('hidden'));
  if (visibleVideos.length > 0) {
    bg.classList.remove('is-zoom-in');
    bg.dataset.url = url;
    prev.style.backgroundImage = `url('${url}')`;
    bg.style.transition = 'none';
    bg.style.backgroundImage = `url('${url}')`;
    bg.style.opacity = '1';
    if (line.zoomIn) {
      void bg.offsetWidth;
      bg.classList.add('is-zoom-in');
    }

    visibleVideos.forEach((v) => {
      clearTimeout(v._hideT);
      v.dataset.fadingOut = '1';
      v.onended = null;
      v.onerror = null;
      v.style.transition = 'opacity 0.6s ease';
      v.style.opacity = '0';
      v._hideT = setTimeout(() => {
        v.pause();
        v.classList.add('hidden');
        v.dataset.url = '';
        v.dataset.fadingOut = '';
      }, 640);
    });
    return;
  }

  const prevUrl = bg.dataset.url || '';
  if (prevUrl === url) {
    if (line.zoomIn && !bg.classList.contains('is-zoom-in')) bg.classList.add('is-zoom-in');
    return;
  }

  bg.classList.remove('is-zoom-in');
  bg.dataset.url = url;

  if (line.fadeTransition && fadeOverlay) {
    fadeOverlay.classList.add('is-active');
    setTimeout(() => {
      prev.style.backgroundImage = `url('${url}')`;
      bg.style.backgroundImage = `url('${url}')`;
      if (line.zoomIn) {
        void bg.offsetWidth;
        bg.classList.add('is-zoom-in');
      }
      fadeOverlay.classList.remove('is-active');
    }, 420);
    return;
  }

  if (prevUrl) {
    prev.style.backgroundImage = `url('${prevUrl}')`;
    bg.style.transition = 'none';
    bg.style.opacity = '0';
    bg.style.backgroundImage = `url('${url}')`;
    void bg.offsetWidth;
    bg.style.transition = 'opacity 0.55s ease, transform 0.8s ease';
    bg.style.opacity = '1';
  } else {
    prev.style.backgroundImage = `url('${url}')`;
    bg.style.backgroundImage = `url('${url}')`;
    bg.style.opacity = '1';
  }
  if (line.zoomIn) bg.classList.add('is-zoom-in');
}

function fadeShow(el, srcUrl) {
  if (!el) return;
  clearTimeout(el._hideT);
  const wasHidden = el.classList.contains('hidden');
  if (srcUrl && el.getAttribute('src') !== srcUrl) el.src = srcUrl;
  if (wasHidden) {
    el.classList.remove('hidden');
    el.classList.add('is-fading');
    void el.offsetWidth;
    el.classList.remove('is-fading');
  } else {
    el.classList.remove('is-fading');
  }
}

function fadeHide(el) {
  if (!el || el.classList.contains('hidden')) return;
  clearTimeout(el._hideT);
  el.classList.add('is-fading');
  el._hideT = setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('is-fading');
  }, 280);
}

function getCurrentOutfitId() {
  return (state.outfit && PRELUDE_ASSETS.outfits[state.outfit]) ? state.outfit : 'aristocrat';
}

function renderSprites(line) {
  if (!line) return;
  const mEl = document.getElementById('game-marusya');
  const outfitEl = document.getElementById('game-outfit');
  const vEl = document.getElementById('game-victor');
  const lEl = document.getElementById('game-lucifer');
  const monEl = document.getElementById('game-monster');

  if (line.monster) {
    monEl.classList.remove('is-idle', 'is-attacking', 'is-burning', 'is-side-left', 'is-behind');
    const hasSpeakingChar = !!(line.victor || line.lucifer || line.marusya);
    if (line.monster === 'idle' || line.monster === 'idle_side') {
      monEl.src = resolveAsset('hound_idle');
      monEl.classList.remove('hidden');
      monEl.classList.add('is-idle');
      if (line.monster === 'idle_side' || hasSpeakingChar) {
        monEl.classList.add('is-side-left', 'is-behind');
      }
    } else if (line.monster === 'attack' || line.monster === 'attack_side') {
      monEl.src = resolveAsset('hound_attack');
      monEl.classList.remove('hidden');
      monEl.classList.add('is-attacking');
      if (line.monster === 'attack_side' || hasSpeakingChar) {
        monEl.classList.add('is-side-left', 'is-behind');
      }
    } else if (line.monster === 'burn') {
      monEl.src = resolveAsset('hound_attack');
      monEl.classList.remove('hidden');
      void monEl.offsetWidth;
      monEl.classList.add('is-burning');
    }
  } else {
    monEl.classList.add('hidden');
    monEl.classList.remove('is-idle', 'is-attacking', 'is-burning', 'is-side-left', 'is-behind');
  }

  if (line.hideSprites) {
    fadeHide(mEl);
    fadeHide(vEl);
    fadeHide(lEl);
    return;
  }

  if (line.marusya) {
    const useSelected = line.marusya.outfit === 'selected';
    const outfitKey = useSelected ? getCurrentOutfitId() : (line.marusya.outfit || 'home');
    const emotionKey = line.marusya.emotion || 'neutral';
    const url = outfitKey === 'home'
      ? (PRELUDE_ASSETS.emotions[emotionKey] || PRELUDE_ASSETS.emotions.neutral)
      : (PRELUDE_ASSETS.outfits[outfitKey] || PRELUDE_ASSETS.outfits.aristocrat);
    if (outfitEl) outfitEl.src = url;
    fadeShow(mEl);
  } else {
    fadeHide(mEl);
  }

  if (line.victor && PRELUDE_ASSETS.victor[line.victor]) {
    fadeShow(vEl, PRELUDE_ASSETS.victor[line.victor]);
  } else {
    fadeHide(vEl);
  }

  if (line.lucifer && typeof LUCIFER_SPRITES !== 'undefined' && LUCIFER_SPRITES[line.lucifer]) {
    fadeShow(lEl, LUCIFER_SPRITES[line.lucifer]);
  } else {
    fadeHide(lEl);
  }
}

// ==========================================
// 7. ТИПОГРАФ, ВЫБОРЫ И QTE ТАЙМЕР
// ==========================================
function stopTypewriter() {
  clearTimeout(typewriterTimer);
  typewriterBusy = false;
}

function runTypewriter(el, str) {
  stopTypewriter();
  typewriterSource = str || '';
  if (!el) return;
  el.textContent = '';
  if (!typewriterSource) return;
  let idx = 0;
  typewriterBusy = true;
  const tick = () => {
    if (!typewriterBusy) return;
    idx++;
    el.textContent = typewriterSource.slice(0, idx);
    if (idx >= typewriterSource.length) {
      typewriterBusy = false;
      return;
    }
    typewriterTimer = setTimeout(tick, 22);
  };
  typewriterTimer = setTimeout(tick, 22);
}

function stopQteTimer() {
  if (qteRafId) {
    cancelAnimationFrame(qteRafId);
    qteRafId = null;
  }
}

function hideChoices() {
  stopQteTimer();
  const box = document.getElementById('game-choices');
  if (box) {
    box.classList.add('hidden');
    box.innerHTML = '';
  }
}

function renderChoices(line) {
  const box = document.getElementById('game-choices');
  if (!box || !Array.isArray(line.choices)) return;
  hideChoices();
  box.innerHTML = '';

  let fillEl = null;
  let labelEl = null;
  if (line.qteSeconds) {
    const wrap = document.createElement('div');
    wrap.className = 'qte-timer-wrap';
    labelEl = document.createElement('div');
    labelEl.className = 'qte-timer-label';
    labelEl.textContent = `БЫСТРЕЕ! ВЫБЕРИ ДЕЙСТВИЕ (${line.qteSeconds.toFixed(1)}с)`;
    const track = document.createElement('div');
    track.className = 'qte-timer-track';
    fillEl = document.createElement('div');
    fillEl.className = 'qte-timer-fill';
    track.appendChild(fillEl);
    wrap.appendChild(labelEl);
    wrap.appendChild(track);
    box.appendChild(wrap);
  }

  const list = document.createElement('div');
  list.className = 'choice-list';
  line.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn';
    btn.textContent = choice.text;
    btn.style.animation = `choiceIn 0.3s ease ${i * 0.07}s both`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectChoice(choice);
    });
    list.appendChild(btn);
  });
  box.appendChild(list);
  box.classList.remove('hidden');

  if (line.qteSeconds && fillEl) {
    const totalMs = line.qteSeconds * 1000;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const left = Math.max(0, totalMs - elapsed);
      const ratio = left / totalMs;
      fillEl.style.width = `${(ratio * 100).toFixed(1)}%`;
      if (labelEl) labelEl.textContent = `БЫСТРЕЕ! ВЫБЕРИ ДЕЙСТВИЕ (${(left / 1000).toFixed(1)}с)`;
      if (left <= 0) {
        qteRafId = null;
        selectChoice({ branch: line.timeoutBranch ?? 4, toast: null });
        return;
      }
      qteRafId = requestAnimationFrame(step);
    };
    qteRafId = requestAnimationFrame(step);
  }
}

function selectChoice(choice) {
  selectedBranch = typeof choice.branch === 'number' ? choice.branch : null;
  const toastText = ('toast' in choice)
    ? choice.toast
    : (choice.branch === 3 ? 'Виктор с трудом сдержал улыбку ❄️' : 'Вы сохраняете хладнокровие 💎');
  if (toastText) showToast(toastText);
  hideChoices();
  currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
  renderScriptLine(currentScriptIndex);
}

// ==========================================
// 8. МИНИ-ИГРА «ПЕЧАТЬ ПИРАМИДЫ»
// ==========================================
function updatePyramidMinigameUI() {
  let alignedCount = 0;
  for (let i = 0; i < 3; i++) {
    const norm = ((pmgAngles[i] % 360) + 360) % 360;
    const isAligned = norm === 0;
    if (isAligned) alignedCount++;
    const ring = document.getElementById(`pmg-ring-${i}`);
    const gem = document.getElementById(`pmg-gem-${i}`);
    if (ring) {
      ring.style.transform = `rotate(${pmgAngles[i]}deg)`;
      ring.classList.toggle('is-aligned', isAligned);
    }
    if (gem) gem.classList.toggle('lit', isAligned);
  }

  if (alignedCount === 3) {
    playSynthChime(880, 0.45);
    setTimeout(() => playSynthChime(1174, 0.55), 140);
    setTimeout(() => {
      triggerFlash('gold');
      document.getElementById('pmg-play-area').classList.add('hidden');
      document.getElementById('pmg-victory-area').classList.remove('hidden');
    }, 420);
  }
}

function rotatePyramidRing(ringIdx) {
  if (ringIdx === 0) {
    pmgAngles[0] += 60;
    pmgAngles[1] += 60;
    playSynthChime(330, 0.22);
  } else if (ringIdx === 1) {
    pmgAngles[1] += 60;
    pmgAngles[2] += 60;
    playSynthChime(440, 0.22);
  } else {
    pmgAngles[2] += 60;
    playSynthChime(587, 0.22);
  }
  updatePyramidMinigameUI();
}

function openPyramidMinigame() {
  const overlay = document.getElementById('pyramid-minigame-overlay');
  const iconUrl = resolveAsset('oskolok_life_icon');
  document.getElementById('pmg-core-icon').src = iconUrl;
  document.getElementById('pmg-victory-icon').src = iconUrl;
  document.getElementById('pmg-play-area').classList.remove('hidden');
  document.getElementById('pmg-victory-area').classList.add('hidden');
  pmgAngles = [180, 120, 240];
  updatePyramidMinigameUI();
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
}

// ==========================================
// 9. ГАРДЕРОБ И КАТСЦЕНА КОШМАРА
// ==========================================
function buildWardrobeUI() {
  const sg = document.getElementById('screen-game');
  if (!sg || document.getElementById('wardrobe-overlay')) return;
  const ov = document.createElement('div');
  ov.id = 'wardrobe-overlay';
  ov.innerHTML = `
    <div class="wardrobe-stage"><img id="wardrobe-outfit" alt="Наряд" /></div>
    <div class="wardrobe-panel">
      <div class="wardrobe-controls">
        <button id="wardrobe-prev" class="wardrobe-arrow" aria-label="Назад">‹</button>
        <p id="wardrobe-name" class="wardrobe-name">Свитер и джинсы</p>
        <button id="wardrobe-next" class="wardrobe-arrow" aria-label="Вперёд">›</button>
      </div>
      <div id="wardrobe-dots" class="wardrobe-dots"></div>
      <button id="wardrobe-confirm" class="btn-primary" style="max-width:250px;">Готово</button>
    </div>`;
  sg.appendChild(ov);
  ov.querySelector('#wardrobe-prev').addEventListener('click', (e) => { e.stopPropagation(); wardrobeIndex = (wardrobeIndex - 1 + WARDROBE_OUTFITS.length) % WARDROBE_OUTFITS.length; updateWardrobeView(); });
  ov.querySelector('#wardrobe-next').addEventListener('click', (e) => { e.stopPropagation(); wardrobeIndex = (wardrobeIndex + 1) % WARDROBE_OUTFITS.length; updateWardrobeView(); });
  ov.querySelector('#wardrobe-confirm').addEventListener('click', (e) => { e.stopPropagation(); confirmWardrobe(); });
}

function updateWardrobeView() {
  const item = WARDROBE_OUTFITS[wardrobeIndex];
  if (!item) return;
  const img = document.getElementById('wardrobe-outfit');
  const name = document.getElementById('wardrobe-name');
  const dots = document.getElementById('wardrobe-dots');
  if (img) img.src = PRELUDE_ASSETS.outfits[item.id];
  if (name) name.textContent = item.label;
  if (dots) dots.innerHTML = WARDROBE_OUTFITS.map((_, i) => `<span class="wardrobe-dot${i === wardrobeIndex ? ' active' : ''}"></span>`).join('');
}

function openWardrobe(context = 'story') {
  buildWardrobeUI();
  wardrobeContext = context;
  state.wardrobeUnlocked = true;
  const idx = WARDROBE_OUTFITS.findIndex((o) => o.id === state.outfit);
  wardrobeIndex = idx >= 0 ? idx : 0;
  updateWardrobeView();

  const curMusic = getActiveMusicEl();
  wardrobeReturnMusic = curMusic && curMusic.dataset.url ? curMusic.dataset.url : PRELUDE_ASSETS.bgmMirrors;
  playMusicCrossfade(PRELUDE_ASSETS.bgmFrequen, true, 600);

  document.getElementById('game-dialogue').classList.add('hidden');
  document.getElementById('wardrobe-overlay').classList.add('active');
}

function confirmWardrobe() {
  const chosen = WARDROBE_OUTFITS[wardrobeIndex];
  if (chosen) state.outfit = chosen.id;
  document.getElementById('wardrobe-overlay').classList.remove('active');
  playMusicCrossfade(wardrobeReturnMusic || PRELUDE_ASSETS.bgmMirrors, true, 600);
  showToast('Новый образ в Зале Отражений ✨');
  if (wardrobeContext === 'story') {
    currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
    renderScriptLine(currentScriptIndex);
  } else {
    renderSprites(activeScriptLines[currentScriptIndex]);
    document.getElementById('game-dialogue').classList.remove('hidden');
  }
  saveProgress();
}

function startNightmareCutscene() {
  const video = document.getElementById('nightmare-video');
  const blackout = document.getElementById('game-blackout');
  const dlg = document.getElementById('game-dialogue');
  const app = document.getElementById('app-container');

  fadeOutAllMusic(700);
  nightmareActive = true;
  dlg.classList.add('hidden');
  app.classList.add('is-cutscene');
  blackout.classList.remove('hidden');
  blackout.classList.add('is-visible', 'is-full');

  cutsceneTimers.forEach(clearTimeout);
  cutsceneTimers = [setTimeout(() => {
    if (!nightmareActive) return;
    video.src = PRELUDE_ASSETS.nightmareVideoUrl;
    video.classList.remove('hidden', 'is-fading');
    video.muted = isMuted;
    video.currentTime = 0;
    video.onended = endNightmareCutscene;
    video.onerror = endNightmareCutscene;
    video.play().catch(() => {});
  }, 1500)];
}

function endNightmareCutscene() {
  const video = document.getElementById('nightmare-video');
  const blackout = document.getElementById('game-blackout');
  const app = document.getElementById('app-container');
  const skipBtn = document.getElementById('skip-cutscene-btn');

  cutsceneTimers.forEach(clearTimeout);
  nightmareActive = false;
  video.pause();
  video.classList.add('hidden');
  blackout.classList.remove('is-visible', 'is-full');
  app.classList.remove('is-cutscene');
  skipBtn.classList.remove('visible');

  currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
  renderScriptLine(currentScriptIndex);
}

// ==========================================
// 10. ОТРИСОВКА РЕПЛИКИ СЦЕНАРИЯ
// ==========================================
function resolveScriptIndex(idx) {
  let i = Math.max(0, idx);
  while (i < activeScriptLines.length) {
    const l = activeScriptLines[i];
    if (l.branch === undefined || l.branch === selectedBranch) break;
    i++;
  }
  return Math.min(i, activeScriptLines.length - 1);
}

function renderScriptLine(index) {
  index = resolveScriptIndex(index);
  const line = activeScriptLines[index];
  if (!line) return;
  currentScriptIndex = index;

  if (lockedMusicUntilBg && line.bg === lockedMusicUntilBg) {
    lockedMusicUntilBg = null;
  }

  applyBackground(line);

  const sparksLayer = document.getElementById('altar-sparks-layer');
  if (sparksLayer) sparksLayer.classList.toggle('active', !!line.altarSparks);

  const sg = document.getElementById('screen-game');
  if (sg) {
    if (line.crimsonVignette) sg.classList.add('is-crimson-vignette');
    else if (line.bg === 'bg_pyramid_entrance') sg.classList.remove('is-crimson-vignette');
  }

  if (line.flash) triggerFlash(line.flash);
  if (line.shake) triggerShake();
  if (line.fireEmbers) spawnFireEmbers();

  if (line.music) {
    const musicUrl = resolveAsset(line.music);
    if (!lockedMusicUntilBg || line.music === 'LuciferTheme') {
      const loopFlag = line.musicLoop !== undefined ? line.musicLoop : true;
      playMusicCrossfade(musicUrl, loopFlag, 850);
      if (line.lockMusicUntil) {
        lockedMusicUntilBg = line.lockMusicUntil;
        const cur = getActiveMusicEl();
        if (cur) {
          cur.loop = false;
          cur.onended = () => {
            if (lockedMusicUntilBg) {
              lockedMusicUntilBg = null;
              playMusicCrossfade(resolveAsset('bgm_desert_wind'), true, 900);
            }
          };
        }
      }
    }
  }

  if (line.sfx) playSfx(line.sfx);
  renderSprites(line);

  const dlg = document.getElementById('game-dialogue');
  const speakerEl = document.getElementById('game-speaker');
  const textEl = document.getElementById('game-text');

  if (line.action === 'video_nightmare') {
    startNightmareCutscene();
    return;
  }
  if (line.action === 'choices') {
    dlg.classList.add('hidden');
    renderChoices(line);
    saveProgress();
    return;
  }
  if (line.action === 'wardrobe') {
    openWardrobe('story');
    return;
  }
  if (line.action === 'minigame_pyramid') {
    dlg.classList.add('hidden');
    openPyramidMinigame();
    return;
  }
  if (line.action === 'end_act1') {
    fadeOutAllMusic(900);
    dlg.classList.add('hidden');
    openChapterCompleteModal('act1');
    return;
  }

  hideChoices();

  const isNarration = !line.speaker || line.speaker === 'Автор';
  dlg.classList.remove('hidden', 'side-left', 'side-right', 'is-narration', 'dlg-enter');
  if (isNarration) {
    dlg.classList.add('is-narration');
    speakerEl.classList.add('hidden');
  } else {
    dlg.classList.add(line.speaker === 'Маруся' ? 'side-left' : 'side-right');
    speakerEl.textContent = line.speaker;
    speakerEl.classList.remove('hidden');
  }
  void dlg.offsetWidth;
  dlg.classList.add('dlg-enter');
  runTypewriter(textEl, line.text || '');

  saveProgress();
}

function advanceScriptLine() {
  if (videoAdvanceLocked) return;
  const line = activeScriptLines[currentScriptIndex];
  if (line && line.action === 'end_part1') {
    state.unlockedActs = Math.max(state.unlockedActs, 2);
    saveProgress();
    openChapterCompleteModal('prologue');
    return;
  }
  if (currentScriptIndex + 1 < activeScriptLines.length) {
    currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
    renderScriptLine(currentScriptIndex);
  }
}

// ==========================================
// 11. ЗАПУСК ГЛАВ, МОДАЛКИ, СОХРАНЕНИЕ
// ==========================================
function saveProgress() {
  const activeScreen = document.querySelector('.screen.active');
  if (!activeScreen || activeScreen.id !== 'screen-game') return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      act: currentAct,
      step: currentScriptIndex,
      branch: selectedBranch,
      outfit: state.outfit,
      cups: state.cups,
      diamonds: state.diamonds,
      wardrobeUnlocked: state.wardrobeUnlocked,
      unlockedActs: state.unlockedActs
    }));
  } catch (e) {}
}

function readSave() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY));
    return (d && typeof d.step === 'number') ? d : null;
  } catch (e) { return null; }
}

function renderActSelectList() {
  const list = document.getElementById('act-select-list');
  if (!list) return;
  list.innerHTML = '';
  ACTS.forEach((act, i) => {
    const isOpen = i < state.unlockedActs;
    const row = document.createElement('div');
    row.className = `act-row ${isOpen ? 'is-open' : 'is-locked'}`;
    row.innerHTML = `
      <div class="act-row-badge">${isOpen ? '▶' : '−'}</div>
      <button type="button" class="act-plate" ${isOpen ? '' : 'disabled'}>
        <span class="act-plate-kicker">${act.kicker}</span>
        <span class="act-plate-name">${act.name}</span>
      </button>
      ${isOpen ? '' : '<div class="act-row-lock">🔒</div>'}`;
    if (isOpen) {
      row.querySelector('.act-plate').addEventListener('click', () => {
        closeActSelectModal();
        startAct(i);
      });
    }
    list.appendChild(row);
  });
}

function openActSelectModal() {
  renderActSelectList();
  const ov = document.getElementById('act-select-overlay');
  ov.classList.add('active');
  ov.setAttribute('aria-hidden', 'false');
}

function closeActSelectModal() {
  const ov = document.getElementById('act-select-overlay');
  ov.classList.remove('active');
  ov.setAttribute('aria-hidden', 'true');
}

function startAct(index) {
  const act = ACTS[index];
  if (!act || !act.available) {
    showToast('Этот акт ещё в разработке ✨');
    return;
  }

  if (state.cups > 0) {
    state.cups--;
    const cupsEl = document.getElementById('cups-count');
    if (cupsEl) {
      cupsEl.textContent = state.cups;
      cupsEl.parentElement.classList.remove('pulse-spend');
      void cupsEl.offsetWidth;
      cupsEl.parentElement.classList.add('pulse-spend');
    }
  }

  currentAct = index;
  activeScriptLines = (index === 1 && typeof act1Lines !== 'undefined') ? act1Lines : prologueLines;
  currentScriptIndex = 0;
  selectedBranch = null;
  if (index === 1) {
    state.wardrobeUnlocked = true;
    if (!state.outfit || state.outfit === 'home') {
      state.outfit = 'aristocrat';
    }
  }

  resetGameVisuals();
  document.getElementById('app-container').classList.toggle('is-act1', index === 1);

  const banner = document.getElementById('act-banner');
  document.getElementById('act-banner-num').textContent = act.kicker.toUpperCase();
  document.getElementById('act-banner-name').textContent = act.title.toUpperCase();
  document.getElementById('game-dialogue').classList.add('hidden');

  fadeOutAllMusic(800);
  showScreen('screen-game');
  banner.classList.remove('hidden');
}

function beginCurrentActAfterBanner() {
  document.getElementById('act-banner').classList.add('hidden');
  preloadActImages(currentAct, () => {
    showScreen('screen-game');
    if (currentAct === 1) {
      const cinema = document.getElementById('act1-intro-cinema');
      playSfx('ActStart');
      cinema.classList.add('active');
      setTimeout(() => {
        cinema.classList.remove('active');
        renderScriptLine(0);
      }, 2600);
    } else {
      state.outfit = 'home';
      renderScriptLine(0);
    }
  });
}

function openChapterCompleteModal(mode) {
  const ov = document.getElementById('chapter-complete-overlay');
  const icon = document.getElementById('chapter-end-icon');
  const kicker = document.getElementById('chapter-end-kicker');
  const title = document.getElementById('chapter-end-title');
  const text = document.getElementById('chapter-end-text');
  const primary = document.getElementById('chapter-complete-primary');
  const secondary = document.getElementById('chapter-complete-secondary');

  if (mode === 'act1') {
    icon.src = resolveAsset('oskolok_life_icon');
    icon.classList.remove('hidden');
    kicker.textContent = 'Акт I пройден';
    title.textContent = 'Серебро, Пески и Осколок Жизни';
    text.textContent = 'Первый из трёх осколков обретён. Впереди — ледяные вершины Северного королевства…';
    primary.textContent = 'Выбор акта ❄️';
    primary.onclick = () => { ov.classList.remove('active'); openActSelectModal(); };
    secondary.textContent = 'На обложку';
    secondary.onclick = () => { ov.classList.remove('active'); returnToCover(); };
  } else {
    icon.classList.add('hidden');
    kicker.textContent = 'Глава завершена';
    title.textContent = 'Пролог · Трещина Разлива';
    text.textContent = 'Ты приняла свой облик в Зале Отражений. Первый Осколок ждёт в песках Забытой Пирамиды.';
    primary.textContent = 'Перейти к Акту I';
    primary.onclick = () => { ov.classList.remove('active'); startAct(1); };
    secondary.textContent = 'На обложку';
    secondary.onclick = () => { ov.classList.remove('active'); returnToCover(); };
  }

  ov.classList.add('active');
  ov.setAttribute('aria-hidden', 'false');
}

function returnToCover() {
  resetGameVisuals();
  document.getElementById('app-container').classList.remove('is-act1');
  document.getElementById('act-banner').classList.add('hidden');
  showScreen('screen-cover');
  playMusicCrossfade(ASSETS.musicUrl, true, 900);
}

// ==========================================
// 12. ИНИЦИАЛИЗАЦИЯ И СОБЫТИЯ
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('cover-bg').style.backgroundImage = `url('${ASSETS.posterUrl}')`;
  document.getElementById('desktop-backdrop').style.backgroundImage = `url('${ASSETS.posterUrl}')`;
  initParticles();
  initAltarSparks();
  buildCryoSlices();

  const saved = readSave();
  if (saved) {
    if (saved.unlockedActs) state.unlockedActs = Math.max(state.unlockedActs, saved.unlockedActs);
    if (saved.outfit) state.outfit = saved.outfit;
    if (saved.wardrobeUnlocked) state.wardrobeUnlocked = true;
  }

  const hintCodeBtn = document.getElementById('hint-code-btn');
  if (hintCodeBtn) {
    hintCodeBtn.addEventListener('click', () => {
      const inp = document.getElementById('password-input');
      inp.value = SECRET_CODE;
      inp.focus();
    });
  }

  const handleAuth = () => {
    const val = document.getElementById('password-input').value.trim().toUpperCase();
    const err = document.getElementById('auth-error');
    if (val === SECRET_CODE) {
      try { localStorage.setItem(AUTH_KEY, '1'); } catch (e) {}
      err.classList.add('hidden');
      playMusicCrossfade(ASSETS.musicUrl, true, 1000);
      playCryoSequence(() => showScreen('screen-disclaimer'));
    } else {
      err.classList.remove('hidden');
      err.style.animation = 'none';
      void err.offsetWidth;
      err.style.animation = 'shakeError 0.35s ease';
    }
  };

  document.getElementById('auth-submit').addEventListener('click', handleAuth);
  document.getElementById('password-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') handleAuth(); });

  document.getElementById('disclaimer-accept-btn').addEventListener('click', () => {
    showScreen('screen-cover');
  });

  // Секретная разблокировка всех актов (5 быстрых кликов по заголовку «Выбор акта»)
  document.getElementById('act-select-title').addEventListener('click', () => {
    const now = Date.now();
    titleClicks = titleClicks.filter((t) => now - t < 1500);
    titleClicks.push(now);
    if (titleClicks.length >= 5) {
      titleClicks = [];
      state.unlockedActs = ACTS.length;
      renderActSelectList();
      showToast('Тест-режим: все акты разблокированы ✨');
    }
  });

  document.getElementById('start-game-btn').addEventListener('click', () => {
    if (getActiveMusicEl().paused && !isMuted) playMusicCrossfade(ASSETS.musicUrl, true, 700);
    const save = readSave();
    if (save) {
      document.getElementById('resume-overlay').classList.add('active');
    } else {
      openActSelectModal();
    }
  });

  document.getElementById('resume-continue-btn').addEventListener('click', () => {
    document.getElementById('resume-overlay').classList.remove('active');
    const save = readSave();
    if (!save) { openActSelectModal(); return; }
    currentAct = save.act || 0;
    activeScriptLines = (currentAct === 1 && typeof act1Lines !== 'undefined') ? act1Lines : prologueLines;
    selectedBranch = save.branch ?? null;
    if (save.outfit) state.outfit = save.outfit;
    if (save.wardrobeUnlocked) state.wardrobeUnlocked = true;
    resetGameVisuals();
    document.getElementById('app-container').classList.toggle('is-act1', currentAct === 1);
    preloadActImages(currentAct, () => {
      showScreen('screen-game');
      renderScriptLine(save.step);
    });
  });

  document.getElementById('resume-choose-act-btn').addEventListener('click', () => {
    document.getElementById('resume-overlay').classList.remove('active');
    openActSelectModal();
  });

  document.getElementById('resume-restart-btn').addEventListener('click', () => {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    document.getElementById('resume-overlay').classList.remove('active');
    openActSelectModal();
  });

  document.getElementById('act-select-close').addEventListener('click', closeActSelectModal);
  document.getElementById('begin-act-btn').addEventListener('click', beginCurrentActAfterBanner);

  // Клик в любом месте игрового экрана (или по диалогу) для продолжения
  document.getElementById('screen-game').addEventListener('click', (e) => {
    const dlg = document.getElementById('game-dialogue');
    if (!dlg || dlg.classList.contains('hidden')) return;
    if (e.target.closest('button, #game-choices, #pyramid-minigame-overlay, #wardrobe-overlay, #act-banner, #act1-intro-cinema, #nightmare-video')) return;
    if (videoAdvanceLocked) return;
    if (typewriterBusy) {
      stopTypewriter();
      document.getElementById('game-text').textContent = typewriterSource;
      return;
    }
    advanceScriptLine();
  });

  document.querySelectorAll('.pmg-ring').forEach((ring) => {
    ring.addEventListener('click', (e) => {
      e.stopPropagation();
      rotatePyramidRing(Number(ring.dataset.ring));
    });
  });
  document.querySelectorAll('.pmg-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      rotatePyramidRing(Number(btn.dataset.rotate));
    });
  });
  document.getElementById('pmg-claim-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const ov = document.getElementById('pyramid-minigame-overlay');
    ov.classList.remove('active');
    ov.setAttribute('aria-hidden', 'true');
    showToast('Осколок Жизни получен! ✨');
    currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
    renderScriptLine(currentScriptIndex);
  });

  document.getElementById('nightmare-video').addEventListener('click', (e) => {
    e.stopPropagation();
    if (!nightmareActive) return;
    const btn = document.getElementById('skip-cutscene-btn');
    btn.classList.add('visible');
    clearTimeout(skipCutsceneTimer);
    skipCutsceneTimer = setTimeout(() => btn.classList.remove('visible'), 3000);
  });
  document.getElementById('skip-cutscene-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    endNightmareCutscene();
  });

  const pauseOverlay = document.getElementById('pause-menu-overlay');
  document.getElementById('story-pause-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('pause-main-view').classList.remove('hidden');
    document.getElementById('pause-settings-view').classList.add('hidden');
    document.getElementById('pm-wardrobe-btn').classList.toggle('hidden', !state.wardrobeUnlocked);
    pauseOverlay.classList.add('active');
  });

  document.getElementById('pm-resume-btn').addEventListener('click', () => pauseOverlay.classList.remove('active'));
  document.getElementById('pm-wardrobe-btn').addEventListener('click', () => { pauseOverlay.classList.remove('active'); openWardrobe('pause'); });
  document.getElementById('pm-choose-act-btn').addEventListener('click', () => { pauseOverlay.classList.remove('active'); openActSelectModal(); });
  document.getElementById('pm-settings-btn').addEventListener('click', () => {
    document.getElementById('pause-main-view').classList.add('hidden');
    document.getElementById('pause-settings-view').classList.remove('hidden');
  });
  document.getElementById('pm-back-btn').addEventListener('click', () => {
    document.getElementById('pause-settings-view').classList.add('hidden');
    document.getElementById('pause-main-view').classList.remove('hidden');
  });
  document.getElementById('pm-to-cover-btn').addEventListener('click', () => {
    pauseOverlay.classList.remove('active');
    returnToCover();
  });
  document.getElementById('pm-reset-btn').addEventListener('click', () => {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    pauseOverlay.classList.remove('active');
    showToast('Сохранение сброшено ✨');
    returnToCover();
  });

  const toggleMute = () => {
    isMuted = !isMuted;
    const cur = getActiveMusicEl();
    if (cur) {
      if (isMuted) cur.pause();
      else { cur.volume = settingsVolume; cur.play().catch(() => {}); }
    }
    updateAudioToggleUI();
  };
  document.getElementById('audio-toggle').addEventListener('click', toggleMute);
  document.getElementById('pm-mute-toggle').addEventListener('click', toggleMute);

  document.getElementById('pm-vol-slider').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    document.getElementById('pm-vol-value').textContent = `${v}%`;
    settingsVolume = v / 100;
    isMuted = v === 0;
    const cur = getActiveMusicEl();
    if (cur) {
      cur.volume = settingsVolume;
      if (!isMuted && cur.paused && cur.src) cur.play().catch(() => {});
      if (isMuted) cur.pause();
    }
    updateAudioToggleUI();
  });
});
