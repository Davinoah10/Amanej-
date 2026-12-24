/* =====================================================================
   AMANEJÁ APP — script.js (Completo e Integrado)
   Escopo: Palma forrageira (Opuntia ficus-indica) no Agreste PE.
   - Frente 1: Filtragem física com fibra seca (saturação ponderada,
     média diária, previsão de troca, gráfico em canvas, histórico e CSV).
   - Frente 2: Biodefensivo mecânico com mucilagem da palma verde
     (análise visual de pixels de foto enviada no canvas, calculadora
     ajustada, timer de 30 min e registro de aplicações).
   - Comunidade: Mural com filtro por tipo, busca, ordenação e WhatsApp.
   - Perfil & Conta: Cadastro, login, recuperação de senha local,
     dados do usuário, backup JSON/importação e status local.
   ===================================================================== */

const GLYPH_MAP = {
  "A": {s:4, x:41, y:55, w:150, h:117, b:103, k:1},
  "B": {s:4, x:252, y:65, w:77, h:103, b:103, k:1},
  "C": {s:4, x:411, y:50, w:78, h:108, b:103, k:1},
  "D": {s:4, x:579, y:50, w:83, h:105, b:103, k:1},
  "E": {s:4, x:763, y:42, w:73, h:105, b:103, k:1},
  "F": {s:4, x:911, y:43, w:92, h:128, b:103, k:1},
  "G": {s:4, x:1071, y:42, w:81, h:109, b:103, k:1},
  "H": {s:4, x:1223, y:48, w:89, h:122, b:103, k:1},
  "I": {s:4, x:1398, y:43, w:26, h:127, b:103, k:1},
  "J": {s:4, x:150, y:300, w:64, h:107, b:103, k:1},
  "K": {s:4, x:306, y:300, w:105, h:122, b:103, k:1},
  "L": {s:4, x:479, y:291, w:86, h:104, b:103, k:1},
  "M": {s:4, x:645, y:291, w:111, h:120, b:103, k:1},
  "N": {s:4, x:833, y:296, w:92, h:104, b:103, k:1},
  "O": {s:4, x:1012, y:291, w:85, h:103, b:103, k:1},
  "P": {s:4, x:1192, y:283, w:82, h:121, b:103, k:1},
  "Q": {s:4, x:1337, y:280, w:129, h:124, b:103, k:1},
  "R": {s:4, x:67, y:513, w:119, h:118, b:103, k:1},
  "S": {s:4, x:259, y:496, w:68, h:105, b:103, k:1},
  "T": {s:4, x:391, y:504, w:77, h:101, b:101, k:1},
  "U": {s:4, x:534, y:515, w:78, h:101, b:101, k:1},
  "V": {s:4, x:708, y:515, w:91, h:101, b:101, k:1},
  "W": {s:4, x:877, y:519, w:123, h:100, b:100, k:1},
  "X": {s:4, x:1077, y:514, w:95, h:103, b:103, k:1},
  "Y": {s:4, x:1241, y:518, w:81, h:121, b:103, k:1},
  "Z": {s:4, x:1402, y:519, w:78, h:101, b:101, k:1},
  "a": {s:4, x:46, y:830, w:63, h:63, b:63, k:1},
  "b": {s:4, x:207, y:807, w:64, h:83, b:83, k:1},
  "c": {s:4, x:380, y:800, w:55, h:62, b:62, k:1},
  "d": {s:4, x:553, y:780, w:68, h:81, b:81, k:1},
  "e": {s:4, x:705, y:783, w:53, h:59, b:59, k:1},
  "f": {s:4, x:48, y:985, w:47, h:86, b:86, k:1},
  "g": {s:4, x:203, y:962, w:57, h:82, b:62, k:1},
  "h": {s:4, x:406, y:951, w:64, h:81, b:81, k:1},
  "i": {s:4, x:574, y:949, w:24, h:80, b:80, k:1},
  "j": {s:4, x:697, y:932, w:43, h:108, b:86, k:1},
  "k": {s:4, x:838, y:947, w:67, h:80, b:80, k:1},
  "l": {s:4, x:958, y:944, w:40, h:83, b:83, k:1},
  "m": {s:4, x:1092, y:969, w:96, h:58, b:58, k:1},
  "n": {s:4, x:1247, y:952, w:61, h:57, b:57, k:1},
  "o": {s:4, x:1391, y:955, w:60, h:58, b:58, k:1},
  "p": {s:4, x:82, y:1163, w:62, h:80, b:62, k:1},
  "q": {s:4, x:212, y:1164, w:73, h:80, b:62, k:1},
  "r": {s:4, x:353, y:1164, w:46, h:57, b:57, k:1},
  "s": {s:4, x:455, y:1163, w:47, h:59, b:59, k:1},
  "t": {s:4, x:572, y:1153, w:47, h:70, b:70, k:1},
  "u": {s:4, x:695, y:1166, w:58, h:55, b:55, k:1},
  "v": {s:4, x:802, y:1167, w:59, h:54, b:54, k:1},
  "w": {s:4, x:938, y:1167, w:89, h:55, b:55, k:1},
  "x": {s:4, x:1116, y:1158, w:54, h:54, b:54, k:1},
  "y": {s:4, x:1246, y:1149, w:53, h:78, b:62, k:1},
  "z": {s:4, x:1396, y:1147, w:54, h:59, b:59, k:1},
  "Ã": {s:4, x:765, y:1309, w:151, h:157, b:143, k:1},
  "Á": {s:4, x:989, y:1306, w:150, h:157, b:143, k:1},
  "À": {s:4, x:1243, y:1330, w:150, h:147, b:133, k:1},
  "0": {s:5, x:93, y:208, w:67, h:84, b:84, k:1.2},
  "1": {s:5, x:312, y:209, w:39, h:83, b:83, k:1.2},
  "2": {s:5, x:538, y:209, w:62, h:84, b:84, k:1.2},
  "3": {s:5, x:742, y:209, w:61, h:85, b:85, k:1.2},
  "4": {s:5, x:925, y:209, w:71, h:84, b:84, k:1.2},
  "5": {s:5, x:1137, y:209, w:60, h:84, b:84, k:1.2},
  "6": {s:5, x:114, y:384, w:64, h:84, b:84, k:1.2},
  "7": {s:5, x:359, y:384, w:66, h:84, b:84, k:1.2},
  "8": {s:5, x:606, y:385, w:68, h:85, b:85, k:1.2},
  "9": {s:5, x:828, y:386, w:62, h:82, b:82, k:1.2},
  ",": {s:5, x:363, y:743, w:23, h:40, b:24, k:1.15},
  ".": {s:5, x:465, y:741, w:23, h:23, b:23, k:1.15},
  ":": {s:5, x:420, y:997, w:20, h:54, b:54, k:1.15},
  "!": {s:5, x:543, y:991, w:20, h:74, b:74, k:1.15},
  "?": {s:5, x:649, y:994, w:48, h:77, b:77, k:1.15},
  "-": {s:5, x:796, y:1019, w:45, h:17, b:51, k:1.15},
  "–": {s:5, x:924, y:997, w:57, h:16, b:50, k:1.15},
  "à": {s:5, x:353, y:1350, w:41, h:64, b:64, k:1.35},
  "á": {s:5, x:482, y:1349, w:40, h:65, b:65, k:1.35},
  "â": {s:5, x:620, y:1349, w:52, h:65, b:65, k:1.35},
  "ã": {s:5, x:745, y:1350, w:51, h:64, b:64, k:1.35},
  "ç": {s:5, x:849, y:1368, w:35, h:68, b:58, k:1.35},
  "è": {s:5, x:949, y:1350, w:48, h:64, b:64, k:1.35},
  "ê": {s:5, x:1057, y:1349, w:35, h:65, b:65, k:1.35},
  "í": {s:5, x:1172, y:1349, w:17, h:65, b:65, k:1.35},
  "ô": {s:5, x:1271, y:1349, w:35, h:65, b:65, k:1.35},
  "ó": {s:5, x:1401, y:1349, w:35, h:65, b:65, k:1.35}
};

// Ajuste para .jpg ou .png conforme os arquivos reais na pasta assets/
const SHEETS = { 4: 'assets/amaneja-4.png', 5: 'assets/amaneja-5.png' };
const CAP_H = 103;
const GLYPH_COLOR = '#1e5a38';
const sheetImg = {};
let glyphsReady = false;

function loadSheets() {
  return Promise.all(Object.entries(SHEETS).map(([k, src]) => new Promise(res => {
    const im = new Image();
    im.onload = () => { sheetImg[k] = im; res(true); };
    im.onerror = () => res(false);
    im.src = src;
  }))).then(r => { glyphsReady = r.some(Boolean); });
}

function glyphCanvas(text, size, maxW) {
  const dpr = window.devicePixelRatio || 1;
  const sc = size / CAP_H;
  const gap = size * 0.06;
  const space = size * 0.36;
  const font = `800 ${size * 0.92}px "Fraunces", "Plus Jakarta Sans", sans-serif`;
  const probe = document.createElement('canvas').getContext('2d');
  probe.font = font;

  const items = [...text].map(ch => {
    const g = GLYPH_MAP[ch];
    if (ch === ' ') return { ch, w: space, sp: true };
    if (g && sheetImg[g.s]) return { ch, g, w: g.w * g.k * sc };
    return { ch, w: probe.measureText(ch).width, fb: true };
  });

  const lines = [[]];
  let lw = 0, word = [], ww = 0;
  const flush = () => {
    if (lw + ww > maxW && lines.at(-1).length) {
      lines.push([]);
      lw = 0;
    }
    lines.at(-1).push(...word);
    lw += ww;
    word = [];
    ww = 0;
  };

  items.forEach(it => {
    if (it.sp) {
      flush();
      lines.at(-1).push(it);
      lw += it.w;
    } else {
      word.push(it);
      ww += it.w + gap;
    }
  });
  flush();

  const lineH = size * 1.45;
  const W = Math.min(maxW, Math.max(40, ...lines.map(l => l.reduce((a, i) => a + i.w + gap, 0)))) + 4;
  const c = document.createElement('canvas');
  c.width = Math.ceil(W * dpr);
  c.height = Math.ceil(lineH * lines.length * dpr);
  c.style.width = W + 'px';
  c.style.height = lineH * lines.length + 'px';

  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingQuality = 'high';

  lines.forEach((line, li) => {
    let x = 2;
    const base = li * lineH + size * 1.15;
    line.forEach(it => {
      if (it.g) {
        const g = it.g, d = sc * g.k;
        ctx.drawImage(sheetImg[g.s], g.x, g.y, g.w, g.h, x, base - g.b * d, g.w * d, g.h * d);
      } else if (it.fb) {
        ctx.font = font;
        ctx.fillStyle = GLYPH_COLOR;
        ctx.fillText(it.ch, x, base);
      }
      x += it.w + (it.sp ? 0 : gap);
    });
  });

  return c;
}

function renderGlyphTitles() {
  document.querySelectorAll('[data-glyph]').forEach(el => {
    if (!el.dataset.text) el.dataset.text = el.textContent.trim();
    const text = el.dataset.text;
    const size = +el.dataset.size || 28;
    el.textContent = '';

    if (!glyphsReady) {
      el.textContent = text;
      el.style.cssText = `font-family:"Fraunces",Georgia,serif;font-weight:700;color:var(--palma-dark);font-size:${size}px;line-height:1.15`;
      return;
    }

    const maxW = Math.max(120, (el.parentElement?.clientWidth || 320) - (el.tagName === 'H1' ? 130 : 24));
    const sr = document.createElement('span');
    sr.className = 'sr';
    sr.textContent = text;

    const c = glyphCanvas(text, size, maxW);
    c.className = 'glyph-title';
    c.setAttribute('aria-hidden', 'true');
    el.append(sr, c);
  });
}

/* ===================== ESTADO E PERSISTÊNCIA ===================== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORAGE_KEY = 'amaneja-pro-v2';

const SEED_POSTS = [
  { id: 'p1', t: 'Doação', title: 'Palma seca de roçado limpo (esqueleto fibroso)', qty: 12, loc: 'Sítio próximo a Caruaru', dist: 3, created: Date.now() - 36e5 * 6 },
  { id: 'p2', t: 'Troca', title: 'Fibra seca por raquetes de palma verde sadias', qty: 8, loc: 'Zona rural de Bezerros', dist: 12, created: Date.now() - 36e5 * 18 },
  { id: 'p3', t: 'Pedido', title: 'Preciso de palma seca para montar filtro caseiro', qty: 5, loc: 'Comunidade perto de Gravatá', dist: 24, created: Date.now() - 36e5 * 30 }
];

const TIPS = [
  'Para o filtro, use apenas o esqueleto fibroso da palma seca livre de mofo, sem misturar areia, carvão ou argila.',
  'Colha raquetes de palma verde no início da manhã para extrair a mucilagem com mais facilidade.',
  'Água muito barrenta acelera o desgaste da fibra seca: registre o nível de turbidez para prever a troca com precisão.',
  'Aplique a calda de mucilagem fora do horário de sol forte para evitar secagem rápida sobre a superfície.',
  'Compartilhe sobras de fibra seca na comunidade: o que sobra em um roçado pode abastecer o filtro de outro vizinho.'
];

function freshState() {
  const now = Date.now();
  return {
    liters: 0,
    weightedLoad: 0,
    cap: 500,
    warnPct: 80,
    cycleStart: now,
    swaps: 0,
    logs: [],
    appLogs: [],
    ck: [],
    posts: SEED_POSTS,
    pest: '',
    tipIdx: 0,
    profile: { name: '', site: '', city: '', role: 'Produtor(a) rural' }
  };
}

let S = loadState();

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Object.assign(freshState(), raw || {});
  } catch {
    return freshState();
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
  } catch (err) {
    console.warn('Falha ao salvar no localStorage:', err);
  }
  updateStorageInfo();
}

function fmtDate(ts) {
  return new Date(ts).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function fmtShortDate(ts) {
  return new Date(ts).toLocaleDateString('pt-BR');
}

function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ===================== CONTA: CADASTRO, LOGIN E RECUPERAÇÃO ===================== */
const ACCOUNTS_KEY = 'amaneja-accounts-v1';
const SESSION_KEY = 'amaneja-session-v1';
let pendingRecoveryCode = '';

function hashPass(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'h_' + (h >>> 0).toString(16);
}

function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
  } catch {
    return [];
  }
}

function setAccounts(list) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
}

function getSessionUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
  } catch {
    return null;
  }
}

function setSessionUser(user) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
}

function setAuthMode(mode) {
  $$('.auth-tabs .chip').forEach(c => c.classList.toggle('on', c.dataset.auth === mode));
  if ($('#loginForm')) $('#loginForm').hidden = mode !== 'login';
  if ($('#registerForm')) $('#registerForm').hidden = mode !== 'register';
  if ($('#forgotForm')) $('#forgotForm').hidden = mode !== 'forgot';

  const titles = {
    login: 'Entrar na conta',
    register: 'Criar nova conta',
    forgot: 'Recuperar senha'
  };
  if ($('#authTitle')) $('#authTitle').textContent = titles[mode] || 'Acesso do usuário';
}

function openAuthScreen(mode = 'login') {
  if ($('#splash')) $('#splash').hidden = true;
  if ($('#app')) $('#app').hidden = true;
  if ($('#authScreen')) $('#authScreen').hidden = false;
  setAuthMode(mode);
}

$('#btnOpenAuth')?.addEventListener('click', () => openAuthScreen('login'));
$('#btnBackSplash')?.addEventListener('click', () => {
  if ($('#authScreen')) $('#authScreen').hidden = true;
  if ($('#splash')) $('#splash').hidden = false;
});
$$('.auth-tabs .chip').forEach(btn => {
  btn.addEventListener('click', () => setAuthMode(btn.dataset.auth));
});
$('#goForgotLink')?.addEventListener('click', () => setAuthMode('forgot'));
$('#goRegisterLink')?.addEventListener('click', () => setAuthMode('register'));

$('#registerForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#regName').value.trim();
  const userId = $('#regUser').value.trim().toLowerCase();
  const site = $('#regSite').value.trim();
  const city = $('#regCity').value.trim();
  const role = $('#regRole').value;
  const pass = $('#regPass').value;
  const pass2 = $('#regPass2').value;

  if (pass.length < 4) return toast('A senha deve ter pelo menos 4 caracteres');
  if (pass !== pass2) return toast('As senhas não coincidem');

  const accounts = getAccounts();
  if (accounts.some(acc => acc.userId === userId)) {
    return toast('Esse usuário ou e-mail já está cadastrado');
  }

  const newAcc = {
    userId,
    passHash: hashPass(pass),
    profile: { name, site, city, role }
  };
  accounts.push(newAcc);
  setAccounts(accounts);
  setSessionUser({ userId: newAcc.userId, profile: newAcc.profile });

  S.profile = { ...newAcc.profile };
  save();
  e.target.reset();
  openApp();
  toast(`Conta criada! Bem-vindo(a), ${name}`);
});

$('#loginForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const userId = $('#loginUser').value.trim().toLowerCase();
  const pass = $('#loginPass').value;
  const accounts = getAccounts();
  const found = accounts.find(acc => acc.userId === userId && acc.passHash === hashPass(pass));

  if (!found) {
    return toast('Usuário ou senha inválidos');
  }

  setSessionUser({ userId: found.userId, profile: found.profile });
  S.profile = { ...found.profile };
  save();
  e.target.reset();
  openApp();
  toast(`Login realizado: ${found.profile.name || found.userId}`);
});

$('#btnGenCode')?.addEventListener('click', () => {
  const userId = ($('#recUser').value || '').trim().toLowerCase();
  const accounts = getAccounts();
  const exists = accounts.some(acc => acc.userId === userId);
  if (!userId) return toast('Informe o usuário ou e-mail primeiro');
  if (!exists) return toast('Nenhuma conta encontrada com esse usuário/e-mail');

  pendingRecoveryCode = String(Math.floor(100000 + Math.random() * 900000));
  if ($('#recCodeBadge')) $('#recCodeBadge').textContent = `Código: ${pendingRecoveryCode}`;
  toast('Código gerado para recuperação local');
});

$('#forgotForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const userId = $('#recUser').value.trim().toLowerCase();
  const code = $('#recCodeInput').value.trim();
  const newPass = $('#recNewPass').value;

  if (!pendingRecoveryCode || code !== pendingRecoveryCode) {
    return toast('Código de verificação incorreto ou não gerado');
  }
  if (newPass.length < 4) {
    return toast('A nova senha deve ter pelo menos 4 caracteres');
  }

  const accounts = getAccounts();
  const idx = accounts.findIndex(acc => acc.userId === userId);
  if (idx === -1) return toast('Conta não encontrada');

  accounts[idx].passHash = hashPass(newPass);
  setAccounts(accounts);
  pendingRecoveryCode = '';
  if ($('#recCodeBadge')) $('#recCodeBadge').textContent = 'Código: —';
  e.target.reset();
  setAuthMode('login');
  if ($('#loginUser')) $('#loginUser').value = userId;
  toast('Senha redefinida! Agora faça login.');
});

function renderAccountSession() {
  const el = $('#sessionStatus');
  if (!el) return;
  const session = getSessionUser();
  el.textContent = session
    ? `Conectado como ${session.profile?.name || session.userId} (${session.userId}).`
    : 'Modo local sem conta conectada (você pode usar o app direto ou criar uma conta).';
}

$('#btnManageAccount')?.addEventListener('click', () => openAuthScreen('login'));
$('#btnLogout')?.addEventListener('click', () => {
  setSessionUser(null);
  renderAccountSession();
  toast('Você saiu da conta');
});

