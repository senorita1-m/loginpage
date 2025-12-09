const form = document.getElementById("loginForm");
form.addEventListener("submit", function(e){
    e.preventDefault(); // prevent page reload
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "Riya" && password === "1234"){
        alert("Login Successful!");
        document.getElementById("message").textContent = "";
    } else {
        document.getElementById("message").textContent = "Invalid Username or Password";
    }
});