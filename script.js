function toggleMenu() {
  alert("menu clicked");
  document.getElementById("sidebar").classList.toggle("active");
}

function addData() {
  const input = document.getElementById("input");
  const value = input.value.trim();

  if (value === "") return;

  let data = JSON.parse(localStorage.getItem("kryptData")) || [];
  data.push(value);
  localStorage.setItem("kryptData", JSON.stringify(data));

  input.value = "";
  loadData();
}

function loadData() {
  const list = document.getElementById("list");
  if (!list) return;

  list.innerHTML = "";

  let data = JSON.parse(localStorage.getItem("kryptData")) || [];

  data.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function showSection(section) {
  const sections = document.querySelectorAll(".section");
  sections.forEach(sec => sec.style.display = "none");

  const target = document.getElementById(section + "Section");
  if (target) target.style.display = "block";

  if (section === "ideas") {
    syncIdeas();
  }
}

function syncIdeas() {
  const ideasList = document.getElementById("ideasList");
  if (!ideasList) return;

  ideasList.innerHTML = "";

  let data = JSON.parse(localStorage.getItem("kryptData")) || [];

  data.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ideasList.appendChild(li);
  });
}

window.onload = function () {
  const intro = document.getElementById("intro");
  const bootScreen = document.getElementById("bootScreen");
  const mainApp = document.getElementById("mainApp");

  const lines = [
    ">> Initializing KRYPT...",
    ">> Loading secure modules...",
    ">> Connecting to vault...",
    ">> Access granted",
    ">> Welcome to KRYPT"
  ];

  let currentLine = 0;
  let currentChar = 0;

  function typeBoot() {
    if (currentLine < lines.length) {
      if (currentChar < lines[currentLine].length) {
        intro.innerHTML += lines[currentLine].charAt(currentChar);
        currentChar++;
        setTimeout(typeBoot, 35);
      } else {
        intro.innerHTML += "<br>";
        currentLine++;
        currentChar = 0;
        setTimeout(typeBoot, 250);
      }
    } else {
      intro.innerHTML += '<span class="cursor">|</span>';

      setTimeout(() => {
        bootScreen.style.display = "none";
        mainApp.style.display = "block";
        loadData();
      }, 800);
    }
  }

  if (mainApp) {
    mainApp.style.display = "none";
  }

  typeBoot();
};