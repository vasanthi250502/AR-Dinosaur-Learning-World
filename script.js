
const API_URL = "http://localhost:8080/api/dinosaurs";

let dinosaurs = [];

async function loadDinosaurs() {
    const grid = document.getElementById("dinosaurGrid");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to get dinosaur information");
        }

        const data = await response.json();

        dinosaurs = data.map(dinosaur => ({
            ...dinosaur,
            model: "assets/models/" + dinosaur.model
        }));

        createDinosaurCards();

    } catch (error) {
        console.error("Backend connection error:", error);

        if (grid) {
            grid.innerHTML =
                "<p>Unable to connect to Java backend. Please check whether the server is running.</p>";
        }
    }
}

function showDinosaurDetails(dinosaur) {

    const detailsSection =
        document.getElementById("detailsSection");

    const viewer =
        document.getElementById("dinosaurViewer");

    document.getElementById("dinosaurName").textContent =
        dinosaur.name;

    document.getElementById("food").textContent =
        dinosaur.food;

    document.getElementById("habitat").textContent =
        dinosaur.habitat;

    document.getElementById("period").textContent =
        dinosaur.period;

    document.getElementById("length").textContent =
        dinosaur.length;

    document.getElementById("feature").textContent =
        dinosaur.feature;

    viewer.src = dinosaur.model;

    detailsSection.hidden = false;

    detailsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    localStorage.setItem(
        "selectedDinosaur",
        dinosaur.id
    );
}

function createDinosaurCards() {

    const grid =
        document.getElementById("dinosaurGrid");

    if (!grid) return;

    grid.innerHTML = "";

    dinosaurs.forEach((dinosaur) => {

        const card = document.createElement("article");
        card.className = "dinosaur-card";

        const heading = document.createElement("h3");
        heading.textContent = dinosaur.name;

        const viewer = document.createElement("model-viewer");
        viewer.className = "card-model";
        viewer.src = dinosaur.model;
        viewer.alt = dinosaur.name + " 3D model";

        viewer.setAttribute("camera-controls", "");
        viewer.setAttribute("auto-rotate", "");
        viewer.setAttribute("shadow-intensity", "1");

        const food = document.createElement("p");
        food.textContent = dinosaur.food;

        const button = document.createElement("button");
        button.textContent = "Explore Dinosaur";

        button.addEventListener("click", () => {
            showDinosaurDetails(dinosaur);
        });

        card.appendChild(heading);
        card.appendChild(viewer);
        card.appendChild(food);
        card.appendChild(button);

        grid.appendChild(card);
    });
}

function setupHomePage() {

    const backButton =
        document.getElementById("backButton");

    if (backButton) {
        backButton.addEventListener("click", () => {

            document.getElementById("detailsSection").hidden = true;

            document.getElementById("dinosaurGrid").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    const arButton =
        document.getElementById("viewARButton");

    if (arButton) {
        arButton.addEventListener("click", () => {

            const selectedId =
                localStorage.getItem("selectedDinosaur");

            const selected =
                dinosaurs.find(d => d.id === selectedId);

            if (selected) {
                window.location.href = "ar.html";
            } else {
                alert("Please select a dinosaur first!");
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {

    setupHomePage();

    loadDinosaurs();

});
