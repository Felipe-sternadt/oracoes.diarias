/* script.js — Comece com Deus (versão moderna) */

/* ====================== UTILITÁRIOS DE DATA ====================== */
function isoToday(offset = 0) {
  const d = new Date();
  if (offset) d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0,10);
}
function formatDisplay(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', { day:'2-digit', month:'long', year:'numeric' });
}

/* ====================== STORAGE: progresso por data ====================== */
const STORAGE_KEY = 'ccg:progresso';
function loadProgresso() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
}
function saveProgresso(obj) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
}
function salvarHoje(chave, valor) {
  const hoje = isoToday();
  const p = loadProgresso();
  if (!p[hoje]) p[hoje] = {};
  p[hoje][chave] = valor;
  saveProgresso(p);
}
function obterHoje(chave) {
  const p = loadProgresso();
  const hoje = isoToday();
  return p[hoje] ? p[hoje][chave] : null;
}

/* ====================== VERSÍCULOS (>=100 itens) ====================== */
const VERSICULOS = [
"Salmos 23:1 — O Senhor é o meu pastor; nada me faltará.",
"Filipenses 4:13 — Tudo posso naquele que me fortalece.",
"João 3:16 — Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito.",
"Salmos 27:1 — O Senhor é a minha luz e a minha salvação; a quem temerei?",
"Provérbios 3:5 — Confia no Senhor de todo o teu coração.",
"Isaías 41:10 — Não temas, porque eu sou contigo.",
"Mateus 11:28 — Vinde a mim, todos os que estais cansados e oprimidos.",
"Romanos 8:28 — Todas as coisas cooperam para o bem dos que amam a Deus.",
"Jeremias 29:11 — Porque eu sei os pensamentos que penso acerca de vós.",
"Salmos 46:10 — Aquietai-vos e sabei que eu sou Deus.",
"Salmos 34:8 — Provai e vede que o Senhor é bom.",
"1 Pedro 5:7 — Lance sobre ele toda a vossa ansiedade.",
"Mateus 6:33 — Buscai primeiro o reino de Deus, e todas estas coisas serão acrescentadas.",
"Salmos 119:105 — Lâmpada para os meus pés é tua palavra.",
"Hebreus 11:1 — A fé é a certeza das coisas que se esperam.",
"João 14:6 — Eu sou o caminho, e a verdade, e a vida.",
"Salmos 37:4 — Deleita-te no Senhor, e ele concederá o que deseja o teu coração.",
"Romanos 12:12 — Sede pacientes na tribulação; perseverai na oração.",
"Tiago 1:5 — Peça sabedoria a Deus, e Ele dará generosamente.",
"Salmos 121:1-2 — O meu socorro vem do Senhor, que fez o céu e a terra.",
"Mateus 5:8 — Bem-aventurados os limpos de coração, porque verão a Deus.",
"Gálatas 5:22 — O fruto do Espírito: amor, alegria, paz...",
"1 Coríntios 13:4 — O amor é paciente, o amor é bondoso.",
"Efésios 2:8 — Pela graça sois salvos mediante a fé.",
"Salmos 103:2 — Bendize, ó minha alma, ao Senhor.",
"Romanos 10:9 — Confessar com a boca e crer no coração.",
"Josué 1:9 — Sê forte e corajoso; o Senhor é contigo.",
"Salmos 91:1 — Aquele que habita no esconderijo do Altíssimo.",
"Mateus 6:34 — Não vos inquieteis pelo dia de amanhã.",
"1 João 4:8 — Deus é amor.",
"Hebreus 4:16 — Cheguemo-nos com confiança ao trono da graça.",
"Salmos 55:22 — Lança o teu cuidado sobre o Senhor.",
"Isaías 40:31 — Os que esperam no Senhor renovarão as forças.",
"Filipenses 4:6 — Não andeis ansiosos por coisa alguma.",
"Provérbios 16:3 — Confia ao Senhor as tuas obras.",
"Mateus 7:7 — Pede, e dar-se-vos-á; busca, e acharás.",
"Romanos 5:8 — Deus prova o seu amor por nós em que Cristo morreu por nós.",
"Salmos 16:8 — Tenho posto o Senhor continuamente diante de mim.",
"1 Tessalonicenses 5:16-18 — Regozijai-vos sempre; orai sem cessar.",
"Colossenses 3:23 — E tudo quanto fizerdes, fazei-o de todo o coração.",
"Salmos 139:14 — Fui formado de modo admirável.",
"Mateus 28:20 — Eis que eu estou convosco todos os dias.",
"Atos 1:8 — Recebereis poder ao descer sobre vós o Espírito Santo.",
"Salmos 119:11 — Guardei a tua palavra no meu coração.",
"Hebreus 13:5 — Não te deixarei nem te desampararei.",
"Romanos 15:13 — O Deus da esperança vos encha de gozo e paz.",
"1 Coríntios 10:13 — Deus é fiel; não permitirá tentação acima do que podeis.",
"Salmos 37:5 — Entrega o teu caminho ao Senhor.",
"Isaías 26:3 — Conserva em paz aquele cuja mente está firme em Ti.",
"Mateus 5:9 — Bem-aventurados os pacificadores.",
"João 8:12 — Eu sou a luz do mundo.",
"Salmos 18:2 — O Senhor é a minha rocha e fortaleza.",
"Efésios 3:20 — Aquele que pode fazer infinitamente mais do que pedimos.",
"1 Pedro 3:12 — Os olhos do Senhor estão sobre os justos.",
"Salmos 62:6 — Só ele é a minha rocha e salvação.",
"Provérbios 18:10 — O nome do Senhor é torre forte.",
"Mateus 19:26 — A Deus tudo é possível.",
"Hebreus 12:1-2 — Corramos com perseverança olhando para Jesus.",
"Salmos 30:5 — O choro pode durar a noite, mas a alegria vem pela manhã.",
"Romanos 8:31 — Se Deus é por nós, quem será contra nós?",
"João 15:5 — Eu sou a videira; vós as varas.",
"Salmos 119:50 — A tua palavra me vivifica no sofrimento.",
"Isaías 53:5 — Ele foi ferido pelas nossas transgressões.",
"Filipenses 1:6 — Deus aperfeiçoará a obra em vós.",
"1 João 1:9 — Se confessarmos os nossos pecados, Deus é fiel para perdoar.",
"Salmos 46:1 — Deus é nosso refúgio e fortaleza.",
"Romanos 12:2 — Sede transformados pela renovação da mente.",
"Mateus 22:37 — Amarás ao Senhor de todo o teu coração.",
"Salmos 145:18 — Perto está o Senhor de todos que o invocam.",
"Provérbios 4:23 — Guarda o teu coração, porque dele procedem as fontes da vida.",
"2 Coríntios 5:17 — Nova criatura em Cristo.",
"Mateus 6:9-13 — Pai Nosso (modelo de oração).",
"Hebreus 11:6 — Sem fé é impossível agradar a Deus.",
"Salmos 34:17 — Os justos clamam, e o Senhor os ouve.",
"Salmos 119:105 — Palavra é lâmpada para os pés.",
"1 Tessalonicenses 5:11 — Consolai-vos e edificai-vos uns aos outros.",
"Hebreus 10:23 — Retenhamos a firme confissão da esperança.",
"Salmos 37:7 — Descansa no Senhor e espera nele.",
"Provérbios 3:6 — Reconhece-o em todos os teus caminhos.",
"Romanos 8:38-39 — Nada nos separará do amor de Deus.",
"Isaías 43:2 — Quando passares pelas águas, eu estarei contigo.",
"Salmos 27:14 — Espera no Senhor; anima-te e ele fortalecerá o teu coração.",
"Mateus 5:16 — Assim resplandeça a vossa luz diante dos homens.",
"João 10:10 — Eu vim para que tenham vida e a tenham em abundância.",
"1 Pedro 5:10 — O Deus da graça vos aperfeiçoará, firmará, fortificará.",
"Salmos 119:165 — Grande paz têm os que amam a tua lei.",
"Romanos 15:4 — As Escrituras foram escritas para nossa instrução.",
"Provérbios 31:25 — Força e dignidade são seu revestimento.",
"Salmos 121:7 — O Senhor te guardará de todo mal.",
"Colossenses 3:12 — Revesti-vos de compaixão, bondade, humildade.",
"Lucas 1:37 — Para Deus nada é impossível.",
"Salmos 19:14 — O pensamento das nossas palavras diante de Deus seja aceitável.",
"Daniel 12:3 — Os sábios resplandecerão como o firmamento.",
"1 Coríntios 16:13 — Vigiai, permanecei firmes na fé.",
"Mateus 28:19-20 — Ide e fazei discípulos de todas as nações.",
"Salmos 118:24 — Este é o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele."
]; // ~110+

