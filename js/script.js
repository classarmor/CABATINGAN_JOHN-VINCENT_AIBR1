
// LOAD PORTFOLIO DATA
document.addEventListener("DOMContentLoaded", loadPortfolio);

async function loadPortfolio() {
    const loadingMessage = document.querySelector("#loading-message");
    try {
        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Unable to load portfolio data.");
        }

        const data = await response.json();
        loadingMessage.style.display = "none";

        displayHero(data.personalInfo);
        displayAbout(data.personalInfo);
        displaySkills(data.skills);
        displayProjects(data.projects);
        displayEducation(data.education);
        displayContact(data.contact);
        displaySocialLinks(data.socialLinks);
        displayFooter(data.footer);

    } catch (error) {
    console.error("Portfolio loading error:", error);

    loadingMessage.textContent =
        "Sorry, the portfolio could not be loaded. Please try again.";
}
}
function displayHero(personalInfo) {
    document.querySelector("#hero-name").textContent = personalInfo.fullName;
    document.querySelector("#hero-role").textContent = personalInfo.role;
    document.querySelector("#hero-tagline").textContent = personalInfo.tagline;

    const heroButton = document.querySelector("#hero-button");
    heroButton.textContent = personalInfo.ctaText;
    heroButton.href = personalInfo.ctaLink;

    const profileImage = document.querySelector(".hero-image img");
    profileImage.src = personalInfo.profileImage;
}

// DISPLAY ABOUT ME
function displayAbout(personalInfo) {
    const aboutSection = document.querySelector("#about");

    aboutSection.innerHTML = `
        <h2>About Me</h2>
        <p>${personalInfo.about}</p>
    `;
}

// DISPLAY SKILLS
function displaySkills(skills) {
    const skillsSection = document.querySelector("#skills");

    skillsSection.innerHTML = `
        <h2>Skills</h2>
        <div class="skills-container">
            ${skills.map(skill => `
                <article class="skill-card">
                    <h3>${skill.category}</h3>
                    <ul>
                        ${skill.items.map(item => `<li>${item}</li>`).join("")}
                    </ul>
                </article>
            `).join("")}
        </div>
    `;
}


// DISPLAY PROJECTS
function displayProjects(projects) {
    const projectsSection = document.querySelector("#projects");

    projectsSection.innerHTML = `
        <h2>Projects</h2>
        <div class="projects-container">
            ${projects.map(project => `
                <article class="project-card">
                    <img
                        src="${project.image}"
                        alt="${project.title} project screenshot"
                        class="project-image"
                    >

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <p>
                        <strong>Technologies:</strong>
                        ${project.technologies.join(", ")}
                    </p>

                    <a
                        href="${project.link}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-button"
                    >
                        View Project
                    </a>
                </article>
            `).join("")}
        </div>
    `;
}



 // DISPLAY EDUCATION

function displayEducation(education) {
    const educationSection = document.querySelector("#education");

    educationSection.innerHTML = `
        <h2>Education</h2>

        ${education.map(item => `
            <article class="education-card">
                <h3>${item.institution}</h3>
                <p><strong>${item.degree}</strong></p>
                <p>${item.year}</p>
                <p>${item.yearLevel}</p>
                <p>${item.description}</p>
            </article>
        `).join("")}
    `;
}



// DISPLAY CONTACT
function displayContact(contact) {
    const contactSection = document.querySelector("#contact");

    contactSection.innerHTML = `
        <h2>Contact</h2>
        <p>Email: <a href="mailto:${contact.email}">${contact.email}</a></p>
    `;
}
// MOBILE NAVIGATION MENU
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
// DARK/LIGHT MODE TOGGLE
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});
// BACK TO TOP BUTTON
const backToTop = document.querySelector("#back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// ACTIVE NAVIGATION HIGHLIGHTING
const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => {
            item.classList.remove("active-link");
        });

        this.classList.add("active-link");
    });
});

// DISPLAY SOCIAL LINKS
function displaySocialLinks(socialLinks) {
    const contactSection = document.querySelector("#contact");

    const socialContainer = document.createElement("div");
    socialContainer.classList.add("social-links");

    socialContainer.innerHTML = socialLinks.map(social => `
        <p>
            <a href="${social.url}" target="_blank" rel="noopener noreferrer">
                Visit ${social.name}
            </a>
        </p>
    `).join("");

    contactSection.appendChild(socialContainer);
}
// DISPLAY FOOTER
function displayFooter(footer) {
    document.querySelector("footer p").textContent = footer.copyright;
}
