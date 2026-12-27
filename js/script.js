
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


// PROJECT FILTERS

const projectCards = document.querySelectorAll(".project-card");
const projectsContainer = document.querySelector(".projects-grid");

if (projectsContainer && projectCards.length > 0) {
    const categories = new Set();

    projectCards.forEach(function (card) {
        card.dataset.category.split(" ").forEach(function (category) {
            categories.add(category);
        });
    });

    const filterContainer = document.createElement("div");
    filterContainer.classList.add("project-filters");

    const allButton = document.createElement("button");
    allButton.textContent = "All";
    allButton.classList.add("filter-btn", "active");
    allButton.dataset.filter = "all";
    filterContainer.appendChild(allButton);

    categories.forEach(function (category) {
        const button = document.createElement("button");
        button.textContent = category.toUpperCase();
        button.classList.add("filter-btn");
        button.dataset.filter = category;
        filterContainer.appendChild(button);
    });

    projectsContainer.parentNode.insertBefore(
        filterContainer,
        projectsContainer
    );

    filterContainer.querySelectorAll(".filter-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedFilter = button.dataset.filter;

            filterContainer.querySelectorAll(".filter-btn").forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            projectCards.forEach(function (card) {
                const cardCategories = card.dataset.category.split(" ");

                if (
                    selectedFilter === "all" ||
                    cardCategories.includes(selectedFilter)
                ) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}


// BACK TO TOP

const backToTop = document.querySelector("#back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            navigationLinks.forEach(function (link) {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                '.nav-links a[href="#' + entry.target.id + '"]'
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }
    });
}, {
    threshold: 0.3
});

sections.forEach(function (section) {
    observer.observe(section);
});

// SCROLL REVEAL
const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".section-title, .card").forEach(function (item) {
    item.classList.add("reveal");
    revealObserver.observe(item);
});

