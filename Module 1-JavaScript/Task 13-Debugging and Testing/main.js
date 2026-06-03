function submitForm(){

    console.log("Form Submission Started");

    let name = "John";

    debugger;   // Breakpoint

    console.log("User Name:", name);

    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify({
            name: name
        })
    })

    .then(response => response.json())

    .then(data => {
        console.log("Payload:", data);
    })

    .catch(error => {
        console.log(error);
    });

}