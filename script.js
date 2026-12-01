
const contactDetails = {
  email: "",
  facebook: "",
  instagram: ""
};

const projects = {
  "virtual-pet": {
    category: "EMBEDDED SYSTEMS · ESP32",
    title: "Virtual Pet",
    description: "An interactive digital pet developed using ESP32. It features animated pets, different activities, and interactive controls. Users can feed, play with, and take care of their digital companion.",
    tools: ["ESP32", "Arduino IDE", "C++", "SSD1306 OLED", "Adafruit GFX", "I2C", "Push Buttons", "Potentiometer", "Buzzer", "RGB LED"],
    media: [
      { type: "image", src: "v.jpg", label: "Virtual Pet Preview" },
      { type: "video", src: "v.mp4", label: "Virtual Pet Demonstration" }
    ]
  },

  "arduino": {
    category: "HARDWARE · ELECTRONICS",
    title: "BEAT SENSE: Arduino Projects",
    description: "A collection of Arduino-based activities and electronics experiments. These projects demonstrate the use of microcontrollers, electronic components, sensors, and circuit connections.",
    tools: ["Arduino", "C/C++", "Sensors", "Electronic Components", "Breadboard"],
    media: [
      { type: "image", src: "arduino.jpg", label: "Arduino Project" },
      { type: "image", src: "arduino1.png", label: "Arduino Setup 1" },
      { type: "image", src: "arduino2.jpg", label: "Arduino Setup 2" },
      { type: "video", src: "arduino3.mp4", label: "Arduino Demonstration 1" },
      { type: "video", src: "arduinovid.mp4", label: "Arduino Demonstration 2" }
    ]
  },

  "library": {
    category: "SOFTWARE DEVELOPMENT",
    title: "Library Management",
    description: "A software project designed to organize library records and simplify the management of library information. It focuses on providing a structured way to handle book and library data.",
    tools: ["Software Development", "Database Concepts"],
    media: [
      { type: "image", src: "Brown Elegant Library Presentation.png", label: "Library Project 1" },
      { type: "image", src: "Brown Elegant Library Presentation (1).png", label: "Library Project 2" },
      { type: "image", src: "Brown Elegant Library Presentation (2).png", label: "Library Project 3" },
      { type: "image", src: "Brown Elegant Library Presentation (3).png", label: "Library Project 4" }
    ]
  },

  "uiux": {
    category: "INTERFACE DESIGN",
    title: "UI / UX Designs",
    description: "A collection of interface designs and visual concepts. These works explore page layouts, visual hierarchy, colors, and user-friendly screen arrangements.",
    tools: ["UI/UX Design", "Wireframing", "Layout Design", "Visual Design"],
    media: [
      { type: "image", src: "1.jpg", label: "Design Sample 1" },
      { type: "image", src: "2.jpg", label: "Design Sample 2" },
      { type: "image", src: "3.jpg", label: "Design Sample 3" },
      { type: "image", src: "4.jpg", label: "Design Sample 4" },
      { type: "image", src: "5.jpg", label: "Design Sample 5" },
      { type: "image", src: "6.jpg", label: "Design Sample 6" }
    ]
  },

  "uav": {
    category: "ARTIFICIAL INTELLIGENCE · UAV",
    title: "AI Post-Disaster Assessment Drone",
    description: "An operator-controlled drone system designed to support post-disaster damage assessment. Images are transferred for later AI-assisted analysis, with the goal of helping organize damage information and support disaster response activities.",
    tools: ["Python", "YOLO", "Jetson", "Computer Vision", "UAV Imaging", "GPS", "Tkinter", "VS Code"],
    media: [
      { type: "video", src: "simulation.mp4", label: "Drone Simulation" }
    ]
  },

  "drawlab": {
    category: "CREATIVE WEB APPLICATION",
    title: "DrawLab",
    description: "A web-based drawing and learning platform designed to provide a creative space for users to practice and explore drawing activities.",
    tools: ["HTML", "CSS", "JavaScript", "Web Design"],
    url: "https://cheerful-biscotti-075177.netlify.app",
    media: []
  },

  "bestie": {
    category: "EDUCATIONAL WEB APPLICATION",
    title: "BESTIE",
    description: "An educational web application focused on making hardware and software topics easier to explore through a digital learning experience.",
    tools: ["HTML", "CSS", "JavaScript", "Web Design"],
    url: "https://resplendent-clafoutis-3f9ab9.netlify.app",
    media: []
  }
};


// PROJECT MODAL
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalGallery = document.getElementById("modalGallery");
const closeModalButton = modal?.querySelector(".modal-close");


// Create tools container if it is not yet in HTML
let modalTools = document.getElementById("modalTools");

if (!modalTools && modalDescription) {
  modalTools = document.createElement("div");
  modalTools.id = "modalTools";
  modalTools.className = "modal-tools";
  modalDescription.insertAdjacentElement("afterend", modalTools);
}


// Create actions container if it is not yet in HTML
let modalActions = document.getElementById("modalActions");

if (!modalActions && modalGallery) {
  modalActions = document.createElement("div");
  modalActions.id = "modalActions";
  modalActions.className = "modal-actions";
  modalGallery.insertAdjacentElement("beforebegin", modalActions);
}


