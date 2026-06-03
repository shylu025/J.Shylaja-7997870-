function registerUser(){

    document.getElementById("message").innerHTML =
    "Submitting...";

    setTimeout(() => {

        fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: "John",
                event: "Music"
            })
        })

        .then(response => {

            if(response.ok){
                document.getElementById("message").innerHTML =
                "Registration Successful";
            }
            else{
                document.getElementById("message").innerHTML =
                "Registration Failed";
            }

        })

        .catch(() => {

            document.getElementById("message").innerHTML =
            "Error Occurred";

        });

    }, 2000);

}