const header = document.querySelector(".header");
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const backTop = document.querySelector(".back-top");
const year = document.getElementById("year");
const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalGallery = document.getElementById("modalGallery");

const categoryImageMap = {
    hardware: [
        "pics/hardware/a1ef6c0f-e380-46d1-8c7a-8a3e8fc497b0.jpg"
    ],
    photoshop: [
        "pics/photoshop/05b847d8-83c9-4ddc-984a-647d1da7fc3f.jpg",
        "pics/photoshop/Screenshot_28-8-2026_165448_drive.google.com.jpeg",
        "pics/photoshop/Screenshot_28-8-2026_165556_drive.google.com.jpeg",
        "pics/photoshop/Screenshot_28-8-2026_165650_drive.google.com.jpeg",
        "pics/photoshop/Screenshot_28-8-2026_165731_drive.google.com.jpeg",
        "pics/photoshop/Screenshot_28-8-2026_16583_drive.google.com.jpeg",
        "pics/photoshop/Screenshot_28-8-2026_165844_drive.google.com.jpeg"
    ],
    "sketchup-project": [
        "pics/sketchup/44006a0f-2dfa-4f80-a658-d87707ebae10.jpg",
        "pics/sketchup/82af3e20-132e-4ae0-a519-be34e6ff1071.jpg",
        "pics/sketchup/8b63b76a-5c25-4639-9dae-272ad6c03751.jpg",
        "pics/sketchup/8d9eae7f-bffe-4145-b7dd-6cccefac3b8e.jpg",
        "pics/sketchup/b27b5dd5-4e92-49bd-9e83-42283bdc7d3f.jpg",
        "pics/sketchup/baf3a87b-ad34-435f-83c9-eea6c521b1c8.jpg",
        "pics/sketchup/e1b26ff3-fb0f-42cb-a18f-cfa538152b4e.jpg",
        "pics/sketchup/e62e285e-fb17-49bc-bdd5-8cc2d9a5e257.jpg",
        "pics/sketchup/f5576039-9e3c-4ba1-84ed-82e48d69f4f9.jpg"
    ]
};

const categoryLabels = {
    hardware: "Hardware",
    photoshop: "Photoshop",
    "sketchup-project": "SketchUp Project"
};

// Current year
year.textContent = new Date().getFullYear();

function closeProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

function openProjectModal(category) {
    const images = categoryImageMap[category] || [];
    const title = categoryLabels[category] || "Project Gallery";

    modalTitle.textContent = title;
    modalGallery.innerHTML = images.map((image, index) => {
        return `
            <figure class="modal-img">
                <img src="${image}" alt="${title} project image ${index + 1}">
            </figure>
        `;
    }).join("");

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

// Project modal controls
const viewCategoryButtons = document.querySelectorAll(".view-category-btn");
viewCategoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        openProjectModal(button.dataset.category);
    });
});

document.querySelector("[data-close-modal='true']").addEventListener("click", closeProjectModal);
document.querySelector(".modal-close").addEventListener("click", closeProjectModal);
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && projectModal.classList.contains("open")) {
        closeProjectModal();
    }
});

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Header + active navigation + back-to-top
window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
    backTop.classList.toggle("show", window.scrollY > 600);

    const sections = document.querySelectorAll("section[id]");
    let current = "";

    sections.forEach(section => {
        const top = section.offsetTop - 130;

        if (window.scrollY >= top) {
            current = section.id;
        }
    });

    document.querySelectorAll(".nav a").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });
});

// Back to top
backTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Scroll reveal animations
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

        projectCards.forEach(card => {
            const matches = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hidden", !matches);
        });
    });
});

// Interactive 3D cards
document
    .querySelectorAll(".skill-card, .hobby-card, .project-card")
    .forEach(card => {

        card.addEventListener("mousemove", event => {
            if (window.innerWidth < 700) return;

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX =
                ((y / rect.height) - 0.5) * -3;

            const rotateY =
                ((x / rect.width) - 0.5) * 3;

            card.style.transform =
                `translateY(-7px)
                 perspective(700px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });