// === ADIVINA EL NÚMERO ===
console.log('=== Adivina el Número ===');

const numeroSecreto = Math.floor(Math.random() * 100) + 1;
console.log('(DEBUG) Número secreto:', numeroSecreto);

// --- Primer intento ---
let intento = prompt('Adivina el número (1-100):');
intento = Number(intento);
console.log('Intento 1:', intento);

if (isNaN(intento)) {
  alert('⚠️ Eso no es un número. Por favor ingresa un número del 1 al 100.');
  console.log('Error: La entrada no es un número válido (isNaN)');
} else if (intento < 1 || intento > 100) {
  alert('⚠️ El número debe estar entre 1 y 100.');
  console.log('Error: Número fuera de rango (1-100)');
} else if (intento === numeroSecreto) {
  alert('🎉 ¡Correcto! El número era ' + numeroSecreto);
  console.log('Resultado: ¡Correcto en el primer intento!');
} else {
  // Da la pista del primer intento
  if (intento > numeroSecreto) {
    alert('📈 Muy alto. Intenta un número más bajo.');
    console.log('Resultado intento 1: Muy alto');
  } else {
    alert('📉 Muy bajo. Intenta un número más alto.');
    console.log('Resultado intento 1: Muy bajo');
  }

  // Operador ternario (cercanía del primer intento)
  let diferencia = Math.abs(intento - numeroSecreto);
  let cercania = diferencia <= 10 ? '🔥 ¡Estás cerca!' : '❄️ Estás lejos';
  console.log(cercania);

  // --- Segundo intento (solo se ejecuta si falló el primero y el dato era válido) ---
  let intento2 = prompt('Intenta de nuevo (1-100):');
  intento2 = Number(intento2);
  console.log('Intento 2:', intento2);

  if (isNaN(intento2)) {
    alert('⚠️ Eso no es un número válido.');
    console.log('Error intento 2: No es un número');
  } else if (intento2 < 1 || intento2 > 100) {
    alert('⚠️ El número debe estar entre 1 y 100.');
    console.log('Error intento 2: Fuera de rango');
  } else if (intento2 === numeroSecreto) {
    alert('🎉 ¡Correcto en el segundo intento! El número era ' + numeroSecreto);
    console.log('Resultado intento 2: ¡Correcto!');
  } else if (intento2 > numeroSecreto) {
    alert('📈 Muy alto. El número era ' + numeroSecreto);
    console.log('Resultado intento 2: Muy alto');
  } else {
    alert('📉 Muy bajo. El número era ' + numeroSecreto);
    console.log('Resultado intento 2: Muy bajo');
  }
}