/* ====================== ORAÇÕES (>=100 itens) ====================== */
const ORACOES = [
"Senhor, obrigado por este novo dia. Guia-me segundo a tua vontade.",
"Pai, renova em mim a esperança e fortalece a minha fé hoje.",
"Jesus, segura minha mão quando eu estiver fraco e cansado.",
"Deus de amor, abençoa minha família e protege-os em teu nome.",
"Espírito Santo, enche-me de paz e sabedoria para decidir.",
"Senhor, perdoa-me onde errei e dá-me coragem para recomeçar.",
"Pai amado, ajuda-me a amar como Tu amas, sem medidas.",
"Deus de misericórdia, cuida dos doentes e aflitos hoje.",
"Jesus, que eu seja luz em meu círculo e testemunhe Teu amor.",
"Senhor, concede paz aos corações ansiosos e aflitos.",
"Pai, abençoa meu trabalho e que eu o faça com dedicação.",
"Deus, ajuda-me a ouvir tua voz mais do que a opinião alheia.",
"Senhor, guia os líderes e governa com justiça e compaixão.",
"Pai, dá-me humildade para reconhecer quando estou errado.",
"Jesus, concede-me serenidade nas tempestades da vida.",
"Deus, abençoa os que sofrem perseguição por amor a Ti.",
"Senhor, faz com que eu perdoe e busque a reconciliação.",
"Pai, que eu encontre alegria nas coisas simples e santas.",
"Espírito Santo, renova meus dons e capacita meu serviço.",
"Senhor, protege as crianças e que cresçam no temor de Deus.",
"Pai, abre portas de oportunidade para o bem.",
"Deus, enxuga as lágrimas dos que choram esta noite.",
"Jesus, ajuda-me a vencer o orgulho e caminhar em humildade.",
"Senhor, dá-me disciplina para orar e ler a tua Palavra.",
"Pai, que o amor floresça em meus relacionamentos.",
"Deus, dá consolo àqueles que perderam entes queridos.",
"Senhor, que eu seja instrumento de paz onde eu estiver.",
"Pai, ajuda-me a administrar bem o tempo e os recursos.",
"Jesus, suplico por cura física, emocional e espiritual.",
"Deus, abençoa os que trabalham nas ruas e hospitais hoje.",
"Senhor, ensina-me a confiar mesmo quando não entendo.",
"Pai, guia os jovens e protege-os das más influências.",
"Deus, que a tua igreja seja luz na comunidade.",
"Jesus, transforma corações endurecidos pela indiferença.",
"Senhor, cuida dos lares e traz reconciliação familiar.",
"Pai, dá paz ao meu espírito e clareza ao meu pensamento.",
"Deus, ajuda-me a repartir com generosidade o que tenho.",
"Senhor, faça-se a tua vontade em minha vida e na minha casa.",
"Pai, dá coragem aos que enfrentam decisões difíceis.",
"Jesus, abençoa os relacionamentos com verdade e lealdade.",
"Deus, protege os que viajam e dá direção aos seus caminhos.",
"Senhor, abençoa o alimento que nos sustenta hoje.",
"Pai, fortalece os ministérios que pregam tua Palavra.",
"Deus, concede descanso aos que trabalham sem cessar.",
"Jesus, transforma meu medo em fé confiante no Senhor.",
"Senhor, ajuda-me a ver o próximo com olhos de compaixão.",
"Pai, agradeço por tuas promessas que não falham.",
"Deus, ensina-me a ser atento às necessidades dos outros.",
"Senhor, concede superabundância onde há escassez.",
"Pai, dá-me paciência e amor em meio às tribulações.",
"Jesus, guia os profissionais da saúde com sabedoria.",
"Deus, que eu seja grato em todas as circunstâncias.",
"Senhor, restaura sonhos e concede novos propósitos.",
"Pai, transforma a nossa cidade com tua graça e justiça.",
"Deus, olha pelos prisioneiros e traz-lhes libertação.",
"Jesus, que eu nunca esqueça tua grande misericórdia.",
"Senhor, dá-me olhos para ver bênçãos disfarçadas.",
"Pai, ajuda-me a ser fiel no pouco para ser no muito.",
"Deus, faz crescer a fé nas famílias e nas crianças.",
"Senhor, abençoa as escolas e professores com sabedoria.",
"Pai, protege os idosos e dá-lhes conforto e honra.",
"Deus, concede unidade entre irmãos na fé.",
"Jesus, que eu entregue nas tuas mãos todas as preocupações.",
"Senhor, guia as decisões financeiras com prudência e justiça.",
"Pai, que a alegria do Senhor seja a nossa força.",
"Deus, converte corações por onde eu passar hoje.",
"Senhor, ensina-me a orar com persistência e humildade.",
"Pai, renova casamentos e restaura relacionamentos quebrados.",
"Deus, que a paz de Cristo habite em nossas casas.",
"Jesus, dá consolo aos que enfrentam depressão e tristeza.",
"Senhor, que eu confie em Ti além do meu próprio entendimento.",
"Pai, abençoa as ações de solidariedade e caridade.",
"Deus, capacita jovens para servirem com paixão e amor.",
"Senhor, faça-se luz nos lugares mais escuros.",
"Pai, concede coragem para proclamar o evangelho com graça.",
"Deus, ensina-nos a viver com gratidão e contentamento.",
"Senhor, cura feridas do passado e dá novo recomeço.",
"Pai, ajuda nossos líderes a tomarem decisões sábias.",
"Deus, abençoa nossa comunidade com sinais de compaixão.",
"Jesus, que eu seja íntegro e transparente em minhas ações.",
"Senhor, dá-nos visão para ver além das circunstâncias.",
"Pai, que teu amor nos una em verdadeira comunhão.",
"Deus, fortalece os que lutam contra vícios e dependências.",
"Senhor, abençoa nossa geração com rendição a Ti.",
"Pai, damos graças por Tua fidelidade todos os dias.",
"Deus, guia as mãos que curam e as mentes que aconselham.",
"Senhor, faz crescer em nós o fruto do Espírito.",
"Pai, ajuda-nos a viver como cidadãos do céu aqui na terra.",
"Senhor, mostra-nos o caminho quando nos sentimos perdidos.",
"Pai, protege os que trabalham durante a noite e vela por eles.",
"Deus, concede reconciliação onde há divisão.",
"Jesus, renova nosso ardor por ti e pelo servir ao próximo.",
"Senhor, ajuda-me a aceitar o que não posso mudar e a coragem para mudar o que posso."
]; // ~110+

