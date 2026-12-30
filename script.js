const button = document.getElementById("theme");

button.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  button.textContent = dark ? "Light mode" : "Dark mode";
});

document.getElementById("year").textContent = new Date().getFullYear();
