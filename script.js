const text = ["Frontend Developer", "Web Developer", "Software Developer", "Full Stack Developer"];
let index = 0;
let char = 0;
const typing = document.getElementById("typing");

function typeEffect() {
  if (char < text[index].length) {
    typing.textContent += text[index].charAt(char);
    char++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(() => {
      typing.textContent = "";
      char = 0;
      index = (index + 1) % text.length;
      typeEffect();
    }, 1500);
  }
}
typeEffect();
