const STORAGE_KEY = "university_tier_ranker_v1";

const UNIVERSITY_DATABASE = [
  // Starter set (shown by default)
  { id: "um", name: "UM", domain: "um.edu.my", starter: true },
  { id: "ukm", name: "UKM", domain: "ukm.my", starter: true },
  { id: "upm", name: "UPM", domain: "upm.edu.my", starter: true },
  { id: "utm", name: "UTM", domain: "utm.my", starter: true },
  { id: "usm", name: "USM", domain: "usm.my", starter: true },
  { id: "ucsi", name: "UCSI University", domain: "ucsiuniversity.edu.my", starter: true },
  { id: "sunway", name: "Sunway University", domain: "sunwayuniversity.edu.my", starter: true },
  { id: "taylors", name: "Taylor's University", domain: "taylors.edu.my", starter: true },
  { id: "monash", name: "Monash Malaysia", domain: "monash.edu.my", starter: true },
  { id: "apu", name: "APU", domain: "apu.edu.my", starter: true },
  { id: "mmu", name: "MMU", domain: "mmu.edu.my", starter: true },
  { id: "utp", name: "UTP", domain: "utp.edu.my", starter: true },

  // Extra Malaysian public & private universities ("Load All Database")
  { id: "iium", name: "IIUM (UIAM)", domain: "iium.edu.my", starter: false },
  { id: "uum", name: "UUM", domain: "uum.edu.my", starter: false },
  { id: "uitm", name: "UiTM", domain: "uitm.edu.my", starter: false },
  { id: "umpsa", name: "UMPSA", domain: "umpsa.edu.my", starter: false },
  { id: "utem", name: "UTeM", domain: "utem.edu.my", starter: false },
  { id: "uthm", name: "UTHM", domain: "uthm.edu.my", starter: false },
  { id: "unimas", name: "UNIMAS", domain: "unimas.my", starter: false },
  { id: "ums", name: "UMS", domain: "ums.edu.my", starter: false },
  { id: "tarumt", name: "TAR UMT", domain: "tarc.edu.my", starter: false },
  { id: "utar", name: "UTAR", domain: "utar.edu.my", starter: false },
  { id: "help", name: "HELP University", domain: "help.edu.my", starter: false },
  { id: "inti", name: "INTI", domain: "newinti.edu.my", starter: false },
  { id: "nottingham", name: "Nottingham Malaysia", domain: "nottingham.edu.my", starter: false },
  { id: "heriotwatt", name: "Heriot-Watt Malaysia", domain: "hw.ac.uk", starter: false },
  { id: "uniten", name: "UNITEN", domain: "uniten.edu.my", starter: false },
  { id: "unikl", name: "UniKL", domain: "unikl.edu.my", starter: false },
  { id: "msu", name: "MSU", domain: "msu.edu.my", starter: false },
  { id: "segi", name: "SEGi University", domain: "segi.edu.my", starter: false }
];

const dropZones = document.querySelectorAll(".box");
let draggedElement = null;
let universities = loadState();

function getDefaultState() {
  return UNIVERSITY_DATABASE
    .filter((u) => u.starter)
    .map((u) => ({ id: u.id, name: u.name, domain: u.domain, tier: "bank" }));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return getDefaultState();
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : getDefaultState();
  } catch {
    return getDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(universities));
  updateBankCount();
}

function cleanDomain(input) {
  return input
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .split("/")[0];
}

function createUniversityCard(uni) {
  const card = document.createElement("div");
  card.classList.add("item");
  card.draggable = true;
  card.dataset.id = uni.id;
  card.dataset.name = uni.name.toLowerCase();

  if (uni.domain) {
    const img = document.createElement("img");
    img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(uni.domain)}&sz=128`;
    img.alt = `${uni.name} logo`;
    img.draggable = false;
    img.addEventListener("error", () => img.remove());
    card.appendChild(img);
  }

  const label = document.createElement("span");
  label.textContent = uni.name;
  card.appendChild(label);

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.classList.add("remove-btn");
  removeBtn.title = "Remove university";
  removeBtn.innerHTML = "×";
  removeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    universities = universities.filter((u) => u.id !== uni.id);
    card.remove();
    saveState();
  });
  card.appendChild(removeBtn);

  return card;
}

function renderAll() {
  dropZones.forEach((zone) => {
    zone.innerHTML = "";
  });

  universities.forEach((uni) => {
    const targetZone = document.querySelector(`.box[data-tier="${uni.tier}"]`) || document.getElementById("bank");
    targetZone.appendChild(createUniversityCard(uni));
  });

  updateBankCount();
}

function updateBankCount() {
  const bankItems = document.getElementById("bank").querySelectorAll(".item").length;
  document.getElementById("bank-count").textContent = bankItems;
}

// Drag & Drop
document.addEventListener("dragstart", (event) => {
  const item = event.target.closest(".item");
  if (item) {
    draggedElement = item;
  }
});

document.addEventListener("dragend", () => {
  draggedElement = null;
  dropZones.forEach((z) => z.classList.remove("drag-over"));
});

dropZones.forEach((zone) => {
  zone.addEventListener("dragover", (event) => {
    event.preventDefault();
    zone.classList.add("drag-over");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("drag-over");
  });

  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    zone.classList.remove("drag-over");
    if (!draggedElement) return;

    zone.appendChild(draggedElement);
    const id = draggedElement.dataset.id;
    const newTier = zone.dataset.tier;

    universities = universities.map((u) => (u.id === id ? { ...u, tier: newTier } : u));
    draggedElement = null;
    saveState();
  });
});

// Add Custom University
document.getElementById("add-uni-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = document.getElementById("uni-name");
  const domainInput = document.getElementById("uni-domain");

  const name = nameInput.value.trim();
  if (!name) return;

  const domain = cleanDomain(domainInput.value);
  const newUni = {
    id: "custom-" + Date.now(),
    name,
    domain,
    tier: "bank"
  };

  universities.push(newUni);
  document.getElementById("bank").appendChild(createUniversityCard(newUni));
  saveState();

  nameInput.value = "";
  domainInput.value = "";
  nameInput.focus();
});

// Filter Unranked Bank
document.getElementById("search-bank").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  const bankCards = document.getElementById("bank").querySelectorAll(".item");

  bankCards.forEach((card) => {
    const match = card.dataset.name.includes(query);
    card.style.display = match ? "inline-flex" : "none";
  });
});

// Load Full University Database
document.getElementById("load-all-btn").addEventListener("click", () => {
  const existingIds = new Set(universities.map((u) => u.id));
  let added = 0;

  UNIVERSITY_DATABASE.forEach((dbUni) => {
    if (!existingIds.has(dbUni.id)) {
      const entry = { id: dbUni.id, name: dbUni.name, domain: dbUni.domain, tier: "bank" };
      universities.push(entry);
      document.getElementById("bank").appendChild(createUniversityCard(entry));
      added++;
    }
  });

  if (added > 0) saveState();
});

// Reset Board
document.getElementById("reset-btn").addEventListener("click", () => {
  universities = getDefaultState();
  document.getElementById("search-bank").value = "";
  saveState();
  renderAll();
});

renderAll();
