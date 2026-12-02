
// =====================================
// THEME SWITCH FUNCTIONALITY
// =====================================

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const themeLabel = document.querySelector("#theme-label");

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;

    const isDark = theme === "dark";

    themeIcon.textContent = isDark ? "☀️" : "🌙";
    themeLabel.textContent = isDark ? "Light mode" : "Dark mode";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );

    themeToggle.setAttribute("aria-pressed", String(isDark));

    localStorage.setItem("theme", theme);
}

// Load saved theme (default: light)
const savedTheme = localStorage.getItem("theme") || "light";

applyTheme(savedTheme);

// Toggle theme when clicked
themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
});


// =====================================
// FORM VALIDATION
// =====================================

const form = document.querySelector("#contact-form");
const summary = document.querySelector("#error-summary");
const errorList = document.querySelector("#error-list");
const successMessage = document.querySelector("#success-message");

const fields = [
    { name: "name", label: "Full name", message: "Enter at least 2 characters." },
    { name: "email", label: "Email address", message: "Enter a valid email address." },
    { name: "subject", label: "Subject", message: "Choose a subject." },
    { name: "message", label: "Message", message: "Enter a message of at least 10 characters." }
];

function getField(name) {
    return form.elements.namedItem(name);
}

function validateField(config) {
    const field = getField(config.name);
    const value = field.value.trim();
    let message = "";

    if (field.required && value.length === 0) {
        message = "This field is required.";
    } else if (config.name === "name" && value.length < 2) {
        message = config.message;
    } else if (config.name === "email" && !field.validity.valid) {
        message = config.message;
    } else if (
        config.name === "message" &&
        (value.length < 10 || value.length > 1000)
    ) {
        message = config.message;
    }

    return { field, message, config };
}

function renderFieldError(result) {
    const errorElement = document.getElementById(
        `${result.config.name}-error`
    );

    errorElement.textContent = result.message;

    result.field.setAttribute(
        "aria-invalid",
        String(Boolean(result.message))
    );
}

function clearSummary() {
    errorList.replaceChildren();
    summary.hidden = true;
}

function renderSummary(errors) {
    errorList.replaceChildren();

    for (const error of errors) {
        const item = document.createElement("li");
        const link = document.createElement("a");

        link.href = `#${error.config.name}`;
        link.textContent = `${error.config.label}: ${error.message}`;

        item.append(link);
        errorList.append(item);
    }

    summary.hidden = errors.length === 0;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    successMessage.hidden = true;

    const results = fields.map(validateField);

    results.forEach(renderFieldError);

    const errors = results.filter((result) => result.message);

    renderSummary(errors);

    if (errors.length > 0) {
        summary.focus();
        return;
    }

    //form.reset();

    results.forEach((result) => {
        result.field.removeAttribute("aria-invalid");

        document.getElementById(
            `${result.config.name}-error`
        ).textContent = "";
    });

    clearSummary();

    successMessage.hidden = false;
});

form.addEventListener("input", (event) => {
    const config = fields.find(
        (field) => field.name === event.target.name
    );

    if (!config) return;

    renderFieldError(validateField(config));

    successMessage.hidden = true;
});

form.addEventListener("change", (event) => {
    const config = fields.find(
        (field) => field.name === event.target.name
    );

    if (config) {
        renderFieldError(validateField(config));
    }
});

const clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", () => {
    form.reset();

    fields.forEach((config) => {
        const field = getField(config.name);

        field.removeAttribute("aria-invalid");

        document.getElementById(
            `${config.name}-error`
        ).textContent = "";
    });

    clearSummary();
    successMessage.hidden = true;
});