const slides = document.querySelectorAll(".slide-container");

let currentSlide = 0;

// Esconde todos os slides, deixando só o primeiro visível
slides.forEach((slide, index) => {
  if (index !== 0) {
    slide.style.display = "none";
  }
});

// Tempo individual de cada slide (milissegundos)
const tempos = [
  5000, // Slide 1 - Logo
  7000, // Slide 2 - Chamada comercial + maquininha
  10000, // Slide 3 - Tabela pequena
  8000, // Slide 4 - Tabela + imagens
  4000, // Slide 5 - 100k
  5000, // Slide 6 - Receba 10k
  5000, // Slide 7 - Benefícios
  8000, // Slide 8 - WhatsApp final
];

// Função para trocar slides
function trocarSlide() {
  // Esconde slide atual
  slides[currentSlide].style.display = "none";

  // Avança
  currentSlide++;

  // Reinicia quando chegar ao final
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  // Mostra próximo slide
  slides[currentSlide].style.display = "flex";

  // Agenda próxima troca
  setTimeout(trocarSlide, tempos[currentSlide]);
}

// Inicia apresentação
setTimeout(trocarSlide, tempos[0]);
