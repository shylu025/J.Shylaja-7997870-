function Event(name, seats) {
    this.name = name;
    this.seats = seats;
}

Event.prototype.checkAvailability = function() {
    return this.seats > 0;
};

let event1 = new Event("Music Fest", 50);

console.log(event1.checkAvailability());

Object.entries(event1).forEach(item => {
    console.log(item[0], item[1]);
});