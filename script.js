
/* =========================================================
   JENNY LYN GLODO — COMPUTER ENGINEERING PORTFOLIO
   COMPLETE UPDATED JAVASCRIPT
   Projects | Previews | Modal | Skills | Certificate
   Contact Form | Navigation | Animations
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // =====================================================
    // 1. GENERAL HELPERS
    // =====================================================

    const get = (id) => document.getElementById(id);

    const create = (tag, className = "") => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        return element;
    };

    const safelySetText = (element, value) => {
        if (element) element.textContent = value ?? "";
    };


    // =====================================================
    // 2. PRELOADER
    // =====================================================

    const preloader = get("preloader");
    let preloaderHidden = false;

    function hidePreloader() {

        if (!preloader || preloaderHidden) return;

        preloaderHidden = true;
        preloader.classList.add("hide");

        window.setTimeout(() => {
            preloader.style.display = "none";
        }, 700);
    }

    window.addEventListener("load", hidePreloader, { once: true });

    if (document.readyState === "complete") {
        hidePreloader();
    }

    // Fallback if some resource takes too long to load.
    window.setTimeout(hidePreloader, 5000);


    // =====================================================
    // 3. PROJECT INFORMATION
    // =====================================================

    const projects = {

        "virtual-pet": {
            category: "EMBEDDED SYSTEMS · ESP32",
            title: "ESP32 Virtual Pet",

            description:
                "An interactive digital pet simulator developed using ESP32. It features animated pets, different activities, and interactive controls. Users can feed, play with, and take care of their digital companion.",

            tools: [
                "ESP32",
                "Arduino IDE",
                "C++",
                "SSD1306 OLED",
                "Adafruit GFX",
                "I2C",
                "Push Buttons",
                "Potentiometer",
                "Buzzer",
                "RGB LED"
            ],

            media: [
                {
                    type: "image",
                    src: "v.jpg",
                    label: "Virtual Pet Project"
                },
                {
                    type: "video",
                    src: "vv.mp4",
                    label: "Virtual Pet Demonstration"
                }
            ]
        },


        "beatsense": {
            category: "ARDUINO · ELECTRONICS",
            title: "BEAT SENSE",

            description:
                "An Arduino-based electronics project that demonstrates the use of microcontrollers, electronic components, and circuit connections. It highlights practical hardware development and experimentation.",

            tools: [
                "Arduino",
                "C++",
                "Electronic Components",
                "Sensors",
                "Breadboard",
                "Arduino IDE"
            ],

            media: [
                {
                    type: "image",
                    src: "arduino.jpg",
                    label: "BEAT SENSE Project"
                },
                {
                    type: "image",
                    src: "arduino1.png",
                    label: "Arduino Setup"
                },
                {
                    type: "image",
                    src: "arduino2.jpg",
                    label: "Hardware Components"
                },
                {
                    type: "video",
                    src: "arduino3.mp4",
                    label: "Arduino Demonstration"
                },
                {
                    type: "video",
                    src: "arduinovid.mp4",
                    label: "Project Video"
                }
            ]
        },


        "library": {
            category: "SOFTWARE DEVELOPMENT",
            title: "Library Management",

            description:
                "A software project designed to organize library records and simplify the management of library information. It focuses on providing a structured way to handle book and library data.",

            tools: [
                "Software Development",
                "Programming",
                "Database Concepts",
                "User Interface Design"
            ],

            media: [
                {
                    type: "image",
                    src: "Brown Elegant Library Presentation.png",
                    label: "Library Management Overview"
                },
                {
                    type: "image",
                    src: "Brown Elegant Library Presentation (1).png",
                    label: "Library Management Screen 2"
                },
                {
                    type: "image",
                    src: "Brown Elegant Library Presentation (2).png",
                    label: "Library Management Screen 3"
                },
                {
                    type: "image",
                    src: "Brown Elegant Library Presentation (3).png",
                    label: "Library Management Screen 4"
                }
            ]
        },


        "uiux": {
            category: "CREATIVE DESIGN · UI/UX",
            title: "UI / UX Designs",

            description:
                "A collection of interface designs and visual concepts. These works explore page layouts, visual hierarchy, colors, and user-friendly screen arrangements.",

            tools: [
                "UI/UX Design",
                "Wireframing",
                "Layout Design",
                "Visual Design"
            ],

            media: [
                { type: "image", src: "1.jpg", label: "Design Sample 1" },
                { type: "image", src: "2.jpg", label: "Design Sample 2" },
                { type: "image", src: "3.jpg", label: "Design Sample 3" },
                { type: "image", src: "4.jpg", label: "Design Sample 4" },
                { type: "image", src: "5.jpg", label: "Design Sample 5" },
                { type: "image", src: "6.jpg", label: "Design Sample 6" }
            ]
        },


        "drone": {
            category: "ARTIFICIAL INTELLIGENCE · UAV",
            title: "AI Post-Disaster Assessment Drone",

            description:
                "An operator-controlled drone system designed to support post-disaster damage assessment. Images are transferred for later AI-assisted analysis, with the goal of helping organize damage information and support disaster response activities.",

            tools: [
                "Python",
                "YOLO",
                "Jetson",
                "Computer Vision",
                "UAV Imaging",
                "GPS",
                "Tkinter",
                "Visual Studio Code"
            ],

            media: [
                {
                    type: "video",
                    src: "simulation.mp4",
                    label: "Drone Simulation"
                }
            ]
        },


        "drawlab": {
            category: "CREATIVE WEB APPLICATION",
            title: "DrawLab",

            description:
                "A web-based drawing and learning platform designed to provide a creative space for users to practice and explore drawing activities.",

            tools: [
                "HTML",
                "CSS",
                "JavaScript",
                "Web Design",
                "Netlify"
            ],

            url: "https://cheerful-biscotti-075177.netlify.app/",

            media: []
        },


        "bestie": {
            category: "EDUCATIONAL WEB APPLICATION",
            title: "BESTIE",

            description:
                "An educational web application focused on making hardware and software topics easier to explore through a digital learning experience.",

            tools: [
                "HTML",
                "CSS",
                "JavaScript",
                "Web Design",
                "Netlify"
            ],

            url: "https://resplendent-clafoutis-3f9ab9.netlify.app/",

            media: []
        }

    };


    // =====================================================
    // 4. PROJECT ID COMPATIBILITY
    // =====================================================

    const projectAliases = {
        "virtualpet": "virtual-pet",
        "virtual_pet": "virtual-pet",
        "beat-sense": "beatsense",
        "beat_sense": "beatsense",
        "arduino": "beatsense",
        "uav": "drone",
        "ai-drone": "drone",
        "draw-lab": "drawlab"
    };

    function normalizeProjectId(id) {
        return projectAliases[id] || id;
    }


    // =====================================================
    // 5. PROJECT CARD PREVIEW IMAGES
    // =====================================================

    const previewImages = {
        "virtual-pet": "v.jpg",
        "beatsense": "arduino.jpg",
        "library": "Brown Elegant Library Presentation.png",
        "uiux": "1.jpg"
    };


    // =====================================================
    // 6. DRAWLAB AND BESTIE PREVIEW STYLES
    // =====================================================

    if (!get("customProjectPreviewStyles")) {

        const style = create("style");
        style.id = "customProjectPreviewStyles";

        style.textContent = `

            .project-media {
                position: relative;
            }

            .project-preview-art {
                position: absolute;
                inset: 8px;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                padding: clamp(15px, 3vw, 27px);
                z-index: 1;
                isolation: isolate;
            }

            .project-preview-art::before {
                content: "";
                position: absolute;
                inset: 0;
                z-index: -1;
                pointer-events: none;
                background-image:
                    linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
                background-size: 25px 25px;
            }

            .project-preview-art .preview-topbar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 10px;
                padding-bottom: 12px;
                border-bottom: 1px solid rgba(255,255,255,.17);
            }

            .project-preview-art .preview-brand {
                font-size: clamp(16px, 2vw, 24px);
                font-weight: 900;
                letter-spacing: -1px;
            }

            .project-preview-art .preview-label {
                font-family: var(--mono);
                font-size: 8px;
                letter-spacing: 1px;
                text-align: right;
                opacity: .7;
            }

            .project-preview-art .preview-content {
                display: grid;
                grid-template-columns: 1.1fr .9fr;
                align-items: center;
                gap: 15px;
                flex: 1;
                padding: 15px 0;
            }

            .project-preview-art .preview-eyebrow {
                display: block;
                font-family: var(--mono);
                font-size: 8px;
                letter-spacing: 1.5px;
                margin-bottom: 10px;
            }

            .project-preview-art h2 {
                font-size: clamp(19px, 3vw, 34px);
                line-height: 1.05;
                letter-spacing: -1.5px;
                font-weight: 900;
                margin-bottom: 10px;
            }

            .project-preview-art h2 span {
                color: var(--lime);
            }

            .project-preview-art .preview-description {
                font-size: clamp(9px, 1vw, 12px);
                line-height: 1.6;
                opacity: .72;
                max-width: 300px;
            }

            .project-preview-art .preview-bottom {
                display: flex;
                justify-content: space-between;
                gap: 10px;
                padding-top: 10px;
                border-top: 1px solid rgba(255,255,255,.17);
                font-family: var(--mono);
                font-size: 8px;
                letter-spacing: 1px;
            }

            /* DrawLab visual */

            .drawlab-preview {
                background:
                    radial-gradient(circle at 85% 25%, rgba(183,255,53,.18), transparent 35%),
                    linear-gradient(135deg, #172017, #080a08 70%);
                color: #f3f5ef;
            }

            .drawlab-preview .preview-brand {
                color: var(--lime);
            }

            .drawlab-preview .preview-art {
                position: relative;
                min-height: 120px;
                display: grid;
                place-items: center;
                border: 1px solid rgba(183,255,53,.35);
                background: rgba(183,255,53,.035);
                overflow: hidden;
            }

            .drawlab-preview .preview-art::before {
                content: "";
                width: 65px;
                height: 95px;
                border: 2px solid var(--lime);
                border-radius: 48% 48% 35% 35%;
                transform: rotate(12deg);
                opacity: .8;
            }

            .drawlab-preview .preview-art::after {
                content: "✎";
                position: absolute;
                font-size: 45px;
                color: var(--lime);
                transform: rotate(-20deg);
                opacity: .7;
            }

            /* BESTIE visual */

            .bestie-preview {
                background:
                    radial-gradient(circle at 80% 35%, rgba(183,255,53,.16), transparent 35%),
                    linear-gradient(135deg, #172017, #080a08 70%);
                color: #f3f5ef;
            }

            .bestie-preview .preview-brand {
                color: var(--lime);
            }

            .bestie-preview .preview-brand span {
                color: #fff;
            }

            .bestie-preview .preview-art {
                min-height: 120px;
                position: relative;
                display: grid;
                place-items: center;
                border: 1px solid rgba(183,255,53,.35);
                background:
                    linear-gradient(90deg, transparent 49%, rgba(183,255,53,.2) 50%, transparent 51%),
                    linear-gradient(transparent 49%, rgba(183,255,53,.2) 50%, transparent 51%);
                background-size: 30px 30px;
            }

            .bestie-preview .preview-chip {
                display: grid;
                place-items: center;
                width: 65px;
                height: 65px;
                border: 1px solid var(--lime);
                color: var(--lime);
                font-family: var(--mono);
                font-weight: 900;
                box-shadow: 0 0 25px rgba(183,255,53,.15);
            }

            .bestie-preview .preview-node {
                position: absolute;
                width: 8px;
                height: 8px;
                background: var(--lime);
                border-radius: 50%;
                box-shadow: 0 0 10px var(--lime);
            }

            .bestie-preview .node-a { top: 20%; left: 20%; }
            .bestie-preview .node-b { bottom: 20%; right: 20%; }
            .bestie-preview .node-c { top: 25%; right: 25%; }

            @media (max-width: 600px) {
                .project-preview-art {
                    padding: 14px;
                }

                .project-preview-art .preview-content {
                    grid-template-columns: 1fr .75fr;
                    gap: 9px;
                }

                .project-preview-art .preview-label {
                    font-size: 7px;
                }

                .project-preview-art .preview-bottom {
                    font-size: 7px;
                }
            }

        `;

        document.head.appendChild(style);
    }


    // =====================================================
    // 7. CREATE CUSTOM PROJECT PREVIEWS
    // =====================================================

    const drawlabMarkup = `
        <div class="preview-topbar">
            <span class="preview-brand">DrawLab.</span>
            <span class="preview-label">ANATOMY · FIGURE · STUDIO</span>
        </div>

        <div class="preview-content">
            <div>
                <span class="preview-eyebrow">STRUCTURE FIRST</span>

                <h2>
                    Learn the figure.<br>
                    <span>Draw with intention.</span>
                </h2>

                <p class="preview-description">
                    Anatomy lessons, color experiments and a digital drawing studio.
                </p>
            </div>

            <div class="preview-art">
            </div>
        </div>

        <div class="preview-bottom">
            <span>DRAWLAB</span>
            <span>LEARN · CREATE · PRACTICE ↗</span>
        </div>
    `;


    const bestieMarkup = `
        <div class="preview-topbar">
            <span class="preview-brand">BESTIE<span>+</span></span>
            <span class="preview-label">HARDWARE & SOFTWARE</span>
        </div>

        <div class="preview-content">
            <div>
                <span class="preview-eyebrow">LEARNING PATH</span>

                <h2>
                    Understand the<br>
                    <span>technology behind</span><br>
                    the screen.
                </h2>

                <p class="preview-description">
                    Explore hardware components, software, and electronics.
                </p>
            </div>

            <div class="preview-art">
                <div class="preview-chip">CPU</div>
                <span class="preview-node node-a"></span>
                <span class="preview-node node-b"></span>
                <span class="preview-node node-c"></span>
            </div>
        </div>

        <div class="preview-bottom">
            <span>BESTIE+</span>
            <span>EXPLORE · UNDERSTAND · LEARN ↗</span>
        </div>
    `;


    document.querySelectorAll(".project-card[data-project]").forEach(card => {

        const id = normalizeProjectId(card.dataset.project);

        card.dataset.project = id;

        const media = card.querySelector(".project-media");

        if (!media) return;

        // Remove an earlier injected preview if the script is reloaded.
        media.querySelector(".project-preview-art")?.remove();

        // Preserve project number and arrow.
        if (id === "drawlab" || id === "bestie") {

            const preview = create(
                "div",
                "project-preview-art " +
                (id === "drawlab" ? "drawlab-preview" : "bestie-preview")
            );

            preview.setAttribute("aria-hidden", "true");

            preview.innerHTML =
                id === "drawlab" ? drawlabMarkup : bestieMarkup;

            const projectIndex = media.querySelector(".project-index");

            if (projectIndex) {
                media.insertBefore(preview, projectIndex);
            } else {
                media.appendChild(preview);
            }

            // Hide old mismatched image without deleting other card elements.
            const oldImage = media.querySelector("img");

            if (oldImage) {
                oldImage.style.display = "none";
                oldImage.alt = "";
            }

            media.classList.add("custom-project-preview");

            return;
        }

        // Correct image previews for the other projects.
        const image = media.querySelector("img");

        if (image && previewImages[id]) {
            image.src = previewImages[id];
            image.alt = projects[id]?.title || "Project preview";
        }

        // Drone already has its video in HTML.
        // Do not replace the existing video element.
    });


    // =====================================================
    // 8. PROJECT MODAL ELEMENTS
    // =====================================================

    const modal = get("projectModal");
    const modalOverlay = get("modalOverlay");
    const modalClose = get("modalClose");

    const modalTitle = get("modalTitle");
    const modalCategory = get("modalCategory");
    const modalDescription = get("modalDescription");

    const modalTools = get("modalTools");
    const modalGallery = get("modalGallery");
    const modalProjectLink = get("modalProjectLink");

    let lastFocusedProject = null;


    // =====================================================
    // 9. OPEN PROJECT MODAL
    // =====================================================

    function openProject(projectId, trigger = null) {

        projectId = normalizeProjectId(projectId);

        const project = projects[projectId];

        if (!project || !modal) return;

        lastFocusedProject = trigger || document.activeElement;

        safelySetText(modalTitle, project.title);
        safelySetText(modalCategory, project.category);
        safelySetText(modalDescription, project.description);

        // TOOLS
        if (modalTools) {

            modalTools.replaceChildren();

            project.tools.forEach(tool => {

                const tag = create("span");
                tag.textContent = tool;

                modalTools.appendChild(tag);
            });
        }

        // MEDIA GALLERY
        if (modalGallery) {

            modalGallery.replaceChildren();

            if (project.media.length === 0) {

                const message = create("p", "empty-project-gallery");

                message.textContent =
                    "This project is available online. Use the button below to explore the application.";

                modalGallery.appendChild(message);
            }

            project.media.forEach(item => {

                const mediaItem = create("div", "media-item");

                if (item.type === "image") {

                    const image = create("img");

                    image.src = item.src;
                    image.alt = item.label;
                    image.loading = "lazy";

                    image.onerror = () => {
                        image.alt = "Unable to load " + item.label;
                    };

                    mediaItem.appendChild(image);
                }

                if (item.type === "video") {

                    const video = create("video");

                    video.src = item.src;
                    video.controls = true;
                    video.preload = "metadata";
                    video.playsInline = true;

                    mediaItem.appendChild(video);
                }

                const label = create("p", "media-label");

                label.textContent = item.label;

                mediaItem.appendChild(label);
                modalGallery.appendChild(mediaItem);
            });
        }

        // EXTERNAL PROJECT LINK
        if (modalProjectLink) {

            if (project.url) {

                modalProjectLink.href = project.url;
                modalProjectLink.hidden = false;
                modalProjectLink.target = "_blank";
                modalProjectLink.rel = "noopener noreferrer";

            } else {

                modalProjectLink.hidden = true;
                modalProjectLink.removeAttribute("href");
            }
        }

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        modalClose?.focus();
    }


    // =====================================================
    // 10. CLOSE PROJECT MODAL
    // =====================================================

    function closeProjectModal() {

        if (!modal) return;

        modal.querySelectorAll("video").forEach(video => {

            video.pause();

            try {
                video.currentTime = 0;
            } catch (error) {
                // Ignore videos that have not loaded yet.
            }
        });

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

        if (lastFocusedProject && typeof lastFocusedProject.focus === "function") {
            lastFocusedProject.focus();
        }
    }

    modalClose?.addEventListener("click", closeProjectModal);
    modalOverlay?.addEventListener("click", closeProjectModal);


    // =====================================================
    // 11. PROJECT CARD CLICK AND KEYBOARD EVENTS
    // =====================================================

    document.querySelectorAll(".project-card[data-project]").forEach(card => {

        card.setAttribute("role", "button");
        card.setAttribute("aria-haspopup", "dialog");

        if (!card.hasAttribute("aria-label")) {
            const title = card.querySelector(".project-info h3");
            if (title) {
                card.setAttribute("aria-label", "View " + title.textContent);
            }
        }

        card.addEventListener("click", event => {

            if (event.target.closest("a")) return;

            openProject(card.dataset.project, card);
        });

        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openProject(card.dataset.project, card);
            }
        });
    });


    // Escape key closes modal.
    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && modal?.classList.contains("active")) {
            closeProjectModal();
        }
    });


    // =====================================================
    // 12. SKILLS INFORMATION
    // =====================================================

    const skillDetails = {

        programming: {
            category: "PROGRAMMING",
            title: "Programming Languages",

            description:
                "Programming involves writing instructions that allow computers to perform tasks and solve problems. It develops logical thinking and provides the foundation for building software applications.",

            tools: "Java · Python · C++",

            examples:
                "Basic programs, logic operations, object-oriented programming, and application development.",

            usage:
                "Academic programming activities, ESP32 projects, and software development exercises."
        },

        web: {
            category: "WEB DEVELOPMENT",
            title: "Website Development",

            description:
                "Web development focuses on creating and maintaining websites. It combines structure, visual presentation, and interactive functions to create accessible and user-friendly online experiences.",

            tools: "HTML · CSS · JavaScript",

            examples:
                "Personal portfolio websites, responsive layouts, navigation menus, and interactive website features.",

            usage:
                "Personal portfolio development and deployed web applications such as DrawLab and BESTIE."
        },

        hardware: {
            category: "HARDWARE & EMBEDDED",
            title: "Hardware and Embedded Systems",

            description:
                "Hardware and embedded systems involve working with electronic components, microcontrollers, sensors, and circuits. These technologies allow physical devices to respond to inputs and perform programmed functions.",

            tools: "ESP32 · Arduino · Sensors · OLED · Electronic Components",

            examples:
                "Microcontroller connections, interactive electronics, digital pet simulator, and basic circuit development.",

            usage:
                "ESP32 Virtual Pet, Arduino activities, and electronics-based academic projects."
        },

        software: {
            category: "SOFTWARE & TOOLS",
            title: "Software and Development Tools",

            description:
                "Development tools support the process of writing code, managing project files, testing applications, and publishing digital outputs. Understanding these tools helps make development more organized and efficient.",

            tools: "VS Code · Arduino IDE · GitHub · Firebase · SQL",

            examples:
                "Code editing, version control, database concepts, debugging, and website deployment.",

            usage:
                "Programming coursework, portfolio development, and application projects."
        },

        creative: {
            category: "CREATIVE SKILLS",
            title: "Creative and Digital Skills",

            description:
                "Creative digital skills combine technical understanding with visual communication. They involve organizing information, developing layouts, editing media, and presenting ideas clearly.",

            tools: "Canva · CapCut · UI/UX Design · Microsoft Office",

            examples:
                "Interface layouts, presentation materials, video editing, visual content, and digital documentation.",

            usage:
                "UI/UX design activities, academic presentations, video editing, and portfolio projects."
        }
    };


    // =====================================================
    // 13. SKILL CATEGORY DISPLAY
    // =====================================================

    const skillButtons = document.querySelectorAll(".skill-category");

    const skillCategory = get("skillCategory");
    const skillTitle = get("skillTitle");
    const skillDescription = get("skillDescription");

    const skillTools = get("skillTools");
    const skillExamples = get("skillExamples");
    const skillUsage = get("skillUsage");

    function displaySkill(category) {

        const details = skillDetails[category];

        if (!details) return;

        safelySetText(skillCategory, details.category);
        safelySetText(skillTitle, details.title);
        safelySetText(skillDescription, details.description);

        safelySetText(skillTools, details.tools);
        safelySetText(skillExamples, details.examples);
        safelySetText(skillUsage, details.usage);

        skillButtons.forEach(button => {

            const active = button.dataset.category === category;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    skillButtons.forEach(button => {

        button.setAttribute("aria-pressed", String(button.classList.contains("active")));

        button.addEventListener("click", () => {
            displaySkill(button.dataset.category);
        });
    });

    displaySkill("programming");


    // =====================================================
    // 14. CERTIFICATE FRAME — CPESS.PDF
    // =====================================================

    const certificateGrid = get("certificateGrid");

    if (!get("certificateStyles")) {

        const style = create("style");
        style.id = "certificateStyles";

        style.textContent = `

            .certificate-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(270px, 380px));
                gap: 30px;
                align-items: stretch;
            }

            .certificate-card {
                position: relative;
                min-height: 340px;
                display: flex;
                flex-direction: column;
                padding: 26px;
                background: #141914;
                border: 1px solid #b7ff35;
                outline: 1px solid rgba(183,255,53,.25);
                outline-offset: 6px;
                box-shadow: 0 15px 45px rgba(0,0,0,.35);
                overflow: hidden;
                transition: transform .35s ease, box-shadow .35s ease;
            }

            .certificate-card:hover {
                transform: translateY(-7px);
                box-shadow: 0 20px 55px rgba(0,0,0,.5);
            }

            .certificate-card::before {
                content: "";
                position: absolute;
                inset: 9px;
                border: 1px solid rgba(183,255,53,.24);
                pointer-events: none;
            }

            .certificate-card-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding-bottom: 15px;
                border-bottom: 1px solid rgba(183,255,53,.25);
            }

            .certificate-number {
                color: #b7ff35;
                font-family: "Courier New", monospace;
                font-size: 10px;
                font-weight: 900;
                letter-spacing: 2px;
            }

            .certificate-symbol {
                color: #b7ff35;
                font-size: 25px;
            }

            .certificate-card-content {
                flex: 1;
                padding: 30px 0;
            }

            .certificate-card-content .eyebrow {
                color: #b7ff35;
                font-family: "Courier New", monospace;
                font-size: 10px;
                letter-spacing: 2px;
            }

            .certificate-card-content h3 {
                margin: 13px 0;
                color: #f3f5ef;
                font-size: 25px;
                line-height: 1.25;
            }

            .certificate-card-content p:last-child {
                color: #929b8d;
                font-size: 13px;
                line-height: 1.8;
            }

            .certificate-card-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
                margin-top: auto;
            }

            .certificate-card-actions a {
                display: inline-flex;
                justify-content: center;
                align-items: center;
                flex: 1 1 130px;
                padding: 12px 14px;
                background: #b7ff35;
                border: 1px solid #b7ff35;
                color: #080a08;
                font-family: "Courier New", monospace;
                font-size: 10px;
                font-weight: 900;
                letter-spacing: .7px;
                text-align: center;
                transition: .25s ease;
            }

            .certificate-card-actions a:hover {
                background: transparent;
                color: #b7ff35;
                transform: translateY(-3px);
            }

            .empty-project-gallery {
                grid-column: 1 / -1;
                color: #929b8d;
                font-size: .85rem;
                line-height: 1.7;
            }

            @media (max-width: 600px) {
                .certificate-grid {
                    grid-template-columns: 1fr;
                }

                .certificate-card {
                    padding: 22px;
                }

                .certificate-card-actions {
                    flex-direction: column;
                }

                .certificate-card-actions a {
                    width: 100%;
                }
            }

        `;

        document.head.appendChild(style);
    }


    if (certificateGrid) {

        certificateGrid.innerHTML = `

            <article class="certificate-card">

                <div class="certificate-card-top">

                    <span class="certificate-number">
                        CERTIFICATE 01
                    </span>

                    <span class="certificate-symbol">✳</span>

                </div>

                <div class="certificate-card-content">

                    <p class="eyebrow">
                        ACADEMIC CERTIFICATE
                    </p>

                    <h3>CPESS Certificate</h3>

                    <p>
                        Certificate of participation and achievement.
                        View the complete document or save a copy
                        of the certificate in PDF format.
                    </p>

                </div>

                <div class="certificate-card-actions">

                    <a
                        href="CPESS.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        VIEW CERTIFICATE ↗
                    </a>

                    <a
                        href="CPESS.pdf"
                        download="CPESS.pdf"
                    >
                        DOWNLOAD PDF ↓
                    </a>

                </div>

            </article>

        `;
    }


    // =====================================================
    // 15. MOBILE NAVIGATION
    // =====================================================

    const menuToggle = get("menuToggle");
    const navLinks = get("navLinks");

    function closeMobileMenu() {

        navLinks?.classList.remove("open");

        menuToggle?.classList.remove("active");
        menuToggle?.setAttribute("aria-expanded", "false");
    }

    menuToggle?.addEventListener("click", () => {

        if (!navLinks) return;

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", event => {

        if (
            navLinks?.classList.contains("open") &&
            !navLinks.contains(event.target) &&
            !menuToggle?.contains(event.target)
        ) {
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {
            closeMobileMenu();
        }
    });


    // =====================================================
    // 16. HEADER SCROLL EFFECT
    // =====================================================

    const header = get("header");

    function updateHeader() {
        header?.classList.toggle("scrolled", window.scrollY > 40);
    }

    window.addEventListener("scroll", updateHeader, { passive: true });

    updateHeader();


    // =====================================================
    // 17. ACTIVE NAVIGATION LINKS
    // =====================================================

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-link");

    function updateActiveNavigation() {

        let currentSection = "home";
        const scrollPosition = window.scrollY + 180;

        sections.forEach(section => {

            if (scrollPosition >= section.offsetTop) {
                currentSection = section.id;
            }
        });

        navigationLinks.forEach(link => {

            const active =
                link.getAttribute("href") === "#" + currentSection;

            link.classList.toggle("active", active);
        });
    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    window.addEventListener("resize", updateActiveNavigation);

    updateActiveNavigation();


    // =====================================================
    // 18. SCROLL REVEAL ANIMATION
    // =====================================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);
                }
            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // =====================================================
    // 19. CONTACT FORM — FORMSUBMIT
    // =====================================================

    const contactForm = get("contactForm");
    const formStatus = get("formStatus");

    const submitButton = contactForm?.querySelector(
        'button[type="submit"], input[type="submit"]'
    );

    contactForm?.addEventListener("submit", async event => {

        event.preventDefault();

        const name = get("senderName")?.value.trim() || "";
        const email = get("senderEmail")?.value.trim() || "";
        const subject = get("messageSubject")?.value.trim() || "";
        const message = get("senderMessage")?.value.trim() || "";

        if (!name || !email || !subject || !message) {

            safelySetText(
                formStatus,
                "Please complete all fields before sending."
            );

            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            safelySetText(
                formStatus,
                "Please enter a valid email address."
            );

            get("senderEmail")?.focus();

            return;
        }

        const originalButtonText = submitButton
            ? (
                submitButton.tagName === "INPUT"
                    ? submitButton.value
                    : submitButton.textContent
            )
            : "SEND MESSAGE";

        if (submitButton) {

            submitButton.disabled = true;

            if (submitButton.tagName === "INPUT") {
                submitButton.value = "SENDING...";
            } else {
                submitButton.textContent = "SENDING...";
            }
        }

        safelySetText(formStatus, "Sending your message...");

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/jennylynglodo@gmail.com",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        subject,
                        message,

                        _subject: "New Portfolio Contact Message",
                        _template: "table"
                    })
                }
            );

            const result = await response.json();

            if (
                !response.ok ||
                result.success === false ||
                result.success === "false"
            ) {
                throw new Error(
                    result.message || "Message could not be sent."
                );
            }

            safelySetText(
                formStatus,
                "Thank you! Your message has been sent successfully."
            );

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            safelySetText(
                formStatus,
                "Sorry, your message could not be sent. Please try again later."
            );

        } finally {

            if (submitButton) {

                submitButton.disabled = false;

                if (submitButton.tagName === "INPUT") {
                    submitButton.value = originalButtonText;
                } else {
                    submitButton.textContent = originalButtonText;
                }
            }
        }
    });


    // =====================================================
    // 20. SMOOTH SCROLL
    // =====================================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", event => {

            const targetId = anchor.getAttribute("href");

            if (!targetId || targetId === "#") return;

            let target;

            try {
                target = document.querySelector(targetId);
            } catch (error) {
                return;
            }

            if (!target) return;

            event.preventDefault();

            closeMobileMenu();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });


    // =====================================================
    // 21. BACK TO TOP
    // =====================================================

    document.querySelectorAll(".back-top").forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    });


    // =====================================================
    // 22. INITIAL PAGE STATE
    // =====================================================

    updateHeader();
    updateActiveNavigation();

    console.log("Portfolio JavaScript initialized successfully.");

});
