export const login = () => {
    let username = prompt("Username: ");
    let pass = prompt("Password: ");
    if (username == "Jacob" && pass == "123456") {
        alert("welcome");
    } else {
        alert("invalid");
    }
}

export const Signup = () => {
    let username = prompt("Username: ");
    let pass = prompt("Password: ");
    if (username && pass ) {
        alert("Successfully Signup");
    } else {
        alert("invalid signup");
    }
}

export const forgotpassword = () => {
    let email = prompt("Username: ");
    if (email) {
        alert("reset password");
    } else {
        alert("invalid email");
    }
}