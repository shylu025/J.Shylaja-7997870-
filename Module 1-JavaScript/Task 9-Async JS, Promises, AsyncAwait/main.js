// Using then() and catch()

fetch("https://jsonplaceholder.typicode.com/posts")

.then(response => response.json())

.then(data => {
    console.log(data);
})

.catch(error => {
    console.log(error);
});

// Using async/await

async function getEvents() {

    try {

        document.getElementById("loading").innerHTML = "Loading Events...";

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        let data = await response.json();

        console.log(data);

        document.getElementById("loading").innerHTML = "Events Loaded";

    } catch(error) {

        console.log(error);
    }
}

getEvents();