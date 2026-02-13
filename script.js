const boton = document.getElementById('loveButton')
const inicio = document.getElementById('inicio')
const sorpresa = document.getElementById('sorpresa')
const contador = document.getElementById('contador')
const backButton = document.getElementById('backButton')
const poema = document.getElementById('poema')

// 🔥 CAMBIA ESTA FECHA
const fechaInicio = new Date(2023, 5, 10, 0, 0)

let intervalo
let estado = 1
// 1 = mostrar contador
// 2 = volver al inicio

// PRIMER BOTÓN (pantalla inicial)
boton.addEventListener('click', () => {
  inicio.classList.add('hidden')
  sorpresa.classList.remove('hidden')

  // Mostrar poema automáticamente
  poema.classList.remove('hidden')
  setTimeout(() => {
    poema.classList.add('mostrar')
  }, 100)

  backButton.textContent = 'Quiero que sepas un dato 💞'
})

// BOTÓN DENTRO DE LA SORPRESA
backButton.addEventListener('click', () => {
  if (estado === 1) {
    // Oculta poema y muestra contador
    poema.classList.add('hidden')
    contador.classList.remove('hidden')

    // Forzar reflow para reiniciar animación
    void contador.offsetWidth

    contador.classList.add('mostrar')

    iniciarContador()

    backButton.textContent = 'Volver al inicio 💖'
    estado = 2
  } else {
    // Volver al inicio
    sorpresa.classList.add('hidden')
    inicio.classList.remove('hidden')

    contador.classList.add('hidden')
    poema.classList.add('hidden')
    contador.classList.remove('mostrar')

    clearInterval(intervalo)

    backButton.textContent = 'Siguiente 💌'
    estado = 1
  }
})

function iniciarContador() {
  actualizarContador()
  contador.classList.add('mostrar')
  intervalo = setInterval(actualizarContador, 1000)
}

function actualizarContador() {
  const ahora = new Date()
  const diferencia = ahora - fechaInicio

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24))
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24)
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60)
  const segundos = Math.floor((diferencia / 1000) % 60)

  contador.innerHTML = `
        💞 Han pasado 💞 <br><br>
        <strong>${dias}</strong> días <br>
        <strong>${horas}</strong> horas <br>
        <strong>${minutos}</strong> minutos <br>
        <strong>${segundos}</strong> segundos <br><br>
        desde que me enamore de ud, de esos ojos hermosos 👀,
        esa boquita que me vuelve loco 👄
        y que supe que tendriamos una hermosa historia ❤️
        ❤️La Amo mi princesa❤️
    `
}
