const projects = [
  {
    title: "Campus Connect", domain: "Web", icon: "🌐",
    desc: "A modern campus communication platform that connects students, clubs and events in one place.",
    tech: ["HTML", "CSS", "JavaScript"], student: "Arun Kumar",
    gradient: "linear-gradient(135deg,#4338ca,#06b6d4)"
  },
  {
    title: "Smart Vision AI", domain: "AI/ML", icon: "🤖",
    desc: "An intelligent computer-vision application designed to identify objects and provide useful insights.",
    tech: ["Python", "OpenCV", "ML"], student: "Priya S",
    gradient: "linear-gradient(135deg,#7c3aed,#ec4899)"
  },
  {
    title: "FitTrack Mobile", domain: "Mobile", icon: "📱",
    desc: "A simple fitness companion for tracking daily workouts, goals and personal progress.",
    tech: ["Flutter", "Dart", "Firebase"], student: "Karthik R",
    gradient: "linear-gradient(135deg,#0891b2,#22c55e)"
  },
  {
    title: "EcoSense IoT", domain: "IoT", icon: "⚡",
    desc: "A smart environment monitor that tracks temperature, humidity and air-quality readings.",
    tech: ["Arduino", "IoT", "Sensors"], student: "Divya M",
    gradient: "linear-gradient(135deg,#0f766e,#14b8a6)"
  },
  {
    title: "Pixel Quest", domain: "Game", icon: "🎮",
    desc: "A colorful 2D adventure game where players solve puzzles and explore an imaginative world.",
    tech: ["Unity", "C#", "2D Art"], student: "Vignesh P",
    gradient: "linear-gradient(135deg,#db2777,#f97316)"
  },
  {
    title: "Heritage AR", domain: "Design", icon: "🏛️",
    desc: "An immersive AR experience that brings historical monuments and stories closer to young learners.",
    tech: ["Figma", "AR", "UI/UX"], student: "Meena V",
    gradient: "linear-gradient(135deg,#92400e,#eab308)"
  },
  {
    title: "StudyMate", domain: "Web", icon: "📚",
    desc: "A student productivity dashboard for organizing subjects, tasks, notes and study goals.",
    tech: ["React", "CSS", "Node.js"], student: "Rahul K",
    gradient: "linear-gradient(135deg,#2563eb,#7c3aed)"
  },
  {
    title: "Crop Doctor", domain: "AI/ML", icon: "🌱",
    desc: "A machine-learning concept that helps identify common crop diseases from leaf images.",
    tech: ["Python", "TensorFlow", "AI"], student: "Naveen S",
    gradient: "linear-gradient(135deg,#15803d,#84cc16)"
  },
  {
    title: "Smart Parking", domain: "IoT", icon: "🚗",
    desc: "A connected parking prototype that detects available slots and displays real-time status.",
    tech: ["Arduino", "Sensors", "Web"], student: "Sanjay M",
    gradient: "linear-gradient(135deg,#1d4ed8,#06b6d4)"
  }
];

let activeFilter = "All";

function renderProjects() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const grid = document.getElementById("projectGrid");
  const empty = document.getElementById("emptyState");

  const filtered = projects.filter(p =>
    (activeFilter === "All" || p.domain === activeFilter) &&
    (p.title.toLowerCase().includes(query) ||
     p.domain.toLowerCase().includes(query) ||
     p.tech.join(" ").toLowerCase().includes(query))
  );

  grid.innerHTML = filtered.map((p, i) => `
    <article class="project-card" onclick="openModal(${projects.indexOf(p)})">
      <div class="project-visual" style="--gradient:${p.gradient}">
        <span class="project-domain">${p.domain}</span>
        <span>${p.icon}</span>
      </div>
      <div class="project-info">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tech-list">${p.tech.map(t => `<span class="tech">${t}</span>`).join("")}</div>
        <div class="student"><span>Created by <b>${p.student}</b></span><span>↗</span></div>
      </div>
    </article>
  `).join("");

  empty.classList.toggle("hidden", filtered.length !== 0);
  document.getElementById("projectCount").textContent = filtered.length;
}

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

function openModal(index) {
  const p = projects[index];
  document.getElementById("modalIcon").textContent = p.icon;
  document.getElementById("modalIcon").style.background = p.gradient;
  document.getElementById("modalDomain").textContent = p.domain.toUpperCase();
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDescription").textContent = p.desc;
  document.getElementById("modalTech").innerHTML = p.tech.map(t => `<span class="tech">${t}</span>`).join("");
  document.getElementById("modalStudent").textContent = `Created by ${p.student}`;
  document.getElementById("modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(event) {
  if (!event || event.target.id === "modal") {
    document.getElementById("modal").classList.remove("open");
    document.body.style.overflow = "";
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

renderProjects();