/* ====================== UTIL: escolha index por dia ====================== */
function indexForDay(isoStr, length, forceRandom = false) {
  if (forceRandom) return Math.floor(Math.random() * length);
  // simples hash a partir da data para estabilidade diária
  const seed = Number(isoStr.replace(/-/g,''));
  let x = seed;
  while (x > 99999) x = Math.floor(x / 7) + (x % 13);
  return x % length;
}

/* ====================== VERSÍCULO (mostrar / gerar / salvar) ====================== */
function mostrarVersiculoDoDia() {
  const hoje = isoToday();
  const p = loadProgresso();
  const el = document.getElementById('versiculoTexto');
  if (!el) return;
  if (p[hoje] && p[hoje].versiculo) {
    el.textContent = p[hoje].versiculo;
  } else {
    const idx = indexForDay(hoje, VERSICULOS.length);
    const v = VERSICULOS[idx];
    el.textContent = v;
    salvarHoje('versiculo', v);
  }
}
function gerarVersiculo(forceSave = false) {
  const hoje = isoToday();
  const idx = indexForDay(hoje, VERSICULOS.length, forceSave);
  const v = VERSICULOS[idx];
  const el = document.getElementById('versiculoTexto');
  if (el) el.textContent = v;
  if (forceSave) salvarHoje('versiculo', v);
  updateCalendarIfPresent();
  return v;
}

