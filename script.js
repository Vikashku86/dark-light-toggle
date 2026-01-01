const toggle = document.getElementById("toggle");
const body = document.body;

body.classList.add("light");

toggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");
});
