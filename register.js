function registerUser(){

    let username =
    document.getElementById("username").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    alert(
        "Registration Successful\n\n" +
        "Username: " + username +
        "\nEmail: " + email
    );
}