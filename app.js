// ===== Estado (se guarda en el navegador con localStorage) =====
const CLAVE = 'escuela-virtual-v1';
const XP_POR_NIVEL = 100;
const DURACION = 25 * 60;

const inicial = { xp: 0, materias: [], tareas: [], racha: 0, ultimoDia: null };
let estado = cargar();

function cargar() {
  try { return { ...inicial, ...JSON.parse(localStorage.getItem(CLAVE)) }; }
  catch { return { ...inicial }; }
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch {}
}
const $ = (id) => document.getElementById(id);
const hoy = () => new Date().toISOString().slice(0, 10);

// ===== Gamificación =====
function sumarXP(n) {
  estado.xp += n;
  actualizarRacha();
  guardar(); pintar();
}
function actualizarRacha() {
  const h = hoy();
  if (estado.ultimoDia === h) return;
  const ayer = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  estado.racha = estado.ultimoDia === ayer ? estado.racha + 1 : 1;
  estado.ultimoDia = h;
}

// ===== Pintar interfaz =====
function pintar() {
  const nivel = Math.floor(estado.xp / XP_POR_NIVEL) + 1;
  const enNivel = estado.xp % XP_POR_NIVEL;
  $('nivel').textContent = 'Nivel ' + nivel;
  $('racha').textContent = '🔥 ' + estado.racha;
  $('xpTexto').textContent = estado.xp + ' XP';
  $('xpSig').textContent = (XP_POR_NIVEL - enNivel) + ' XP para el nivel ' + (nivel + 1);
  $('xpBarra').style.width = enNivel + '%';

  $('materiaSel').innerHTML = estado.materias.length
    ? estado.materias.map((m) => `<option>${esc(m)}</option>`).join('')
    : '<option>General</option>';

  $('listaMaterias').innerHTML = estado.materias
    .map((m, i) => `<li><span>${esc(m)}</span><button class="x" data-m="${i}">✕</button></li>`).join('');

  $('listaTareas').innerHTML = estado.tareas
    .map((t, i) => `<li class="${t.hecha ? 'hecho' : ''}">
      <input type="checkbox" style="flex:none;width:auto" data-t="${i}" ${t.hecha ? 'checked' : ''}>
      <span>${esc(t.texto)}</span><button class="x" data-d="${i}">✕</button></li>`).join('');
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ===== Materias =====
$('formMateria').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('nuevaMateria').value.trim();
  if (v) { estado.materias.push(v); $('nuevaMateria').value = ''; guardar(); pintar(); }
});
$('listaMaterias').addEventListener('click', (e) => {
  const i = e.target.dataset.m;
  if (i !== undefined) { estado.materias.splice(i, 1); guardar(); pintar(); }
});

// ===== Tareas =====
$('formTarea').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('nuevaTarea').value.trim();
  if (v) { estado.tareas.push({ texto: v, hecha: false }); $('nuevaTarea').value = ''; guardar(); pintar(); }
});
$('listaTareas').addEventListener('click', (e) => {
  const { t, d } = e.target.dataset;
  if (d !== undefined) { estado.tareas.splice(d, 1); guardar(); pintar(); }
  else if (t !== undefined) {
    const tarea = estado.tareas[t];
    tarea.hecha = e.target.checked;
    if (tarea.hecha) sumarXP(10); else { guardar(); pintar(); }
  }
});

// ===== Temporizador de estudio =====
let restante = DURACION, intervalo = null;
function pintarReloj() {
  const m = String(Math.floor(restante / 60)).padStart(2, '0');
  const s = String(restante % 60).padStart(2, '0');
  $('reloj').textContent = `${m}:${s}`;
  document.title = intervalo ? `${m}:${s} · Escuela Virtual` : 'Escuela Virtual';
}
$('btnIniciar').addEventListener('click', () => {
  if (intervalo) { clearInterval(intervalo); intervalo = null; $('btnIniciar').textContent = 'Continuar'; return; }
  $('btnIniciar').textContent = 'Pausar';
  intervalo = setInterval(() => {
    restante--; pintarReloj();
    if (restante <= 0) {
      clearInterval(intervalo); intervalo = null; restante = DURACION;
      $('btnIniciar').textContent = 'Iniciar'; pintarReloj();
      sumarXP(50); alert('¡Sesión completada! +50 XP 🎉');
    }
  }, 1000);
});
$('btnReset').addEventListener('click', () => {
  clearInterval(intervalo); intervalo = null; restante = DURACION;
  $('btnIniciar').textContent = 'Iniciar'; pintarReloj();
});

pintar(); pintarReloj();
  