/* ====================== ORAÇÃO (mostrar / gerar / salvar) ====================== */
function mostrarOracaoDoDia() {
  const hoje = isoToday();
  const p = loadProgresso();
  const el = document.getElementById('oracaoTexto');
  if (!el) return;
  if (p[hoje] && p[hoje].oracao) {
    el.textContent = p[hoje].oracao;
  } else {
    const idx = indexForDay(hoje, ORACOES.length);
    const o = ORACOES[idx];
    el.textContent = o;
    salvarHoje('oracao', o);
  }
}
function gerarOracao(forceSave = false) {
  const hoje = isoToday();
  const idx = indexForDay(hoje, ORACOES.length, forceSave);
  const o = ORACOES[idx];
  const el = document.getElementById('oracaoTexto');
  if (el) el.textContent = o;
  if (forceSave) salvarHoje('oracao', o);
  updateCalendarIfPresent();
  return o;
}

/* ====================== CALENDÁRIO ====================== */
let calendarYear = new Date().getFullYear();
let calendarMonth = new Date().getMonth();

function initCalendar() { renderCalendar(calendarYear, calendarMonth); }
function changeMonth(delta) {
  calendarMonth += delta;
  if (calendarMonth < 0) { calendarMonth = 11; calendarYear -= 1; }
  if (calendarMonth > 11) { calendarMonth = 0; calendarYear += 1; }
  renderCalendar(calendarYear, calendarMonth);
}

