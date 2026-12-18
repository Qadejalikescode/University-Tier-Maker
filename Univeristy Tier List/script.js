const dropZones = document.querySelectorAll(".box");
let draggedElement = null ;

const starterUniveristies = [
      { name: "UM", domain: "um.edu.my" },
      { name: "UCSI University", domain: "ucsiuniversity.edu.my" },
       { name: "Taylor's University", domain: "taylors.edu.my" },
      { name: "Sunway University", domain: "sunwayuniversity.edu.my" },
      { name: "Monash Malaysia", domain: "monash.edu.my" },
      { name: "APU", domain: "apu.edu.my" },
      { name: "UTP", domain: "utp.edu.my" },
      { name: "UPM", domain: "upm.edu.my" },
      { name: "UKM", domain: "ukm.my" },
      { name: "UTM", domain: "utm.my" },
      { name: "MMU", domain: "mmu.edu.my" },
];

function renderUniversity (name, domain = "") {
    const newItem = document.createElement("div");
    newItem.classList.add("item");
    newItem.draggable= true;

     if (domain) {
    const img = document.createElement("img");
    img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
    img.alt = `${name} logo`;
    img.draggable = false;
    img.addEventListener("error", () => img.remove());
    newItem.appendChild(img);
  }

       const label = document.createElement("span");
      label.textContent = name;
      newItem.appendChild(label);

      document.getElementById("bank").appendChild(newItem);
};

 // Populate starter list on load
    starterUniveristies.forEach((uni) => renderUniversity(uni.name, uni.domain));

 // Event delegation for dragging
    document.addEventListener("dragstart", (event) => {
      if (event.target.classList.contains("item")) {
        draggedElement = event.target;
      }
    });

    // Drop zone handlers
    dropZones.forEach((zone) => {
      zone.addEventListener("dragover", (event) => {
        event.preventDefault();
      });

      zone.addEventListener("drop", (event) => {
        event.preventDefault();
        if (draggedElement) {
          zone.appendChild(draggedElement);
          draggedElement = null;
        }
      });
    });