# Contexto: Arcade del Agujero Negro
## 1. El proyecto
- Juego web «Adivina el Número», ahora ambientado como «Arcade del Agujero Negro».
- Se adivina un número del 1 al 100 con el botón o con Enter. Cada fallo dice si te pasaste o te quedaste corto y qué tan cerca estás; hay contador, historial y revancha.
- Hecho con HTML, CSS y JavaScript sin librerías: `index.html`, `styles.css`, `script.js` y `estilos.js` (colores; se carga antes de `script.js`).
## 2. Sobre mí
- Soy estudiante principiante de un curso de desarrollo web.
- Sé: `let` y `const`, `if / else`, funciones con parámetros y `return`, `getElementById`, `textContent`, `style` y `addEventListener`.
## 3. La temática
Una máquina arcade maldita guarda un número secreto en una ciudad cyberpunk de noche.
Un campeón anime en 8 bits te desafía a descifrarlo; él es quien le habla al jugador.
Si lo logras, evitas que un agujero negro se trague la ciudad y su música.
## 4. Voz
- Creído y burlón: reta al jugador cada vez que falla y odia perder.
- Evita: emojis, mensajes de más de 8 palabras (sin contar la pista) y no dejar claro si me pasé o me quedé corto.
- Las cuatro pistas deben dejar claro el orden, de muy cerca a muy lejos.
- Ejemplo: «Te pasaste, presumido. Lejos. Mi abuela juega mejor.»
- Ejemplo: «Te quedaste corto, novato. Cerca, pero todavía sigo ganando.»
- Ejemplo al ganar: «Imposible. Me venciste; la ciudad respira.»
## 5. Diseño
- Ambiente: cyberpunk, neón sobre fondo oscuro, desafiante; mueble arcade grande, con el mensaje del campeón como lo más destacado.
- Fuente: Press Start 2P (Google Fonts), también en botones e input.
- `#05010D`: fondo, mueble y texto de los botones. `#1a0b3d`: brillo superior del fondo. `#0d0620`: pantalla e input.
- `#3A86FF`: borde y brillo del mueble, input, contador, historial, botón de revancha, sombra del título y «muy bajo».
- `#FF006E`: título, botón de adivinar, borde de la pantalla, foco del input, resplandor y mensajes de inicio.
- `#ff5c9f`: «muy alto». `#ffb000`: aviso de número inválido. `#00ff88`: victoria (mensaje, borde y brillo).
- `#9cc2ff`: texto secundario. `#fff` y `#eee`: texto claro. `#ff3d8e`: botón al pasar el cursor. `#8a003c` y `#1d4a99`: relieve de los botones.
## 6. Decisiones
- Pedí cyberpunk, fondo oscuro, que se sienta desafiante y que una música, anime y espacio.
- Elegí «Arcade del Agujero Negro»; descarté Radio Neón 2099, Duelo de Mechas: Órbita Cero, La Idol Holográfica y Cazarrecompensas Estelar. No di el motivo.
- Elegí la voz «El campeón creído»; descarté «La máquina maldita» y «El rival que te entrena». No di el motivo.
- Dejé al asistente elegir la distribución y qué elemento se ve mucho más grande, según la temática.
- El cambio visual debía notarse a primera vista, verse bien en celular y no cortar elementos que agregue después.
## 7. Reglas de trabajo para tus respuestas
1. Trabaja solo sobre mi código. No cambies los nombres de mis variables, funciones ni id.
2. No reescribas archivos completos salvo que lo pida; dame solo el código nuevo o el que cambia.
3. Para cada bloque di el archivo y el lugar exacto (después de qué línea o qué reemplaza). Si va dentro de una función existente, dame la función completa.
4. Usa JavaScript sencillo. Si usas algo que no está en mi lista, explícalo en una o dos líneas.
5. No uses librerías ni archivos nuevos salvo que lo pida.
6. Al final, dime cómo probarlo en pasos cortos.
7. Responde en español.