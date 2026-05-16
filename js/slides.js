const slides = document.querySelectorAll(".slide");

let current = 0;

setInterval(() => {
  current++;

  if (current >= slides.length) {
    current = 0;
  }

  slides[current].scrollIntoView({
    behavior: "smooth",
  });
}, 4000);
