// let and const

const eventName = "Music Fest";

let seats = 50;

// Default Parameter

function registerUser(name = "Guest") {
    console.log(name);
}

registerUser();

// Destructuring

const event = {
    name: "Music Fest",
    date: "10-06-2026"
};

const {name, date} = event;

console.log(name);
console.log(date);

// Spread Operator

let events = ["Music", "Dance", "Sports"];

let clonedEvents = [...events];

let musicEvents = clonedEvents.filter(
    event => event === "Music"
);

console.log(musicEvents);