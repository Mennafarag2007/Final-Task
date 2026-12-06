
let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    alert("Welcome " + name + "! Your Registration Is Successful.");

    document.getElementById("message").innerHTML =
        "Thank You For Registering, " + name + "!";

});