import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="container">
    <header>
      <h1>Mi Página Simple</h1>
      <p class="subtitle">Una página web limpia y sencilla</p>
    </header>
    
    <main>
      <div class="card">
        <h2>¡Bienvenido!</h2>
        <p>Esta es una página web muy sencilla creada con HTML, CSS y un poquito de JavaScript.</p>
        <button id="myButton" class="btn">Hacer clic aquí</button>
        <div id="message" class="message hidden">¡Gracias por hacer clic! ✨</div>
      </div>
    </main>
    
    <footer>
      <p>Hecho con ❤️ y código simple</p>
    </footer>
  </div>
`

// Muy poco JavaScript - solo para el botón
const button = document.querySelector('#myButton')
const message = document.querySelector('#message')

button.addEventListener('click', () => {
  message.classList.toggle('hidden')
  button.textContent = button.textContent === 'Hacer clic aquí' ? 
    '¡Hecho!' : 'Hacer clic aquí'
})