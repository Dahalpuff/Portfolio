/* ── Typewriter ── */

// Escribe un texto carácter por carácter dentro de un elemento
function typeText(element, text, speed = 55) {
  return new Promise(resolve => {
    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text[i];
      i++;
      if (i === text.length) {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

// Espera un tiempo antes de continuar la secuencia
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Hace visible un elemento que estaba oculto
function show(element) {
  element.style.display = "";
}

// Ejecuta la secuencia completa del hero en orden
async function runTypewriterSequence() {
  const elements = document.querySelectorAll(".typewriter, .typewriter-block");

  for (const el of elements) {
    show(el);
    await typeText(el, el.dataset.text);
    await wait(180);
  }

  // Muestra el prompt final con el cursor parpadeante
  show(document.getElementById("final-prompt"));
}

// Oculta todos los elementos de la secuencia antes de arrancar
function initTypewriter() {
  document.querySelectorAll(".typewriter, .typewriter-block").forEach(el => {
    el.textContent = "";
  });
  runTypewriterSequence();
}

/* ── Interactive terminal ── */

// Respuestas disponibles por comando
const commands = {
  help() {
    return `Available commands:
  <span class="highlight">about</span>      — who I am
  <span class="highlight">skills</span>     — technologies I work with
  <span class="highlight">projects</span>   — my current projects
  <span class="highlight">contact</span>    — how to reach me
  <span class="highlight">clear</span>      — clear the terminal`;
  },

  about() {
    return `Computer Engineering student based in Mexico.
Focused on backend development, Linux, databases and DevOps.
Currently learning Python · FastAPI · PostgreSQL · Docker.`;
  },

  skills() {
    return `Languages : <span class="highlight">Python</span>, JavaScript, SQL, Java, HTML, CSS,
Databases : <span class="highlight">SQLite</span>,
Tools     : <span class="highlight">Linux</span>, Git`;
  },

  projects() {
    return `→ <span class="highlight">Project 01</span> — short description
→ <span class="highlight">Project 02</span> — short description
→ <span class="highlight">Project 03</span> — short description`;
  },

  contact() {
    return `Email    : <span class="highlight">dahalpuff7@gmail.com</span>
GitHub   : <span class="highlight">github.com/Dahalpuff</span>
LinkedIn : <span class="highlight">linkedin.com/in/diego-antonio-alonso-limon-771665413</span>`;
  },

  clear() {
    return null; // caso especial, manejado abajo
  },
};

function handleCommand(raw) {
  const input = raw.trim().toLowerCase();
  const output = document.getElementById("terminal-output");

  // Muestra el comando que el usuario escribió
  const echo = document.createElement("p");
  echo.classList.add("cmd-echo");
  echo.innerHTML = `<span class="prompt">$</span> ${raw}`;
  output.appendChild(echo);

  if (input === "") return;

  if (input === "clear") {
    output.innerHTML = "";
    return;
  }

  const response = document.createElement("p");
  response.classList.add("output");

  if (commands[input]) {
    response.innerHTML = commands[input]();
  } else {
    response.innerHTML = `<span class="error">command not found: ${raw}</span> — type <span class="highlight">help</span>`;
  }

  output.appendChild(response);

  // Scroll automático al fondo del terminal tras cada comando
  output.scrollTop = output.scrollHeight;
}

function initTerminal() {
  const input = document.getElementById("terminal-input");
  const container = document.querySelector(".interactive-terminal");

  // Hace foco al input si el usuario hace clic en cualquier parte del terminal
  container.addEventListener("click", () => input.focus());

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      handleCommand(input.value);
      input.value = "";
    }
  });
}

/* ── Init ── */

document.addEventListener("DOMContentLoaded", () => {
  initTypewriter();
  initTerminal();
});