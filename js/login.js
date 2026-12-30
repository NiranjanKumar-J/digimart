
const loginForm =
    document.querySelector("form");

const email =
    document.getElementById("email");

const password =
    document.getElementById("password");

const remember =
    document.getElementById("remember");

loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();
        const savedUser =
            DigiMartDemoAuth.readUser();
        if (!savedUser || !savedUser.passwordHash || !Array.isArray(savedUser.salt)) {

            alert(
                "No demo account found (old accounts must register again).\nPlease register first."
            );

            return;

        }


        const enteredEmail =
            email.value.trim().toLowerCase();

        if (!window.crypto?.subtle) {
            alert("Open the demo on HTTPS or localhost.");
            return;
        }
        const enteredPasswordHash = await DigiMartDemoAuth.hash(password.value, savedUser.salt);
        if (
            enteredEmail !== savedUser.email ||
            enteredPasswordHash !== savedUser.passwordHash
        ) {

            alert(
                "Invalid email or password."
            );

            return;

        }

        localStorage.setItem(
            "digimartLoggedIn",
            "true"
        );
        if (remember.checked) {

            localStorage.setItem(
                "digimartRemember",
                "true"
            );

        } else {

            localStorage.removeItem(
                "digimartRemember"
            );

        }


        alert(
            "Login successful! Welcome to DigiMart."
        );


        window.location.href =
            "index.html";

    }
);