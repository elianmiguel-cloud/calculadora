const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
const themeToggle = document.getElementById('theme-toggle');
const calculator = document.getElementById('calculator');
const body = document.body;

// Lógica de los botones de la calculadora
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const id = button.id;
    const value = button.textContent;

    if (id === 'clear') {
      display.textContent = '';
    } else if (id === 'back') {
      display.textContent = display.textContent.slice(0, -1);
    } else if (id === 'equal') {
      try {
        display.textContent = eval(display.textContent) || '';
      } catch {
        display.textContent = 'Error';
      }
    } else if (id !== 'theme-toggle') {
      display.textContent += value;
    }
  });
});

// Botón de cambiar tema (derecha)
themeToggle.addEventListener('click', () => {
  calculator.classList.toggle('light');
  body.classList.toggle('dark');
});
