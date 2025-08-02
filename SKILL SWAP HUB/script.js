const defaultProfiles = [
  { name: "Ananya", skill: "Guitar", offer: "Painting", contact:"ananya.guitarist@gmail.com", level:70 },
  { name: "Rahul", skill: "Python Programming", offer: "UI/UX", contact:"rahul.dev@outlook.com", level:85 },
  { name: "Sara", skill: "French", offer:"Cooking", contact:"sara.frenchie@yahoo.com", level:60 },
  { name: "Jay", skill: "3D Animation", offer:"Game Dev", contact:"jay.animate@gmail.com", level:78 },
  { name: "Neha", skill: "Web Dev", offer:"Digital Art", contact:"neha.webdev@domain.com", level:88 }
];

function getProfiles(){
  let p = JSON.parse(localStorage.getItem("profiles"));
  if (!p || !Array.isArray(p) || p.length === 0) {
    localStorage.setItem("profiles", JSON.stringify(defaultProfiles));
    return defaultProfiles;
  }
  return p;
}

function saveProfiles(p){
  localStorage.setItem("profiles", JSON.stringify(p));
}

function addProfile(){
  const name = document.getElementById("name").value;
  const skill = document.getElementById("skill").value;
  const offer = document.getElementById("offer").value;
  const contact = document.getElementById("contact").value;
  const level = parseInt(document.getElementById("level").value);

  if (!name || !skill || !offer || !contact || isNaN(level)) return;

  const p = getProfiles();
  p.push({ name, skill, offer, contact, level });
  saveProfiles(p);
  renderProfiles();
}

function renderProfiles(){
  const container = document.getElementById("profile-container");
  if (!container) return;
  container.innerHTML = "";

  const profiles = getProfiles();

  profiles.forEach(p => {
    const div = document.createElement("div");
    div.className = "profile-card";
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p><strong>Has:</strong> ${p.skill}</p>
      <p><strong>Wants:</strong> ${p.offer}</p>
      <p><strong>Contact:</strong> ${p.contact}</p>
      <div class="skill-bar"><div class="fill" style="width:${p.level}%"></div></div>
    `;
    container.appendChild(div);
  });
}

function toggleTheme(){
  document.body.classList.toggle("dark");
}

document.addEventListener("DOMContentLoaded", () => {
  renderProfiles();

  const toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.addEventListener("click", toggleTheme);
});
