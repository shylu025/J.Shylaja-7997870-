let container = document.querySelector("#events");

let card = document.createElement("div");

card.textContent = "Music Event";

container.appendChild(card);

function registerEvent() {
    card.textContent = "Registered for Music Event";
}

function cancelEvent() {
    card.textContent = "Registration Cancelled";
}