/* ===================== NAVEGAÇÃO ===================== */
function goTab(name) {
  $$('.tab').forEach(tab => tab.classList.toggle('active', tab.id === 'tab-' + name));
  $$('.nav button').forEach(btn => btn.classList.toggle('on', btn.dataset.tab === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderGlyphTitles();
  if (name === 'filtro') drawFilterChart();
}

$$('.nav button').forEach(b => b.addEventListener('click', () => goTab(b.dataset.tab)));
$$('[data-go]').forEach(b => b.addEventListener('click', () => goTab(b.dataset.go)));

function openApp() {
  if ($('#splash')) $('#splash').hidden = true;
  if ($('#authScreen')) $('#authScreen').hidden = true;
  if ($('#app')) $('#app').hidden = false;
  renderAll();
  goTab('inicio');
}

$('#btnEnter')?.addEventListener('click', openApp);

$('#btnDemo')?.addEventListener('click', () => {
  const now = Date.now();
  S = Object.assign(freshState(), {
    liters: 380,
    weightedLoad: 430,
    cap: 500,
    warnPct: 80,
    cycleStart: now - 10 * 864e5,
    swaps: 2,
    ck: [0, 1, 2, 3],
    logs: [
      { id: 'l1', date: now - 8 * 864e5, liters: 120, factor: 1.3, load: 156, note: 'Teste inicial de bancada' },
      { id: 'l2', date: now - 4 * 864e5, liters: 140, factor: 1.0, load: 140, note: 'Uso doméstico diário' },
      { id: 'l3', date: now - 1 * 864e5, liters: 120, factor: 1.12, load: 134, note: 'Água moderadamente turva' }
    ],
    appLogs: [
      { id: 'a1', date: now - 3 * 864e5, pest: 'Cochonilha-do-carmim', plants: 18, litersCalda: 13.5, mucilageMl: 4500 }
    ],
    profile: { name: 'Seu Antônio', site: 'Sítio Pedra Branca', city: 'Caruaru - PE', role: 'Produtor(a) rural' }
  });
  save();
  openApp();
  toast('Cenário de demonstração carregado');
});

$('#btnReset')?.addEventListener('click', () => {
  if (!confirm('Apagar todos os registros e voltar ao estado inicial?')) return;
  S = freshState();
  save();
  renderAll();
  drawFilterChart();
  toast('Dados reiniciados');
});

function updateNetBadge() {
  const badge = $('#netBadge');
  if (!badge) return;
  const online = navigator.onLine;
  badge.textContent = online ? '● Online' : '● Offline';
  badge.classList.toggle('offline', !online);
}
window.addEventListener('online', updateNetBadge);
window.addEventListener('offline', updateNetBadge);

/* ===================== FRENTE 1: FILTRO DE FIBRA SECA ===================== */
function getSaturationPct() {
  const effective = (S.liters * 0.65) + (S.weightedLoad * 0.35);
  return Math.min(100, Math.round((effective / Math.max(1, S.cap)) * 100));
}

function getDailyRate() {
  const elapsedDays = Math.max(0.5, (Date.now() - S.cycleStart) / 864e5);
  return S.liters / elapsedDays;
}

function recordFiltration(liters, factor = 1.3, note = '') {
  const cleanL = Number(liters);
  if (!(cleanL > 0)) return toast('Informe um volume maior que zero');
  const cleanFactor = Number(factor) || 1.3;
  const loadGain = Math.round(cleanL * cleanFactor);

  S.liters = Number((S.liters + cleanL).toFixed(1));
  S.weightedLoad = Number((S.weightedLoad + loadGain).toFixed(1));
  S.logs.unshift({
    id: 'log_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    date: Date.now(),
    liters: cleanL,
    factor: cleanFactor,
    load: loadGain,
    note: note.trim()
  });

  save();
  renderAll();
  drawFilterChart();

  if (getSaturationPct() >= S.warnPct) {
    toast(`⚠️ Filtro atingiu ${getSaturationPct()}% de saturação`);
  } else {
    toast(`Registrado: +${cleanL} L de água filtrada`);
  }
}

$('#filterLogForm')?.addEventListener('submit', e => {
  e.preventDefault();
  recordFiltration($('#litIn').value, $('#turbIn').value, $('#noteIn').value);
  $('#litIn').value = '';
  $('#noteIn').value = '';
});

$$('[data-add]').forEach(btn => {
  btn.addEventListener('click', () => recordFiltration(btn.dataset.add, $('#turbIn')?.value || 1.3, 'Atalho rápido'));
});

$('#capIn')?.addEventListener('change', e => {
  S.cap = Math.max(50, Number(e.target.value) || 500);
  save();
  renderAll();
  drawFilterChart();
});

$('#warnIn')?.addEventListener('change', e => {
  S.warnPct = Math.min(95, Math.max(40, Number(e.target.value) || 80));
  save();
  renderAll();
});

$('#btnSwap')?.addEventListener('click', () => {
  if (S.liters === 0 && !confirm('Nenhum litro registrado neste ciclo. Registrar troca mesmo assim?')) return;
  S.logs.unshift({
    id: 'swap_' + Date.now(),
    date: Date.now(),
    liters: 0,
    factor: 0,
    load: 0,
    note: `TROCA DE FIBRA CONCLUÍDA (ciclo anterior fechou com ${S.liters} L)`
  });
  S.liters = 0;
  S.weightedLoad = 0;
  S.cycleStart = Date.now();
  S.swaps += 1;
  save();
  renderAll();
  drawFilterChart();
  toast('Nova camada de fibra seca iniciada');
});

function drawFilterChart() {
  const canvas = $('#filterChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || 420;
  const cssH = 165;

  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const cycleLogs = S.logs
    .filter(item => item.liters > 0 && item.date >= S.cycleStart)
    .slice(0, 10)
    .reverse();

  if (!cycleLogs.length) {
    ctx.fillStyle = '#5c665f';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Sem lançamentos neste ciclo para plotar o gráfico.', cssW / 2, cssH / 2);
    return;
  }

  const padL = 34, padR = 14, padT = 18, padB = 26;
  const plotW = cssW - padL - padR;
  const plotH = cssH - padT - padB;
  const maxVal = Math.max(10, ...cycleLogs.map(x => x.liters));
  const avgVal = cycleLogs.reduce((a, b) => a + b.liters, 0) / cycleLogs.length;

  ctx.strokeStyle = '#d8cbb6';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, padT + plotH);
  ctx.lineTo(padL + plotW, padT + plotH);
  ctx.stroke();

  const avgY = padT + plotH - (avgVal / maxVal) * plotH;
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = '#1d5c39';
  ctx.beginPath();
  ctx.moveTo(padL, avgY);
  ctx.lineTo(padL + plotW, avgY);
  ctx.stroke();
  ctx.restore();

  const stepW = plotW / cycleLogs.length;
  const barW = Math.min(34, Math.max(12, stepW * 0.58));

  cycleLogs.forEach((item, idx) => {
    const h = Math.max(4, (item.liters / maxVal) * plotH);
    const x = padL + idx * stepW + (stepW - barW) / 2;
    const y = padT + plotH - h;

    ctx.fillStyle = '#1973a5';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, barW, h, [6, 6, 0, 0]);
    else ctx.rect(x, y, barW, h);
    ctx.fill();

    ctx.fillStyle = '#5c665f';
    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`#${idx + 1}`, x + barW / 2, cssH - 8);
  });

  ctx.fillStyle = '#5c665f';
  ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${maxVal}L`, 4, padT + 8);
  ctx.fillText('0L', 10, padT + plotH);
}

$('#btnExportCsv')?.addEventListener('click', () => {
  if (!S.logs.length) return toast('Não há registros para exportar');
  const rows = [
    ['DataHora', 'Litros', 'FatorTurbidez', 'CargaPonderada', 'Observacao'],
    ...S.logs.map(r => [
      `"${fmtDate(r.date)}"`,
      r.liters,
      r.factor,
      r.load,
      `"${(r.note || '').replace(/"/g, '""')}"`
    ])
  ];
  downloadFile(rows.map(r => r.join(';')).join('\n'), 'amaneja-filtragem.csv', 'text/csv;charset=utf-8;');
  toast('CSV exportado');
});

