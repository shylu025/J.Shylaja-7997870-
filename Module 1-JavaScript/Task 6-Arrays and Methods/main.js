let events = [];

events.push("Music");
events.push("Workshop");
events.push("Music");

console.log(events);

let musicEvents = events.filter(
    event => event === "Music"
);

console.log(musicEvents);

let displayCards = events.map(
    event => "Workshop on " + event
);

console.log(displayCards);