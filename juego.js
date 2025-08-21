
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let maxIntentos = 8;

function jugar() {
    const input = document.getElementById("numero");
    const mensaje = document.getElementById("mensaje");
    let estimado = parseInt(input.value);

    if (!estimado || estimado < 1 || estimado > 100) {
        mensaje.textContent = "⚠️ Ingresa un número entre 1 y 100";
        return;
    }

    intentos++;

    if (estimado === numeroSecreto) {
        mensaje.textContent = `🎉 ¡Felicidades! Adivinaste en ${intentos} intentos`;
    } else if (intentos >= maxIntentos) {
        mensaje.textContent = `❌ Se acabaron los intentos. El número era ${numeroSecreto}`;
    } else if (estimado < numeroSecreto) {
        mensaje.textContent = "🔼 Mi número es más alto";
    } else {
        mensaje.textContent = "🔽 Mi número es más bajo";
    }

    input.value = "";
}
