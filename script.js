// === ADIVINA EL NÚMERO - Versión DOM ===

// --- Seleccionar elementos del HTML ---
const inputIntento = document.getElementById('inputIntento');
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const historial = document.getElementById('historial');
const btnReiniciar = document.getElementById('btnReiniciar');
const tarjeta = document.getElementById('game-card');

const bienvenida = document.getElementById('bienvenida');
const drawerBienvenida = document.getElementById('drawerBienvenida');
const inputNombre = document.getElementById('inputNombre');
const btnEntrar = document.getElementById('btnEntrar');
const avisoNombre = document.getElementById('avisoNombre');
const jugador = document.getElementById('jugador');

const ranking = document.getElementById('ranking');
const drawerRanking = document.getElementById('drawerRanking');
const tablaRanking = document.getElementById('tablaRanking');
const cuerpoRanking = document.getElementById('cuerpoRanking');
const rankingVacio = document.getElementById('rankingVacio');
const btnRanking = document.getElementById('btnRanking');
const btnCerrarRanking = document.getElementById('btnCerrarRanking');
const btnCambiar = document.getElementById('btnCambiar');
const agujero = document.getElementById('agujero');

// --- Variables del juego ---
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let historialIntentos = [];

let nombreJugador = '';
const MAX_INTENTOS = 6;

console.log('(DEBUG) Número secreto:', numeroSecreto);

// --- Mostrar un mensaje en la página ---
function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

// --- Pista de cercanía ---
function obtenerPista(intento, secreto) {
  let diferencia = Math.abs(intento - secreto);

  if (diferencia <= 5) {
    return 'Demasiado cerca. Me estás poniendo nervioso.';
  } else if (diferencia <= 15) {
    return 'Cerca, pero todavía sigo ganando.';
  } else if (diferencia <= 30) {
    return 'Lejos. Mi abuela juega mejor.';
  } else {
    return 'Lejísimos. Ni siquiera estás compitiendo.';
  }
}

// --- Función principal ---
function verificarIntento() {
  let valor = Number(inputIntento.value);

  // Validar entrada (un número inválido no gasta intento)
  if (isNaN(valor) || valor < 1 || valor > 100) {
    mostrarMensaje('¿No sabes contar? Del 1 al 100.', COLOR_AVISO);
    return;
  }

  // Incrementar contador
  intentos++;
  contador.textContent = 'Intentos: ' + intentos + ' de ' + MAX_INTENTOS;

  // Agregar al historial
  historialIntentos.push(valor);
  historial.textContent = 'Historial: ' + historialIntentos.join(', ');

  // Si falla, el agujero se come un planeta
  if (valor !== numeroSecreto) {
    devorarPlaneta(intentos);
  }

  // Comparar con el número secreto
  if (valor === numeroSecreto) {
    mostrarMensaje('Imposible. Me venciste; la ciudad respira.', COLOR_VICTORIA);
    btnAdivinar.disabled = true;
    btnReiniciar.style.display = 'inline-block';
    // Celebración visual: la tarjeta brilla verde
    tarjeta.style.borderColor = BORDE_VICTORIA;
    tarjeta.style.boxShadow = SOMBRA_VICTORIA;
    restaurarPlanetas();
    // Guardar en el ranking
    guardarPuntaje();
  } else if (intentos === MAX_INTENTOS) {
    mostrarMensaje('Perdiste. El agujero negro cena hoy.', COLOR_AVISO);
    btnAdivinar.disabled = true;
    btnReiniciar.style.display = 'inline-block';
  } else if (valor > numeroSecreto) {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje('Te pasaste, presumido. ' + pista, COLOR_MUY_ALTO);
  } else {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje('Te quedaste corto, novato. ' + pista, COLOR_MUY_BAJO);
  }

  // Limpiar input y enfocar
  inputIntento.value = '';
  inputIntento.focus();


  // --- Ranking ---
function leerPuntajes() {
  const guardados = localStorage.getItem('puntajesAgujeroNegro');
  if (guardados === null) {
    return [];
  }
  return JSON.parse(guardados);
}

function guardarPuntaje() {
  const puntajes = leerPuntajes();
  puntajes.push({ nombre: nombreJugador, intentos: intentos });
  puntajes.sort(function(a, b) {
    return a.intentos - b.intentos;
  });
  const mejores = puntajes.slice(0, 5);
  localStorage.setItem('puntajesAgujeroNegro', JSON.stringify(mejores));
}

function mostrarRanking() {
  const puntajes = leerPuntajes();
  cuerpoRanking.textContent = '';

  for (let i = 0; i < puntajes.length; i++) {
    const fila = document.createElement('tr');
    const celdaRango = document.createElement('td');
    const celdaNombre = document.createElement('td');
    const celdaIntentos = document.createElement('td');

    celdaRango.textContent = i + 1;
    celdaNombre.textContent = puntajes[i].nombre;
    celdaIntentos.textContent = puntajes[i].intentos;

    fila.appendChild(celdaRango);
    fila.appendChild(celdaNombre);
    fila.appendChild(celdaIntentos);

    if (i === 0) {
      fila.className = 'primero';
      fila.style.color = COLOR_VICTORIA;
      fila.style.outline = '2px solid ' + BORDE_VICTORIA;
    }

    cuerpoRanking.appendChild(fila);
  }

  if (puntajes.length === 0) {
    rankingVacio.style.display = 'block';
    tablaRanking.style.display = 'none';
  } else {
    rankingVacio.style.display = 'none';
    tablaRanking.style.display = 'table';
  }

  ranking.style.visibility = 'visible';
  ranking.style.backgroundColor = 'rgba(5, 1, 13, 0.85)';
  drawerRanking.style.transform = 'translateX(0)';
}

function cerrarRanking() {
  ranking.style.visibility = 'hidden';
  ranking.style.backgroundColor = 'transparent';
  drawerRanking.style.transform = 'translateX(100%)';
}

// --- Cambiar jugador ---
function cambiarJugador() {
  reiniciarJuego();
  mostrarMensaje('Atrévete. Dudo que lo adivines.', COLOR_INICIO);

  nombreJugador = '';
  jugador.textContent = '';
  inputNombre.value = '';
  avisoNombre.textContent = '';
  inputIntento.disabled = true;
  btnAdivinar.disabled = true;

  // Volver a mostrar la bienvenida
  bienvenida.style.visibility = 'visible';
  bienvenida.style.backgroundColor = 'rgba(5, 1, 13, 0.85)';
  drawerBienvenida.style.transform = 'translateX(0)';
  setTimeout(function() {
    inputNombre.focus();
  }, 100);
}

btnRanking.addEventListener('click', mostrarRanking);
btnCerrarRanking.addEventListener('click', cerrarRanking);
btnCambiar.addEventListener('click', cambiarJugador);

}

