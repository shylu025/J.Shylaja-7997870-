function addEvent(name){
    console.log("Event Added: " + name);
}
function registerUser(user){
    console.log(user + " Registered");
}
function filterEventsByCategory(events, callback){
    return callback(events);
}
// Closure
function registrationCounter(){
    let count = 0;
    return function(){
        count++;
        return count;
    };
}
let total = registrationCounter();
console.log(total());
console.log(total());
// Callback Function
let events = ["Music","Dance","Sports"];
let result = filterEventsByCategory(
events,
function(data){
    return data.filter(
        event => event === "Music"
    );
}
);

console.log(result);