// 1. Button changes content via addEventListener('click')
const messageButton = document.querySelector("#message-btn");
const statusMessage = document.querySelector("#status-message");

messageButton.addEventListener("click", () => {
    statusMessage.textContent =
    "DOM updated! Every click refreshes this live status text.";
});

// 2. Style changes on input in real time
const themeTextInput = document.querySelector("#theme-text-input");
const livePreview = document.querySelector("#live-preview");

themeTextInput.addEventListener("input", () => {
    const typedValue = themeTextInput.value.trim();
    livePreview.textContent = typedValue || "Live preview box";

    if (typedValue.length > 0) {
        livePreview.style.backgroundColor = "#e8f4fd";
        livePreview.style.borderLeft = "4px solid #2c3e50";
        livePreview.style.padding = "10px";
    } else {
        livePreview.style.backgroundColor = "transparent";
        livePreview.style.borderLeft = "none";
        livePreview.style.padding = "0";
    }
});

// 3. Dynamic list using createElement and appendChild (+ remove button)
const itemInput = document.querySelector("#item-input");
const addItemButton = document.querySelector("#add-item-btn");
const dynamicList = document.querySelector("#dynamic-list");

addItemButton.addEventListener("click", () => {
    const itemText = itemInput.value.trim();
    if (!itemText) return;

    const listItem = document.createElement("li");
    listItem.textContent = itemText + " ";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
        listItem.remove();
    });

    listItem.appendChild(removeButton);
    dynamicList.appendChild(listItem);

    itemInput.value = "";
    itemInput.focus();
});

// ==========================================
// 4. CONTACT FORM VALIDATION
// ==========================================
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

const fields = [
    { id: "name", message: "Please enter your name." },
    { id: "email", message: "Please enter your email address.", invalidMessage: "Please enter a valid email address (it must contain @)." },
    { id: "subject", message: "Please enter a subject." },
    { id: "message", message: "Please enter a message." },
];

function showError(input, text) {
    document.querySelector("#" + input.id + "-error").textContent = text;
    input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
    document.querySelector("#" + input.id + "-error").textContent = "";
    input.removeAttribute("aria-invalid");
}

// Returns true when the field is valid; otherwise shows an error and returns false
function validateField(field) {
    const input = document.querySelector("#" + field.id);
    const value = input.value.trim();

    // Empty required field check
    if (value === "") {
        showError(input, field.message);
        return false;
    }

    // Format check: email must look like name@site.com
    if (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        showError(input, field.invalidMessage);
        return false;
    }

    clearError(input);
    return true;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";

    let firstInvalid = null;
    fields.forEach((field) => {
        const ok = validateField(field);
        if (!ok && !firstInvalid) {
            firstInvalid = document.querySelector("#" + field.id);
        }
    });

    if (firstInvalid) {
        firstInvalid.focus(); // sends keyboard users to the first problem
        return;
    }

    formStatus.textContent = "Thanks! Your message was submitted.";
    form.reset();
});

fields.forEach((field) => {
    const input = document.querySelector("#" + field.id);

    // Clear the error automatically as soon as the user starts correcting the field
    input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
            clearError(input);
        }
    });

    // Re-check the format when the user leaves a field that has text in it
    input.addEventListener("blur", () => {
        if (input.value.trim() !== "") {
            validateField(field);
        }
    });
});

// ==========================================
// 5. BONUS: fetch() a free public API (GitHub)
// ==========================================
const githubCard = document.querySelector("#github-card");

async function loadGitHubProfile(username) {
    githubCard.textContent = "Loading profile...";

    try {
        const response = await fetch("https://api.github.com/users/" + username);

        // response.ok is false for 404, 403 (rate limit), 500, etc.
        if (!response.ok) {
            throw new Error("GitHub responded with status " + response.status);
        }

        const data = await response.json();

        githubCard.textContent = "";

        const avatar = document.createElement("img");
        avatar.src = data.avatar_url;
        avatar.alt = "GitHub avatar for " + data.login;
        avatar.width = 80;
        avatar.height = 80;

        const info = document.createElement("p");
        info.textContent = (data.name || data.login) + " | " + data.public_repos + " public repositories";

        const link = document.createElement("a");
        link.href = data.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View GitHub profile";

        githubCard.append(avatar, info, link);
    } catch (error) {
        // Error handling: show a friendly message instead of a broken page
        githubCard.textContent = "Could not load the GitHub profile right now. Please try again later.";
        console.error(error);
    }
}

loadGitHubProfile("leif23");
