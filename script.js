// LOGIN VALIDATION
function loginValidate() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (email === "") {
        alert("Please enter email");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be minimum 6 characters");
        return false;
    }

    alert(" Login Successful!");
    return true;
}


// SIGNUP VALIDATION
function signupValidate() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name === "") {
        alert("Name is required");
        return false;
    }

    if (email === "") {
        alert("Email is required");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return false;
    }

    alert(" Signup Successful!");
    return true;
}