// --- Reiniciar juego ---
function reiniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  historialIntentos = [];

  contador.textContent = 'Intentos: 0 de ' + MAX_INTENTOS;
  historial.textContent = 'Historial: ';
  mostrarMensaje('¿Revancha? Elige un número, si puedes.', COLOR_INICIO);
  restaurarPlanetas();

  btnAdivinar.disabled = false;
  btnReiniciar.style.display = 'none';
  inputIntento.value = '';
  inputIntento.focus();

  // Resetear celebración visual
  tarjeta.style.borderColor = BORDE_NORMAL;
  tarjeta.style.boxShadow = SOMBRA_NORMAL;

  console.log('(DEBUG) Nuevo número secreto:', numeroSecreto);
}

// --- Conectar eventos ---
btnAdivinar.addEventListener('click', verificarIntento);
btnReiniciar.addEventListener('click', reiniciarJuego);

// --- Enter también funciona (menos cuando ya ganaste) ---
inputIntento.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter' && !btnAdivinar.disabled) {
    verificarIntento();
  }
});

// --- Mensaje inicial ---
mostrarMensaje('Atrévete. Dudo que lo adivines.', COLOR_INICIO);

// --- Bienvenida ---
function entrarAlJuego() {
  nombreJugador = inputNombre.value.trim();

  if (nombreJugador === '') {
    avisoNombre.textContent = 'Sin nombre no entras, cobarde.';
    avisoNombre.style.color = COLOR_AVISO;
    inputNombre.focus();
    return;
  }

  jugador.textContent = 'Jugador: ' + nombreJugador;

  // Deslizar el drawer y quitar el fondo
  drawerBienvenida.style.transform = 'translateX(100%)';
  bienvenida.style.backgroundColor = 'transparent';
  bienvenida.style.visibility = 'hidden';

  // Desbloquear el juego
  inputIntento.disabled = false;
  btnAdivinar.disabled = false;
  inputIntento.focus();
}

btnEntrar.addEventListener('click', entrarAlJuego);
inputNombre.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter') {
    entrarAlJuego();
  }
});

// Bloquear el juego hasta que entre
inputIntento.disabled = true;
btnAdivinar.disabled = true;
inputNombre.focus();

// --- Planetas ---
function devorarPlaneta(numero) {
  const planeta = document.getElementById('planeta' + numero);
  const distancia = agujero.offsetLeft - planeta.offsetLeft;
  planeta.style.transform = 'translateX(' + distancia + 'px) rotate(720deg) scale(0)';
  planeta.style.opacity = '0';
}

function restaurarPlanetas() {
  for (let i = 1; i <= MAX_INTENTOS; i++) {
    const planeta = document.getElementById('planeta' + i);
    planeta.style.transform = '';
    planeta.style.opacity = '1';
  }
}