const CHECKLIST_ITEMS = [
  'Selecionar palma seca íntegra do campo, sem sinais de mofo ou apodrecimento',
  'Remover espinhos e cascas soltas com segurança',
  'Lavar e secar adequadamente para manter a estrutura fibrosa limpa',
  'Abrir e distribuir as fibras em camadas uniformes',
  'Compactar de forma homogênea para evitar caminhos preferenciais'
];

function renderChecklist() {
  const box = $('#checklist');
  if (!box) return;
  box.innerHTML = '';
  CHECKLIST_ITEMS.forEach((txt, i) => {
    const label = document.createElement('label');
    label.className = 'ck';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = S.ck.includes(i);
    cb.addEventListener('change', () => {
      S.ck = cb.checked ? [...new Set([...S.ck, i])] : S.ck.filter(x => x !== i);
      save();
      if ($('#ckCount')) $('#ckCount').textContent = `${S.ck.length}/${CHECKLIST_ITEMS.length}`;
      if (S.ck.length === CHECKLIST_ITEMS.length) toast('Checklist de preparo concluído');
    });
    label.append(cb, document.createTextNode(txt));
    box.append(label);
  });
  if ($('#ckCount')) $('#ckCount').textContent = `${S.ck.length}/${CHECKLIST_ITEMS.length}`;
}

function calcEconomy() {
  if (!$('#ecoOut')) return 0;
  const l = Number($('#ecoL')?.value);
  const p = Number($('#ecoP')?.value);
  const r = Number($('#ecoR')?.value);
  if (!(l > 0 && p > 0 && r > 0)) {
    $('#ecoOut').textContent = 'Preencha consumo, preço e rendimento para simular.';
    return 0;
  }
  const monthlyRefills = (l * 4.33) / r;
  const monthlyCost = monthlyRefills * p;
  const annualSaving = monthlyCost * 12;

  $('#ecoOut').innerHTML =
    `Refis comerciais estimados: <b>${monthlyRefills.toFixed(1).replace('.', ',')} / mês</b> (<b>R$ ${monthlyCost.toFixed(2).replace('.', ',')}</b>/mês).<br>` +
    `Economia projetada com fibra de palma seca: <b>R$ ${annualSaving.toFixed(2).replace('.', ',')} / ano</b>.`;
  return annualSaving;
}
['#ecoL', '#ecoP', '#ecoR'].forEach(sel => $(sel)?.addEventListener('input', renderAll));

function renderFilter() {
  if (!$('#fPct')) return;
  const pct = getSaturationPct();
  const warn = pct >= S.warnPct;
  const rate = getDailyRate();
  const remainingL = Math.max(0, S.cap - S.liters);
  const etaText = remainingL === 0
    ? 'Troca recomendada agora'
    : rate > 0.2
      ? `Estimativa: ~${Math.ceil(remainingL / rate)} dia(s)`
      : 'Registre mais leituras para prever dias';

  $$('.capTxt').forEach(el => { el.textContent = S.cap; });
  $('#fPct').textContent = pct + '%';
  $('#fL').textContent = S.liters;
  if ($('#fWeighted')) $('#fWeighted').textContent = S.weightedLoad;
  if ($('#fDays')) $('#fDays').textContent = etaText;
  if ($('#lastSwap')) $('#lastSwap').textContent = fmtShortDate(S.cycleStart);
  if ($('#swapCount')) $('#swapCount').textContent = S.swaps;
  if ($('#capIn')) $('#capIn').value = S.cap;
  if ($('#warnIn')) $('#warnIn').value = S.warnPct;

  const fBar = $('#fBar');
  if (fBar) {
    fBar.style.width = pct + '%';
    fBar.classList.toggle('warn', warn);
  }
  if ($('#fAlert')) $('#fAlert').hidden = !warn;

  const cycleSum = S.logs
    .filter(x => x.liters > 0 && x.date >= S.cycleStart)
    .reduce((acc, x) => acc + x.liters, 0);
  if ($('#chartTotal')) $('#chartTotal').textContent = `${cycleSum.toFixed(0)} L`;

  const histEl = $('#histList');
  if (histEl) {
    histEl.innerHTML = '';
    if (!S.logs.length) {
      histEl.innerHTML = '<li class="muted">Nenhuma filtragem registrada ainda.</li>';
    } else {
      S.logs.slice(0, 12).forEach(item => {
        const li = document.createElement('li');
        const info = item.liters > 0
          ? `<b>${item.liters} L</b> (carga ${item.load} pts · fator ${item.factor}x)`
          : `<b>Ciclo / Troca</b>`;
        li.innerHTML = `${info} — <span class="muted">${fmtDate(item.date)}</span>${item.note ? `<br><span class="muted small">${item.note}</span>` : ''}`;
        histEl.append(li);
      });
    }
  }
}

/* ===================== FRENTE 2: LAVOURA E MUCILAGEM ===================== */
const PEST_DATA = {
  cochonilha: {
    icon: '⚪',
    label: 'Cochonilha',
    desc: 'Colônias esbranquiçadas/algodoadas nas raquetes; exsudato avermelhado ao esmagar. Requer cobertura uniforme da calda de mucilagem.'
  },
  pulgao: {
    icon: '🐜',
    label: 'Pulgões',
    desc: 'Concentração de pequenos insetos em brotações e áreas tenras. Atenção à cobertura das partes novas.'
  },
  outro: {
    icon: '🌿',
    label: 'Mancha / Outro',
    desc: 'Caso observe dano sem identificação clara, registre a foto e busque orientação técnica local antes de aplicar.'
  }
};

function renderPests() {
  const box = $('#pests');
  if (!box) return;
  box.innerHTML = '';
  Object.entries(PEST_DATA).forEach(([key, p]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pest' + (S.pest === key ? ' on' : '');
    b.innerHTML = `<span>${p.icon}</span>${p.label}`;
    b.addEventListener('click', () => {
      S.pest = key;
      save();
      renderPests();
      calcMucilage();
    });
    box.append(b);
  });

  if (S.pest && PEST_DATA[S.pest] && $('#pestHelp')) {
    $('#pestHelp').innerHTML = `<b>${PEST_DATA[S.pest].label}:</b> ${PEST_DATA[S.pest].desc}`;
  }
}

