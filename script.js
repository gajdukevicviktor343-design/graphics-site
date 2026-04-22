function changeColor() {
  const rect = document.querySelector("#mySvg rect");

  const colors = ["red", "blue", "yellow", "green", "orange"];
  const random = colors[Math.floor(Math.random() * colors.length)];

  rect.setAttribute("fill", random);
}