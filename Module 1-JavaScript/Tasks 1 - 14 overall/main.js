/* Task 1 */
console.log("Welcome to the Community Portal");
window.onload = function(){
    alert("Page Loaded");
};
/* Task 2 */
const eventName = "Music Fest";
const eventDate = "10-06-2026";
let seats = 50;
console.log(`${eventName} on ${eventDate}`);
seats--;
console.log("Seats Left:", seats);
/* Task 3 */
let eventList = [
    {name:"Music", seats:10},
    {name:"Dance", seats:0}
];
eventList.forEach(event=>{
    if(event.seats>0)
        console.log(event.name);
    else
        console.log(event.name+" Full");
});
try{
    let availableSeats=0;
    if(availableSeats<=0)
        throw "No Seats Available";
}catch(error){
    console.log(error);
}
/* Task 4 */
function addEvent(name){
    console.log("Added:",name);
}
function registerUser(user){
    console.log(user+" Registered");
}
function filterEventsByCategory(events,callback){
    return callback(events);
}
function registrationCounter(){
    let count=0;
    return function(){
        count++;
        return count;
    };
}
let total=registrationCounter();
console.log(total());
/* Task 5 */
function Event(name,seats){
    this.name=name;
    this.seats=seats;
}
Event.prototype.checkAvailability=function(){
    return this.seats>0;
};
let e1=new Event("Music",20);
console.log(e1.checkAvailability());
console.log(Object.entries(e1));
/* Task 6 */
let events=[];
events.push("Music");
events.push("Workshop");
console.log(events);
let musicEvents=
events.filter(
e=>e==="Music"
);
console.log(musicEvents);
console.log(
events.map(
e=>"Workshop on "+e
)
);
/* Task 7 */
let container=
document.querySelector("#events");
let card=
document.createElement("div");
card.innerHTML="Music Event";
container.appendChild(card);
function register(){
    card.innerHTML=
    "Registered Successfully";
}
function cancel(){
    card.innerHTML=
    "Registration Cancelled";
}
/* Task 8 */
function filterCategory(){
    console.log("Category Changed");
}
function searchEvent(){
    console.log("Searching...");
}
/* Task 9 */
fetch(
"https://jsonplaceholder.typicode.com/posts"
)
.then(response=>response.json())
.then(data=>{
    console.log(data);
})
.catch(error=>{
    console.log(error);
});
async function getEvents(){
    try{
        document.getElementById("loading")
        .innerHTML="Loading Events...";
        let response=
        await fetch(
        "https://jsonplaceholder.typicode.com/posts"
        );
        let data=
        await response.json();
        console.log(data);
        document.getElementById("loading")
        .innerHTML="Events Loaded";
    }
    catch(error){
        console.log(error);
    }
}
getEvents();
/* Task 10 */
const eventObj={
    name:"Music",
    date:"10-06-2026"
};
const {name,date}=eventObj;
console.log(name,date);
let clonedEvents=[...events];
/* Task 11 */
document
.getElementById("registerForm")
.addEventListener("submit",
function(event){
event.preventDefault();
let name=
this.elements["name"].value;
let email=
this.elements["email"].value;
let selectedEvent=
this.elements["event"].value;
if(name==="" || email===""){
document.getElementById("error")
.innerHTML=
"Fill all fields";
}
else{
document.getElementById("error")
.innerHTML=
"Registered for "+
selectedEvent;
}
});
/* Task 12 */
function sendData(){
document.getElementById("message")
.innerHTML=
"Submitting...";

setTimeout(()=>{
fetch(
"https://jsonplaceholder.typicode.com/posts",
{
method:"POST",
headers:{
"Content-Type":
"application/json"
},
body:JSON.stringify({
name:"John",
event:"Music"
})
}
)
.then(response=>{
if(response.ok){
document.getElementById("message")
.innerHTML=
"Registration Successful";
}
else{
document.getElementById("message")
.innerHTML=
"Registration Failed";
}
})
.catch(()=>{
document.getElementById("message")
.innerHTML=
"Error";
});
},2000);
}
/* Task 13 */
function debugTest(){
console.log(
"Form Submission Started"
);
let user="John";
debugger;
console.log(user);
}
/* Task 14 */
$("#registerBtn").click(function(){
$("#card").fadeOut(1000);
$("#card").fadeIn(1000);
});