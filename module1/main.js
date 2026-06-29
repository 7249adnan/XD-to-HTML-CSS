const { Text } = require("scenegraph");
const { editDocument } = require("application");

// 🔹 Generate HTML from node
function generateHTML(node) {
    if (node instanceof Text) {
        return `<p>${node.text}</p>`;
    }

    return `<div style="width:${node.width}px;height:${node.height}px;"></div>`;
}

// 🔹 Main export function
function exportCode(selection) {
    let html = "";

    selection.items.forEach(item => {
        html += generateHTML(item);
    });

    console.log("Generated HTML:\n", html);
}

// 🔹 Create panel UI
function create() {
    const panel = document.createElement("div");

    panel.innerHTML = `
        <style>
            button {
                width: 100%;
                padding: 10px;
                font-size: 14px;
            }
        </style>
        <button id="exportBtn">Export HTML</button>
    `;

    // Button click event
    panel.querySelector("#exportBtn").addEventListener("click", () => {
        editDocument({ editLabel: "Export HTML" }, (selection) => {
            exportCode(selection);
        });
    });

    return panel;
}

// 🔹 Panel lifecycle
function show(event) {
    if (!event.node.firstChild) {
        event.node.appendChild(create());
    }
}

function update(selection) {}
function hide(event) {}

// 🔹 Export panel
module.exports = {
    panels: {
        panel: {
            show,
            hide,
            update
        }
    }
};