const destinations = [
  {
    name: "Placement Cell",
    category: "Careers",
    description: "Explore the spaces where students connect with career guidance, placements, and new opportunities.",
    image: "photo-1521737711867-e3b97375f902",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4P6w3b5P923m0t4x1635053568",
      "https://cloud-sg.insta360.com/share/sg/4Y6h3S5p9H501J1b3944186880",
      "https://cloud-sg.insta360.com/share/sg/4b6b3c5Q985K2v3c4836611072",
    ],
  },
  {
    name: "Seminar Hall",
    category: "Learning",
    description: "A look inside the spaces for talks, shared ideas, and campus events.",
    image: "photo-1475721027785-f74eccf877e2",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4m6i3r5W9f5G4Z1j2264062976",
      "https://cloud-sg.insta360.com/share/sg/4f6U4N6n0X2V980i6385977344",
    ],
  },
  {
    name: "Fitness & Gym",
    category: "Campus life",
    description: "See where students can keep moving, stay active, and recharge.",
    image: "photo-1534438327276-14e5300c3a48",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4m6d315n9N5B5y6w6497005568",
      "https://cloud-sg.insta360.com/share/sg/4W6Q3U5y926k0T1l6428392448",
      "https://cloud-sg.insta360.com/share/sg/4j6Z3A5s9Q6j6c805298245632",
      "https://cloud-sg.insta360.com/share/sg/4W6D3K5E9I883h0m7692781568",
    ],
  },
  {
    name: "Campus Infrastructure",
    category: "Campus",
    description: "Explore campus facilities, shared spaces, and the details that make up a day here.",
    image: "photo-1562774053-701939374585",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4r6S3w5b9y8g5p4X4117309440",
      "https://cloud-sg.insta360.com/share/sg/4S6w3u6E0D0Y5a341995103232",
      "https://cloud-sg.insta360.com/share/sg/4B6G366p041z4a2i8770852864",
      "https://cloud-sg.insta360.com/share/sg/426m3p6C0l1A5B8X9806956544",
      "https://cloud-sg.insta360.com/share/sg/4R6k3R66031C6C805193826304",
      "https://cloud-sg.insta360.com/share/sg/4x6n495E953y4U5S4979088384",
      "https://cloud-sg.insta360.com/share/sg/466F4Q5M9E3u2T7e3952931840",
      "https://cloud-sg.insta360.com/share/sg/496Q49509R7Z5R599998939136",
      "https://cloud-sg.insta360.com/share/sg/4S674E5V9r7Z8j5n3625393152",
      "https://cloud-sg.insta360.com/share/sg/4i644n5V9O853n6v5263372288",
      "https://cloud-sg.insta360.com/share/sg/4q6J4d5N9t8k2K023149328384",
    ],
  },
  {
    name: "Student Hostel",
    category: "Campus life",
    description: "Take a look at the places students make their home while on campus.",
    image: "photo-1555854877-bab0e564b8d5",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4W693F6t0J2n015G4552625152",
      "https://cloud-sg.insta360.com/share/sg/4u6a396H0c2E3Y2C6419021824",
    ],
  },
  {
    name: "Library",
    category: "Learning",
    description: "Discover quiet study areas, library spaces, and places to focus.",
    image: "photo-1507842217343-583bb7270b66",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4w6R3T6L0B2w565h8020091904",
      "https://cloud-sg.insta360.com/share/sg/416f3J6s093U3J0q8494323712",
      "https://cloud-sg.insta360.com/share/sg/4A6t3Q6A0139859Q0835689472",
      "https://cloud-sg.insta360.com/share/sg/4w6u396P0C4q0p384654183424",
      "https://cloud-sg.insta360.com/share/sg/4m6S4l5e989L42681255979008",
      "https://cloud-sg.insta360.com/share/sg/4n6e4d5G9R957Q0f4609497088",
      "https://cloud-sg.insta360.com/share/sg/4A6e4J6q0j0P8t4f1500753920",
    ],
  },
  {
    name: "Labs & Classrooms",
    category: "Learning",
    description: "Step inside learning spaces designed for lessons, practice, and discovery.",
    image: "photo-1581091226825-a6a2a5aee158",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4R6t30630p432L0H7497252864",
      "https://cloud-sg.insta360.com/share/sg/4W663C6U0J5h0G9b0490523648",
      "https://cloud-sg.insta360.com/share/sg/4v6X3c6S045N3k1K4491518976",
      "https://cloud-sg.insta360.com/share/sg/4H6s3L6Z0i5s5T2q1912438784",
      "https://cloud-sg.insta360.com/share/sg/436V3V6I0U5w88087234154496",
    ],
  },
  {
    name: "Admissions & Entrance",
    category: "Campus",
    description: "Get oriented, find the way in, and see where your campus journey begins.",
    image: "photo-1564981797816-1043664bf78d",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4t6W3f6f0A69287e4282487808",
      "https://cloud-sg.insta360.com/share/sg/4J6q3N680r6f9k2e4403806208",
      "https://cloud-sg.insta360.com/share/sg/4A6e4f5X9O4v6i3G5180736512",
      "https://cloud-sg.insta360.com/share/sg/4X6C4B5S9h4U2C170188689408",
      "https://cloud-sg.insta360.com/share/sg/4Y6S4H5U904S9J0E1804253184",
      "https://cloud-sg.insta360.com/share/sg/4X6V4c539O5u0M858983457792",
    ],
  },
  {
    name: "Library Floor View",
    category: "Learning",
    description: "Explore another perspective on the library and its connected spaces.",
    image: "photo-1507842217343-583bb7270b66",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4f6v4y6A0W1h6n453971780608",
      "https://cloud-sg.insta360.com/share/sg/4M6J4I6p072Z0A0T1213227008",
    ],
  },
  {
    name: "Dining & Café",
    category: "Campus life",
    description: "Find the spots to share a meal, take a break, or catch up between classes.",
    image: "photo-1555396273-367ea4eb4db5",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/4x6u4M596i9L710z9484838912",
      "https://cloud-sg.insta360.com/share/sg/436z4l5O7p003q9r7421993984",
      "https://cloud-sg.insta360.com/share/sg/4i6G4z5f8v7Q8s4d3398803456",
      "https://cloud-sg.insta360.com/share/sg/4W6e4j538g9w4D5J8692374528",
    ],
  },
  {
    name: "Law & Moot Court",
    category: "Learning",
    description: "Take a look at the specialist teaching and practice spaces for law students.",
    image: "photo-1589829545856-d10d557cf95f",
    tours: [
      "https://cloud-sg.insta360.com/share/sg/436E4d5w9F0k8y7b2378343424",
      "https://cloud-sg.insta360.com/share/sg/4x6L4k5g9w052Y9K4193537024",
      "https://cloud-sg.insta360.com/share/sg/4A6V4f5P9n0E5x4U1976240128",
      "https://cloud-sg.insta360.com/share/sg/4U6p4S549m1e4d157201655808",
      "https://cloud-sg.insta360.com/share/sg/4y6s4j5o9v1M8B4U4542517248",
      "https://cloud-sg.insta360.com/share/sg/4k6j4r5S9K2z5e2A5307420672",
    ],
  },
  {
    name: "Shared 360° Photos",
    category: "Google Photos",
    description: "Open the shared Google Photos album and explore the uploaded 360° campus photos.",
    image: "photo-1497366811353-6870744d04b2",
    tours: [
      "https://photos.app.goo.gl/rrbANufQ4pYmWFPUA",
    ],
  },
];

