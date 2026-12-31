const form = document.getElementById("resumeForm");
const message = document.getElementById("message");

const fields = [
    "name",
    "title",
    "email",
    "phone",
    "address",
    "objective",
    "skills",
    "education",
    "projects",
    "experience",
    "color"
];

const $ = id => document.getElementById(id);
const value = id => $(id).value.trim();

// Display list items in the resume preview
function fillList(field, listId, separator) {
    const list = $(listId);

    const items = value(field)
        .split(separator)
        .map(s => s.trim())
        .filter(Boolean);

    list.innerHTML = "";

    items.forEach(text => {
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
    });

    toggle(field, items.length > 0);
}

// Show or hide sections
function toggle(section, show) {
    document.querySelector(
        `[data-section="${section}"]`
    ).classList.toggle("hidden", !show);
}

// Update resume preview
function updatePreview() {

    $("pName").textContent = value("name") || "Your Name";

    $("pTitle").textContent = value("title");

    $("pContact").textContent =
        [
            value("email"),
            value("phone"),
            value("address")
        ].filter(Boolean).join(" | ");

    $("pObjective").textContent = value("objective");

    toggle("objective", value("objective") !== "");

    fillList("skills", "pSkills", ",");

    fillList("education", "pEducation", "\n");

    fillList("projects", "pProjects", "\n");

    fillList("experience", "pExperience", "\n");

    document.documentElement.style.setProperty(
        "--theme",
        $("color").value
    );
}

// Validate required fields
function validate() {

    const rules = [
        [
            "name",
            /^[A-Za-z][A-Za-z .]*$/,
            "Enter a valid name (letters only)."
        ],
        [
            "email",
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Enter a valid email address."
        ],
        [
            "phone",
            /^\d{10}$/,
            "Phone number must have 10 digits."
        ]
    ];

    const errors = [];

    rules.forEach(([id, pattern, text]) => {

        const ok = pattern.test(value(id));

        $(id).classList.toggle("invalid", !ok);

        if (!ok) {
            errors.push(text);
        }
    });

    message.textContent = errors.join(" ");

    return errors.length === 0;
}

// Save resume details
function save() {

    const data = {};

    fields.forEach(id => {
        data[id] = $(id).value;
    });

    try {
        localStorage.setItem(
            "resumeData",
            JSON.stringify(data)
        );
    } catch (e) {}
}

// Load saved resume details
function load() {

    try {
        const data = JSON.parse(
            localStorage.getItem("resumeData")
        ) || {};

        fields.forEach(id => {
            if (data[id]) {
                $(id).value = data[id];
            }
        });

    } catch (e) {}
}

// Update preview and save while typing
form.addEventListener("input", () => {

    updatePreview();

    save();

});

// Generate resume button
form.addEventListener("submit", event => {

    event.preventDefault();

    if (validate()) {

        updatePreview();

        save();

        message.textContent = "";

        $("preview").scrollIntoView({
            behavior: "smooth"
        });
    }
});

// Download / Print PDF button
$("printBtn").addEventListener("click", () => {

    if (validate()) {
        window.print();
    }

});

// Clear button
$("clearBtn").addEventListener("click", () => {

    form.reset();

    try {
        localStorage.removeItem("resumeData");
    } catch (e) {}

    message.textContent = "";

    document.querySelectorAll(".invalid").forEach(el => {
        el.classList.remove("invalid");
    });

    updatePreview();

});

// Load saved data when the page opens
load();

updatePreview();