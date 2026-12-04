
// VIKAS WEBSITE - JAVASCRIPT

// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a link
mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Event registration elements
const eventSelect = document.getElementById("event-select");
const teamCount = document.getElementById("team-count");
const teammateInputs = document.getElementById("teammate-inputs");
const teamFields = document.getElementById("team-fields");
const individualNote = document.getElementById("individual-note");

const workshopName = "Prompt Engineering Workshop";

// Create team member input fields
function renderTeammates() {
    teammateInputs.innerHTML = "";

    const count = Number(teamCount.value);

    for (let i = 2; i <= count; i++) {
        const label = document.createElement("label");
        label.textContent = `Team member ${i} name`;
        label.htmlFor = `teammate-${i}`;

        const input = document.createElement("input");
        input.type = "text";
        input.id = `teammate-${i}`;
        input.name = `teammate${i}`;
        input.placeholder = `Enter member ${i} name`;
        input.required = true;

        teammateInputs.appendChild(label);
        teammateInputs.appendChild(input);
    }
}

// Individual workshop registration
function updateRegistrationMode() {
    const isWorkshop = eventSelect.value === workshopName;

    teamFields.hidden = isWorkshop;
    individualNote.hidden = !isWorkshop;

    if (isWorkshop) {
        teamCount.value = "1";
        teammateInputs.innerHTML = "";
    } else {
        renderTeammates();
    }
}

teamCount.addEventListener("change", renderTeammates);
eventSelect.addEventListener("change", updateRegistrationMode);

renderTeammates();

// Connect event registration buttons
document.querySelectorAll(".register-event").forEach(button => {
    button.addEventListener("click", () => {
        eventSelect.value = button.dataset.event;

        updateRegistrationMode();

        document.getElementById("register").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Registration form submission
document.getElementById("registration-form")
.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!this.reportValidity()) return;

    const selectedEvent = eventSelect.value;
    const isWorkshop = selectedEvent === workshopName;

    const registration = {
        event: selectedEvent,
        participantName:
            document.getElementById("participant-name").value.trim(),

        college:
            document.getElementById("college").value.trim(),

        teamMembers: isWorkshop ? [] : [
            document.getElementById("participant-name").value.trim(),
            ...Array.from(
                teammateInputs.querySelectorAll("input")
            ).map(input => input.value.trim())
        ],

        submittedAt: new Date().toISOString()
    };

    const saved = JSON.parse(
        localStorage.getItem("vikasRegistrations") || "[]"
    );

    saved.push(registration);

    localStorage.setItem(
        "vikasRegistrations",
        JSON.stringify(saved)
    );

    document.getElementById("form-status").textContent =
        "Registration saved successfully in this browser!";

    this.reset();
    renderTeammates();
    updateRegistrationMode();
});

// Scroll animations
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Current year
document.getElementById("year").textContent =
    new Date().getFullYear();