const scenePanel = document.querySelector("#scene-panel");
const sceneList = document.querySelector("#scene-list");
const panoramaSelect = document.querySelector("#panorama-select");
const openPanorama = document.querySelector("#open-panorama");
const vrLink = document.querySelector("#vr-link");
const statusMessage = document.querySelector("#action-status");
let selectedDestination = destinations[0];
let statusTimer;

function renderSceneList() {
  document.querySelector("#location-count").textContent = String(destinations.length);
  sceneList.innerHTML = destinations.map((destination, index) => `
    <button class="scene-entry${destination === selectedDestination ? " is-active" : ""}" type="button" data-scene="${index}" aria-current="${destination === selectedDestination ? "true" : "false"}">
      <span class="scene-thumb" style="background-image:url('https://images.unsplash.com/${destination.image}?auto=format&fit=crop&w=140&q=70')" aria-hidden="true"></span>
      <span class="scene-entry-copy"><strong>${destination.name}</strong><small>${destination.category} · ${destination.tours.length} ${destination.tours.length === 1 ? "view" : "views"}</small></span>
      <span class="scene-entry-arrow" aria-hidden="true">›</span>
    </button>
  `).join("");

  sceneList.querySelectorAll("[data-scene]").forEach((button) => {
    button.addEventListener("click", () => selectDestination(Number(button.dataset.scene)));
  });
}

