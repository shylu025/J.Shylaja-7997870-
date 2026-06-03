document.getElementById("registerForm")

.addEventListener("submit", function(event){

    event.preventDefault();

    let name = this.elements["name"].value;
    let email = this.elements["email"].value;
    let selectedEvent = this.elements["event"].value;

    if(name === "" || email === ""){
        document.getElementById("error").innerHTML =
        "Please fill all fields";
    }
    else{
        document.getElementById("error").innerHTML =
        "Registered for " + selectedEvent;
    }

});