$('#pestFile')?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const box = $('#scanPreviewBox');
      const canvas = $('#scanCanvas');
      const ctx = canvas.getContext('2d');
      const w = 320, h = 200;
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);

      const { data } = ctx.getImageData(0, 0, w, h);
      let brightPixels = 0;
      let darkPixels = 0;
      const total = data.length / 4;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const lum = (r + g + b) / 3;
        if (lum > 185 && Math.max(r, g, b) - Math.min(r, g, b) < 45) brightPixels++;
        if (lum < 55) darkPixels++;
      }

      const brightPct = ((brightPixels / total) * 100).toFixed(1);
      const darkPct = ((darkPixels / total) * 100).toFixed(1);

      let suggestion = 'outro';
      let verdict = 'Padrão visual misto/neutro na amostra.';
      if (Number(brightPct) > 12) {
        suggestion = 'cochonilha';
        verdict = `Alta fração de áreas claras/esbranquiçadas (${brightPct}%) — compatível com simulação de cochonilha.`;
      } else if (Number(darkPct) > 18) {
        suggestion = 'pulgao';
        verdict = `Presença marcante de áreas escuras/densas (${darkPct}%) — simulação de foco em brotos/pulgões.`;
      }

      S.pest = suggestion;
      save();
      renderPests();
      calcMucilage();

      if (box) box.hidden = false;
      if ($('#scanMetrics')) {
        $('#scanMetrics').innerHTML =
          `<b>Análise de pixels (${file.name}):</b> ${verdict}<br>` +
          `<span class="muted small">Áreas claras: ${brightPct}% · Áreas escuras: ${darkPct}% (simulação heurística sem validação entomológica).</span>`;
      }
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

function calcMucilage() {
  if (!$('#calcOut')) return { plants: 1, litersCalda: 0, mucilageMl: 0 };
  const plants = Math.max(1, Number($('#plN')?.value) || 1);
  const sizeF = Number($('#plSize')?.value) || 1;
  const sevF = Number($('#plS')?.value) || 1;
  const baseMl = Math.max(20, Number($('#plMl')?.value) || 150);

  const totalMl = plants * baseMl * sizeF * sevF;
  const litersCalda = totalMl / 1000;
  const mucilageMl = Math.round(totalMl * 0.35);
  const waterMl = Math.round(totalMl * 0.65);
  const estPadCount = Math.max(1, Math.ceil(mucilageMl / 180));

  $('#calcOut').innerHTML =
    `Calda total estimada: <b>${litersCalda.toFixed(2).replace('.', ',')} L</b> (${Math.round(totalMl)} mL)<br>` +
    `Proporção simulada: <b>${mucilageMl} mL</b> de mucilagem de palma verde (~<b>${estPadCount}</b> raquete(s) média(s)) + <b>${waterMl} mL</b> de água.<br>` +
    `<span class="muted small">Simulação de apoio para etapas futuras; teste biológico com insetos não realizado.</span>`;

  return { plants, litersCalda: Number(litersCalda.toFixed(2)), mucilageMl };
}
['#plN', '#plSize', '#plS', '#plMl'].forEach(sel => $(sel)?.addEventListener('input', calcMucilage));

$('#btnLogApp')?.addEventListener('click', () => {
  const calc = calcMucilage();
  const pestName = S.pest && PEST_DATA[S.pest] ? PEST_DATA[S.pest].label : 'Não especificada';
  S.appLogs.unshift({
    id: 'app_' + Date.now(),
    date: Date.now(),
    pest: pestName,
    plants: calc.plants,
    litersCalda: calc.litersCalda,
    mucilageMl: calc.mucilageMl
  });
  save();
  renderAppHistory();
  toast('Aplicação registrada no histórico');
});

function renderAppHistory() {
  const ul = $('#appHistList');
  if (!ul) return;
  ul.innerHTML = '';
  if (!S.appLogs.length) {
    ul.innerHTML = '<li class="muted">Nenhuma aplicação registrada ainda.</li>';
    return;
  }
  S.appLogs.slice(0, 8).forEach(a => {
    const li = document.createElement('li');
    li.innerHTML = `<b>${a.pest}</b> · ${a.plants} plantas · <b>${a.litersCalda} L</b> de calda (${a.mucilageMl} mL mucilagem) — <span class="muted">${fmtDate(a.date)}</span>`;
    ul.append(li);
  });
}

let timerSec = 30 * 60;
let timerInterval = null;

function updateTimerDisp() {
  if (!$('#timerDisp')) return;
  const m = String(Math.floor(timerSec / 60)).padStart(2, '0');
  const s = String(timerSec % 60).padStart(2, '0');
  $('#timerDisp').textContent = `${m}:${s}`;
}

$('#btnTimerToggle')?.addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    $('#btnTimerToggle').textContent = 'Retomar timer';
    return;
  }
  $('#btnTimerToggle').textContent = 'Pausar';
  timerInterval = setInterval(() => {
    if (timerSec > 0) {
      timerSec -= 1;
      updateTimerDisp();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      $('#btnTimerToggle').textContent = 'Iniciar timer';
      toast('Tempo de 30 min concluído! Pode coar a mucilagem.');
    }
  }, 1000);
});

$('#btnTimerReset')?.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSec = 30 * 60;
  updateTimerDisp();
  if ($('#btnTimerToggle')) $('#btnTimerToggle').textContent = 'Iniciar timer';
});

const STEPS = [
  ['01', 'Colher palma verde', 'Corte raquetes sadias de palma forrageira usando luvas e ferramenta limpa.'],
  ['02', 'Limpar e picar', 'Retire espinhos e reduza a raquete em cubos pequenos para aumentar a área de contato.'],
  ['03', 'Extrair mucilagem', 'Misture na água e aguarde cerca de 30 minutos para soltar o material mucilaginoso.'],
  ['04', 'Coar a calda', 'Passe por peneira ou pano limpo para evitar entupir o pulverizador.'],
  ['05', 'Aplicar com critério', 'Aplique fora do sol forte e anote a data para acompanhar a evolução.']
];

/* ===================== COMUNIDADE ===================== */
let activeFilter = 'Todos';

function renderPosts() {
  const box = $('#posts');
  if (!box) return;
  const query = ($('#postSearch')?.value || '').trim().toLowerCase();
  const sort = $('#postSort')?.value || 'recent';

  let list = S.posts.filter(p => {
    const matchType = activeFilter === 'Todos' || p.t === activeFilter;
    const matchText = !query || p.title.toLowerCase().includes(query) || p.loc.toLowerCase().includes(query);
    return matchType && matchText;
  });

  if (sort === 'qtyDesc') list = [...list].sort((a, b) => b.qty - a.qty);
  else if (sort === 'distAsc') list = [...list].sort((a, b) => (a.dist ?? 999) - (b.dist ?? 999));
  else list = [...list].sort((a, b) => (b.created || 0) - (a.created || 0));

  box.innerHTML = '';
  if (!list.length) {
    box.innerHTML = '<div class="card"><p class="muted">Nenhum aviso encontrado com esse filtro.</p></div>';
  } else {
    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'post';
      const distTxt = p.dist !== '' && p.dist != null ? ` · ≈ ${p.dist} km` : '';
      card.innerHTML =
        `<span class="tag ${p.t}">${p.t}</span>` +
        `<h3>${p.title}</h3>` +
        `<p class="muted small"><b>${p.qty} kg</b> · ${p.loc}${distTxt}</p>`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-water';
      btn.textContent = 'Combinar retirada (WhatsApp)';
      btn.addEventListener('click', () => {
        const msg = `Olá! Vi seu aviso de ${p.t.toLowerCase()} (${p.qty} kg — "${p.title}") no Amanejá. Podemos combinar a retirada?`;
        navigator.clipboard?.writeText(msg).catch(() => {});
        toast('Mensagem copiada para a área de transferência');
        window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      });

      card.append(btn);
      box.append(card);
    });
  }

  if ($('#impPosts')) $('#impPosts').textContent = S.posts.length;
  if ($('#impKg')) $('#impKg').textContent = S.posts.reduce((acc, p) => acc + (Number(p.qty) || 0), 0).toFixed(1).replace('.', ',');
}