function updatePanoramaLink() {
  const tourUrl = selectedDestination.tours[Number(panoramaSelect.value)] || selectedDestination.tours[0];
  openPanorama.href = tourUrl;
  vrLink.href = tourUrl;
}

function selectDestination(index) {
  const destination = destinations[index];
  if (!destination) return;
  selectedDestination = destination;
  document.querySelector("#scene-title").textContent = destination.name;
  document.querySelector("#scene-description").textContent = destination.description;
  document.querySelector("#scene-index").textContent = `${String(index + 1).padStart(2, "0")} / ${String(destinations.length).padStart(2, "0")}`;
  document.querySelector("#scene-backdrop").style.setProperty(
    "--scene-image",
    `url("https://images.unsplash.com/${destination.image}?auto=format&fit=crop&w=2200&q=88")`,
  );
  panoramaSelect.innerHTML = destination.tours.map((_, viewIndex) =>
    `<option value="${viewIndex}">Panorama ${String(viewIndex + 1).padStart(2, "0")} of ${String(destination.tours.length).padStart(2, "0")}</option>`,
  ).join("");
  renderSceneList();
  updatePanoramaLink();
}

function showStatus(message) {
  statusMessage.textContent = message;
  statusMessage.classList.add("is-visible");
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => statusMessage.classList.remove("is-visible"), 3500);
}

document.querySelector("#scene-toggle").addEventListener("click", (event) => {
  const isExpanded = event.currentTarget.getAttribute("aria-expanded") === "true";
  event.currentTarget.setAttribute("aria-expanded", String(!isExpanded));
  scenePanel.classList.toggle("is-hidden", isExpanded);
});

document.querySelector("#panel-close").addEventListener("click", () => {
  scenePanel.classList.add("is-hidden");
  document.querySelector("#scene-toggle").setAttribute("aria-expanded", "false");
});

panoramaSelect.addEventListener("change", updatePanoramaLink);

document.querySelector("#fullscreen-button").addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.querySelector("#tour-app").requestFullscreen();
    }
  } catch {
    showStatus("Fullscreen is unavailable in this browser.");
  }
});

document.querySelector("#share-button").addEventListener("click", async () => {
  const shareData = { title: `Campus360 — ${selectedDestination.name}`, url: openPanorama.href };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareData.url);
      showStatus("Panorama link copied.");
    } else {
      showStatus("Sharing is unavailable in this browser. Use “Enter 360° view” to open the panorama.");
    }
  } catch (error) {
    if (error.name !== "AbortError") showStatus("Could not share the panorama. Try opening its 360° view instead.");
  }
});

document.querySelector("#enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Campus enquiry — ${formData.get("interest")}`);
  const body = encodeURIComponent(
    `Hello,\n\nMy name is ${formData.get("name")}.\nEmail: ${formData.get("email")}\nI'm interested in: ${formData.get("interest")}.\n\nPlease get in touch.`,
  );
  window.location.href = `mailto:admissions@yourcollege.edu?subject=${subject}&body=${body}`;
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
selectDestination(0);
