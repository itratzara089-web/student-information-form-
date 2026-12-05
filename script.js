// Connect the form and CAPTCHA refresh button to their functions
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("myForm").addEventListener("submit", function(event) {
        event.preventDefault();
        validateForm();
    });

    document.querySelector(".refresh-btn").addEventListener("click", generateCaptcha);
});

// Generate a random CAPTCHA
let captchaCode = "";

function generateCaptcha() {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    captchaCode = "";

    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        captchaCode += characters[randomIndex];
    }

    document.getElementById("captcha").innerText = captchaCode;
    document.getElementById("captchaInput").value = "";
    document.getElementById("captchaError").style.display = "none";
}

// Validate the registration form
function validateForm() {
    document.querySelectorAll(".error").forEach(function(error) {
        error.style.display = "none";
    });

    document.getElementById("summary").style.display = "none";

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const email = document.getElementById("email").value.trim();
    const dept = document.getElementById("department").value;
    const sem = document.getElementById("semester").value;
    const enteredCaptcha = document.getElementById("captchaInput")
        .value.trim().toUpperCase();

    let isValid = true;

    if (name === "") {
        document.getElementById("nameError").style.display = "block";
        isValid = false;
    }

    if (roll === "") {
        document.getElementById("rollError").style.display = "block";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").style.display = "block";
        isValid = false;
    }

    if (dept === "") {
        document.getElementById("deptError").style.display = "block";
        isValid = false;
    }

    if (sem === "") {
        document.getElementById("semError").style.display = "block";
        isValid = false;
    }

    if (enteredCaptcha === "" || enteredCaptcha !== captchaCode) {
        document.getElementById("captchaError").style.display = "block";
        generateCaptcha();
        isValid = false;
    }

    if (!isValid) {
        return false;
    }

    document.getElementById("showName").innerText = name;
    document.getElementById("showRoll").innerText = roll;
    document.getElementById("showEmail").innerText = email;
    document.getElementById("showDept").innerText = dept;
    document.getElementById("showSem").innerText = sem;
    document.getElementById("summary").style.display = "block";

    generateCaptcha();
    return false;
}

// Generate CAPTCHA when the page loads
generateCaptcha();
