const btn = document.getElementById("theme");

btn.onclick = function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btn.innerHTML = "☀️ Clair";
  } else {
    btn.innerHTML = "🌙 Sombre";
  }
};