$$('#filters .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    activeFilter = chip.dataset.f;
    $$('#filters .chip').forEach(c => c.classList.toggle('on', c === chip));
    renderPosts();
  });
});
$('#postSearch')?.addEventListener('input', renderPosts);
$('#postSort')?.addEventListener('change', renderPosts);

$('#postForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const loc = $('#pLoc').value.trim();
  if (/\b(rua|avenida|av\.|travessa|tv\.|nº|n°)\b|\d{3,}/i.test(loc)) {
    return toast('Use apenas a região aproximada, sem endereço exato.');
  }

  S.posts.unshift({
    id: 'post_' + Date.now(),
    t: $('#pType').value,
    title: $('#pTitle').value.trim(),
    qty: Math.max(0.5, Number($('#pQty').value) || 1),
    loc,
    dist: $('#pDist')?.value !== '' ? Number($('#pDist').value) : null,
    created: Date.now()
  });
  save();
  renderPosts();
  e.target.reset();
  if ($('#pQty')) $('#pQty').value = 5;
  toast('Aviso publicado no mural');
});

/* ===================== PERFIL E BACKUP ===================== */
function renderProfile() {
  const p = S.profile || {};
  if ($('#profName')) $('#profName').value = p.name || '';
  if ($('#profSite')) $('#profSite').value = p.site || '';
  if ($('#profCity')) $('#profCity').value = p.city || '';
  if ($('#profRole')) $('#profRole').value = p.role || 'Produtor(a) rural';

  if ($('#greetRole')) $('#greetRole').textContent = p.role || 'Produtor(a) rural';
  const who = p.name ? `Olá, ${p.name}` : 'Olá! Bem-vindo ao Amanejá';
  const place = [p.site, p.city].filter(Boolean).join(' · ');
  if ($('#greetUser')) $('#greetUser').textContent = place ? `${who} (${place})` : who;
  if ($('#cycleBadge')) $('#cycleBadge').textContent = `Ciclo #${S.swaps + 1}`;

  renderAccountSession();
}

$('#profileForm')?.addEventListener('submit', e => {
  e.preventDefault();
  S.profile = {
    name: $('#profName').value.trim(),
    site: $('#profSite').value.trim(),
    city: $('#profCity').value.trim(),
    role: $('#profRole').value
  };
  save();
  renderProfile();
  toast('Perfil salvo');
});

function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$('#btnExportJson')?.addEventListener('click', () => {
  downloadFile(JSON.stringify(S, null, 2), 'amaneja-backup.json', 'application/json');
  toast('Backup JSON exportado');
});

$('#importJsonFile')?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (!parsed || typeof parsed !== 'object') throw new Error('JSON inválido');
      S = Object.assign(freshState(), parsed);
      save();
      renderAll();
      drawFilterChart();
      toast('Backup restaurado com sucesso');
    } catch {
      toast('Arquivo JSON inválido');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

$('#btnProfileReset')?.addEventListener('click', () => $('#btnReset')?.click());

function updateStorageInfo() {
  const el = $('#storageInfo');
  if (!el) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const kb = (new Blob([raw]).size / 1024).toFixed(1);
    el.textContent = `Armazenamento local ativo (${kb} KB salvos neste navegador) · ${S.logs.length} registro(s) de filtro · ${S.appLogs.length} aplicação(ões).`;
  } catch {
    el.textContent = 'Armazenamento local indisponível neste navegador.';
  }
}

/* ===================== INÍCIO E RENDER GERAL ===================== */
$('#btnTip')?.addEventListener('click', () => {
  S.tipIdx = (S.tipIdx + 1) % TIPS.length;
  save();
  if ($('#tipTxt')) $('#tipTxt').textContent = TIPS[S.tipIdx];
});

function renderHome(annualSaving) {
  const pct = getSaturationPct();
  const warn = pct >= S.warnPct;
  const rate = getDailyRate();
  const remainingL = Math.max(0, S.cap - S.liters);

  if ($('#kpiPct')) $('#kpiPct').textContent = pct + '%';
  if ($('#kpiLitros')) $('#kpiLitros').textContent = `${S.liters} / ${S.cap} L`;
  if ($('#kpiAvg')) $('#kpiAvg').textContent = `${rate.toFixed(1).replace('.', ',')} L/d`;
  if ($('#kpiEta')) {
    $('#kpiEta').textContent = remainingL === 0 ? 'Trocar fibra' : rate > 0.2 ? `~${Math.ceil(remainingL / rate)}d p/ troca` : 'Sem consumo';
  }
  if ($('#kpiEco')) $('#kpiEco').textContent = `R$ ${Math.round(annualSaving)}`;

  if ($('#homePct')) $('#homePct').textContent = pct + '%';
  const hBar = $('#homeBar');
  if (hBar) {
    hBar.style.width = pct + '%';
    hBar.classList.toggle('warn', warn);
  }
  if ($('#homeAlert')) $('#homeAlert').hidden = !warn;
  if ($('#homeStatusText')) {
    $('#homeStatusText').textContent = S.liters > 0
      ? `Volume acumulado no ciclo: ${S.liters} L (carga ponderada ${S.weightedLoad} pts).`
      : 'Nenhuma filtragem registrada neste ciclo ainda.';
  }

  if ($('#tipTxt')) $('#tipTxt').textContent = TIPS[S.tipIdx % TIPS.length];
}

function renderAll() {
  const annualSaving = calcEconomy();
  renderProfile();
  renderFilter();
  renderChecklist();
  renderPests();
  calcMucilage();
  renderAppHistory();
  renderPosts();
  renderHome(annualSaving);
  updateStorageInfo();
  renderGlyphTitles();
}

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    renderGlyphTitles();
    drawFilterChart();
  }, 150);
});

$('#btnBackSplash')?.addEventListener('click', () => {
  if ($('#authScreen')) $('#authScreen').hidden = true;
  if ($('#app')) $('#app').hidden = true;
  if ($('#splash')) $('#splash').hidden = false;
  renderGlyphTitles();
});

