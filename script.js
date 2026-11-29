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