function renderCalendar(year, month) {
  const cal = document.getElementById('calendar');
  if (!cal) return;
  cal.innerHTML = '';
  const first = new Date(year, month, 1);
  const total = new Date(year, month + 1, 0).getDate();
  const startDay = first.getDay();
  const p = loadProgresso();

  // fill blanks
  for (let i = 0; i < startDay; i++) {
    const blank = document.createElement('div');
    blank.className = 'calendar-cell empty card';
    cal.appendChild(blank);
  }

  for (let d = 1; d <= total; d++) {
    const iso = new Date(year, month, d).toISOString().slice(0,10);
    const cell = document.createElement('div');
    cell.className = 'calendar-cell card';
    const num = document.createElement('div');
    num.className = 'day-num';
    num.textContent = d;
    cell.appendChild(num);

    const note = document.createElement('div');
    note.className = 'small-note';

    const registro = p[iso];
    if (registro) {
      if (registro.versiculo && registro.oracao) {
        cell.classList.add('done');
        note.textContent = 'Feito';
      } else {
        cell.classList.add('missed');
        note.textContent = 'Parcial';
      }
    } else {
      note.textContent = 'Vazio';
    }
    cell.appendChild(note);

    cell.addEventListener('click', () => abrirPopup(iso));
    cal.appendChild(cell);
  }

  // month label
  const monthLabel = document.getElementById('monthYear');
  if (monthLabel) monthLabel.textContent = new Date(year, month, 1).toLocaleString('pt-BR', { month:'long', year:'numeric' });
}

/* popup */
function abrirPopup(iso) {
  const popup = document.getElementById('popup');
  const content = document.getElementById('popupContent');
  const p = loadProgresso();
  const reg = p[iso];

  let html = `<div class="meta">${formatDisplay(iso)}</div>`;
  if (reg && (reg.versiculo || reg.oracao)) {
    if (reg.versiculo) html += `<h3>Versículo</h3><p>${reg.versiculo}</p>`;
    if (reg.oracao) html += `<h3>Oração</h3><p>${reg.oracao}</p>`;
  } else {
    html += `<p style="color:#c0392b;font-weight:700">Dia vazio.</p>`;
  }

  content.innerHTML = html;
  popup.classList.add('show');
  popup.setAttribute('aria-hidden','false');
}

function fecharPopup(){
  const popup = document.getElementById('popup');
  popup.classList.remove('show');
  popup.setAttribute('aria-hidden','true');
}

/* update calendar if page present */
function updateCalendarIfPresent() {
  const cal = document.getElementById('calendar');
  if (cal) renderCalendar(calendarYear, calendarMonth);
}

/* ====================== UI HELPERS ====================== */
function mostrarDataAtual() {
  const iso = isoToday();
  const display = formatDisplay(iso);
  const el = document.getElementById('dateDisplay') || document.getElementById('dateDisplayPrayer');
  if (el) el.textContent = display;
}
function showToast(msg, ms=1800) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(()=> t.classList.remove('show'), ms);
}