$('#btnQuickEnter')?.addEventListener('click', openApp);
$('#btnQuickDemo')?.addEventListener('click', () => $('#btnDemo')?.click());

function initStartScreen() {
  const session = getSessionUser();
  if (session) {
    if (session.profile) {
      S.profile = { ...S.profile, ...session.profile };
      save();
    }
    openApp();
  } else {
    if ($('#splash')) $('#splash').hidden = true;
    if ($('#app')) $('#app').hidden = true;
    if ($('#authScreen')) $('#authScreen').hidden = false;
    setAuthMode('login');
    renderAll();
  }
}

updateNetBadge();
updateTimerDisp();
loadSheets().then(() => {
  initStartScreen();
  drawFilterChart();
});
initStartScreen();

/* ===================== ASSISTENTE VIRTUAL ALAMOA (GROQ + LOCAL) ===================== */
const ALAMOA_ENDPOINT = '/api/alamoa';
const alamoaHistory = [];

function buildAlamoaContext() {
  return {
    perfil: S.profile || {},
    filtro: {
      litrosCiclo: S.liters,
      capacidade: S.cap,
      saturacaoPct: getSaturationPct(),
      alertaPct: S.warnPct,
      trocasConcluidas: S.swaps,
      mediaDiariaLitros: Number(getDailyRate().toFixed(1))
    },
    lavoura: {
      pragaSelecionada: S.pest || 'nenhuma',
      aplicacoesRegistradas: S.appLogs.length
    },
    comunidade: {
      avisosAtivos: S.posts.length
    }
  };
}

function localAlamoaReply(question) {
  const q = question.toLowerCase();
  const pct = getSaturationPct();
  const eta = S.liters >= S.cap
    ? 'a troca já é recomendada agora'
    : getDailyRate() > 0.2
      ? `a troca estimada está em cerca de ${Math.ceil((S.cap - S.liters) / getDailyRate())} dia(s)`
      : 'ainda faltam registros diários para estimar dias';

  if (q.includes('filtro') || q.includes('troca') || q.includes('satura') || q.includes('água') || q.includes('agua')) {
    return (
      `No seu ciclo atual, o filtro está em ${pct}% de saturação (${S.liters} L de ${S.cap} L) e ${eta}.\n` +
      `Lembrete: usamos apenas fibra de palma seca (Opuntia ficus-indica) para retenção física de partículas. Para água de consumo humano, aplique tratamento complementar (como fervura ou cloração).`
    );
  }

  if (q.includes('mucilagem') || q.includes('calda') || q.includes('praga') || q.includes('cochonilha') || q.includes('pulgao') || q.includes('pulgão')) {
    return (
      `Para a calda de mucilagem, colha raquetes verdes sadias de palma forrageira, pique em pedaços pequenos, deixe na água por cerca de 30 minutos para extrair a mucilagem e coe antes de aplicar fora do sol forte.\n` +
      `Nota: os cálculos e a leitura de imagem são simulações de apoio; o ensaio biológico com insetos não foi realizado nesta etapa.`
    );
  }

  if (q.includes('mural') || q.includes('comunidade') || q.includes('doação') || q.includes('doacao') || q.includes('troca')) {
    return (
      `Na aba Mural você pode filtrar avisos de Doação, Troca e Pedido de palma seca, buscar por região e combinar retirada sem expor endereço exato de rua ou número.`
    );
  }

  return (
    `Sou a ALAMOA! Posso ajudar com o status do seu filtro (${pct}% saturado), preparo da fibra de palma seca, calda de mucilagem da palma verde ou avisos do Mural.\n` +
    `Como posso te apoiar agora?`
  );
}

function appendAlamoaMsg(role, text) {
  const box = $('#alamoaMessages');
  if (!box) return;
  const div = document.createElement('div');
  div.className = `msg ${role === 'user' ? 'msg-user' : 'msg-bot'}`;
  div.textContent = text;
  box.append(div);
  box.scrollTop = box.scrollHeight;
}

async function sendToAlamoa(userText) {
  const clean = (userText || '').trim();
  if (!clean) return;

  appendAlamoaMsg('user', clean);
  alamoaHistory.push({ role: 'user', content: clean });

  const thinkingId = 'thinking_' + Date.now();
  const box = $('#alamoaMessages');
  const thinkingEl = document.createElement('div');
  thinkingEl.id = thinkingId;
  thinkingEl.className = 'msg msg-bot muted';
  thinkingEl.textContent = 'ALAMOA pensando...';
  box?.append(thinkingEl);
  if (box) box.scrollTop = box.scrollHeight;

  let replyText = '';
  let usedGroq = false;
  let alamoaWhy = 'sem resposta do servidor';

  if (navigator.onLine && ALAMOA_ENDPOINT) {
    try {
      const resp = await fetch(ALAMOA_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          context: buildAlamoaContext(),
          history: alamoaHistory.slice(-6)
        })
      });
      if (!resp.ok) alamoaWhy = resp.status === 503 ? 'chave GROQ_API_KEY ausente' : resp.status === 404 || resp.status === 405 ? 'abra por localhost:3000, não pelo Live Server' : 'erro ' + resp.status;
      if (resp.ok) {
        const data = await resp.json();
        if (data?.reply) {
          replyText = data.reply;
          usedGroq = true;
        }
      }
    } catch (err) {
      alamoaWhy = 'servidor não acessível';
      // Cai no modo local sem interromper o usuário
    }
  }

  if (!replyText) {
    replyText = localAlamoaReply(clean);
  }

  document.getElementById(thinkingId)?.remove();
  appendAlamoaMsg('bot', replyText);
  alamoaHistory.push({ role: 'assistant', content: replyText });

  if ($('#alamoaModeLabel')) {
    $('#alamoaModeLabel').textContent = usedGroq ? 'Conectada via Groq' : `Modo local (${alamoaWhy})`;
  }
}

$('#btnOpenAlamoa')?.addEventListener('click', () => {
  const drawer = $('#alamoaDrawer');
  if (!drawer) return;
  drawer.hidden = !drawer.hidden;
  if (!drawer.hidden && !alamoaHistory.length) {
    const nome = S.profile?.name ? `${S.profile.name}` : 'por aqui';
    appendAlamoaMsg(
      'bot',
      `Oi, ${nome}! Eu sou a ALAMOA. Estou acompanhando seu ciclo do Amanejá — quer checar o filtro, o preparo da fibra seca ou a calda de mucilagem?`
    );
  }
  if (!drawer.hidden) $('#alamoaInput')?.focus();
});

$('#btnCloseAlamoa')?.addEventListener('click', () => {
  if ($('#alamoaDrawer')) $('#alamoaDrawer').hidden = true;
});

$$('.alamoa-prompts .chip').forEach(btn => {
  btn.addEventListener('click', () => sendToAlamoa(btn.dataset.ask));
});

$('#alamoaForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('#alamoaInput');
  if (!inp) return;
  const txt = inp.value;
  inp.value = '';
  sendToAlamoa(txt);
});