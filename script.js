function showMessage() {

    const message = document.getElementById("message");

    message.innerHTML =
        "HTTP Server is responding successfully!";

    message.style.color = "green";
    message.style.fontWeight = "bold";
}