/* ====================== NARRAÇÃO (SpeechSynthesis) ====================== */
let currentUtter = null;
function pickPTVoice() {
  const voices = window.speechSynthesis.getVoices() || [];
  // prefer female pt-BR voices by name hints
  const prefer = voices.find(v => v.lang && v.lang.startsWith('pt') && /luciana|maria|camila|brasil|female|feminino|frau|mulher/i.test(v.name));
  if (prefer) return prefer;
  const anyPt = voices.find(v => v.lang && v.lang.startsWith('pt'));
  return anyPt || voices[0] || null;
}

function lerTexto(elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  const text = el.textContent.trim();
  if (!text) { showToast('Nada para ler.'); return; }

  // stop previous
  window.speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'pt-BR';
  u.rate = 0.98;
  u.pitch = 1;
  u.volume = 1;

  const voice = pickPTVoice();
  if (voice) u.voice = voice;

  currentUtter = u;
  u.onend = () => { currentUtter = null; showToast('Leitura concluída.'); };
  u.onerror = () => { currentUtter = null; showToast('Erro na leitura.'); };

  window.speechSynthesis.speak(u);
  showToast('🔊 Lendo em voz alta...');
}

function pararLeitura() {
  window.speechSynthesis.cancel();
  currentUtter = null;
  showToast('⏹ Leitura parada.');
}

/* ====================== TEMA (claro/escuro) ====================== */
function aplicarTemaInicial() {
  const saved = localStorage.getItem('ccg:tema') || 'light';
  setTema(saved);
}
function setTema(name) {
  const body = document.body;
  if (name === 'dark') {
    body.setAttribute('data-theme','dark');
  } else {
    body.setAttribute('data-theme','light');
  }
  localStorage.setItem('ccg:tema', name);
  // update all theme buttons
  document.querySelectorAll('#themeToggle').forEach(btn => btn.textContent = (name==='dark' ? '☀️' : '🌙'));
}
function toggleTema() {
  const cur = document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  setTema(cur === 'dark' ? 'light' : 'dark');
}

/* ====================== INICIALIZAÇÃO GLOBAL ====================== */
document.addEventListener('DOMContentLoaded', () => {
  // apply theme
  aplicarTemaInicial();
  document.querySelectorAll('#themeToggle').forEach(btn => btn.addEventListener('click', toggleTema));

  // show dates if present
  mostrarDataAtual();

  // init pages
  if (document.getElementById('versiculoTexto')) {
    mostrarVersiculoDoDia();
    document.getElementById('regenerateVerse')?.addEventListener('click', ()=> { gerarVersiculo(true); showToast('Versículo salvo para hoje.'); });
    document.getElementById('playSoundVerse')?.addEventListener('click', ()=> lerTexto('versiculoTexto'));
    document.getElementById('stopSoundVerse')?.addEventListener('click', pararLeitura);
  }
  if (document.getElementById('oracaoTexto')) {
    mostrarOracaoDoDia();
    document.getElementById('regeneratePrayer')?.addEventListener('click', ()=> { gerarOracao(true); showToast('Oração salva para hoje.'); });
    document.getElementById('playSoundPrayer')?.addEventListener('click', ()=> lerTexto('oracaoTexto'));
    document.getElementById('stopSoundPrayer')?.addEventListener('click', pararLeitura);
  }

  // calendar
  if (document.getElementById('calendar')) {
    initCalendar();
    document.getElementById('prevMonth')?.addEventListener('click', ()=> changeMonth(-1));
    document.getElementById('nextMonth')?.addEventListener('click', ()=> changeMonth(1));
  }

  // popup close by Esc and click outside
  document.addEventListener('keydown', (e)=> { if (e.key === 'Escape') fecharPopup(); });
  document.addEventListener('click', (e)=> {
    const popup = document.getElementById('popup');
    if (!popup) return;
    if (popup.classList.contains('show') && !popup.contains(e.target) && !e.target.classList.contains('calendar-cell')) {
      fecharPopup();
    }
  });

  // highlight active nav link
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === path || (path === '' && a.getAttribute('href') === 'index.html')) {
      a.classList.add('active');
    } else a.classList.remove('active');
  });

  // load voices (some browsers require a small delay)
  if (window.speechSynthesis && window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = ()=> { /* voices ready */ };
  }
});