function openProject(projectId) {
  const project = projects[projectId];

  if (!project || !modal) return;

  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category;
  modalDescription.textContent = project.description;


  // TOOLS
  modalTools.replaceChildren();

  const toolsHeading = document.createElement("h3");
  toolsHeading.textContent = "TOOLS & TECHNOLOGIES";
  modalTools.appendChild(toolsHeading);

  const toolsList = document.createElement("div");
  toolsList.className = "modal-tools-list";

  project.tools.forEach(tool => {
    const chip = document.createElement("span");
    chip.textContent = tool;
    toolsList.appendChild(chip);
  });

  modalTools.appendChild(toolsList);


  // EXTERNAL PROJECT BUTTON
  modalActions.replaceChildren();

  if (project.url) {
    const link = document.createElement("a");

    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "modal-project-link";
    link.textContent = "OPEN PROJECT ↗";

    modalActions.appendChild(link);
  }


  // ALL PROJECT IMAGES AND VIDEOS
  modalGallery.replaceChildren();

  project.media.forEach(item => {
    const mediaItem = document.createElement("div");
    mediaItem.className = "media-item";

    const label = document.createElement("p");
    label.className = "media-label";
    label.textContent = item.label;

    mediaItem.appendChild(label);

    if (item.type === "image") {
      const image = document.createElement("img");

      image.src = item.src;
      image.alt = item.label;
      image.loading = "lazy";

      mediaItem.appendChild(image);
    }

    if (item.type === "video") {
      const video = document.createElement("video");

      video.src = item.src;
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;

      mediaItem.appendChild(video);
    }

    modalGallery.appendChild(mediaItem);
  });


  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  closeModalButton?.focus();
}


function closeProjectModal() {
  if (!modal) return;

  // Stop videos when closing the modal
  modalGallery.querySelectorAll("video").forEach(video => {
    video.pause();
    video.currentTime = 0;
  });

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}


// INTERNAL PROJECT CARDS
document.querySelectorAll(".project-card[data-project]").forEach(card => {
  card.addEventListener("click", () => {
    openProject(card.dataset.project);
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card.dataset.project);
    }
  });
});


// EXTERNAL PROJECT CARDS
document.querySelectorAll(".project-card[data-url]").forEach(card => {
  const openExternal = () => {
    window.open(card.dataset.url, "_blank", "noopener,noreferrer");
  };

  card.addEventListener("click", openExternal);

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openExternal();
    }
  });
});


// CLOSE MODAL
closeModalButton?.addEventListener("click", closeProjectModal);

modal?.addEventListener("click", event => {
  if (event.target === modal) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProjectModal();
  }
});


// CONTACT LINKS
function configureContactLink(id, url, message, isEmail = false) {
  const link = document.getElementById(id);

  if (!link) return;

  if (url && url.trim()) {
    link.href = isEmail ? `mailto:${url.trim()}` : url.trim();

    if (!isEmail) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  } else {
    link.href = "#";

    link.addEventListener("click", event => {
      event.preventDefault();
      alert(message);
    });
  }
}

configureContactLink(
  "emailLink",
  contactDetails.email,
  "Please add your email address in script.js first.",
  true
);

configureContactLink(
  "facebookLink",
  contactDetails.facebook,
  "Please add your Facebook profile link in script.js first."
);

configureContactLink(
  "instagramLink",
  contactDetails.instagram,
  "Please add your Instagram profile link in script.js first."
);


// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");

    if (menuToggle) {
      menuToggle.textContent = "☰";     
    }
  });

// INTERACTIVE LEARN SKILLS

const skillDetails = {
  java: {
    title: "Java",
    description: "I use Java to practice programming fundamentals, object-oriented programming, logical thinking, and problem-solving through coding activities and software exercises."
  },

  html: {
    title: "HTML",
    description: "I use HTML to create the structure of websites, organize content, and build the different sections and elements of web pages."
  },

  css: {
    title: "CSS",
    description: "I use CSS to design and style websites by working with colors, typography, layouts, spacing, and responsive page designs."
  },

  javascript: {
    title: "JavaScript",
    description: "I use JavaScript to add interactive features to websites, handle user actions, and make web pages more dynamic."
  },

  firebase: {
    title: "Firebase",
    description: "I have explored Firebase as a backend platform for supporting application data and connecting app features to online services."
  },

  sql: {
    title: "SQL",
    description: "I use SQL concepts to understand how data is organized, stored, retrieved, and managed in relational databases."
  },

  python: {
    title: "Python",
    description: "I use Python for programming exercises and application development, including exploring computer vision and AI-related projects."
  },

  infinityfree: {
    title: "InfinityFree",
    description: "I use InfinityFree as a free web hosting platform to publish and test websites online."
  }

const skillButtons = document.querySelectorAll(".skill-btn");
const skillTitle = document.getElementById("skillTitle");
const skillText = document.getElementById("skillText");

skillButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedSkill = button.dataset.skill;
    const details = skillDetails[selectedSkill];

    if (!details) return;

    skillButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    skillTitle.textContent = details.title;
    skillText.textContent = details.description;
  });
});

});
