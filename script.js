// Dark Mode Toggle
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {
        result.style.color = "red";
        result.innerHTML = "Please fill in all fields.";
        return;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        result.style.color = "red";
        result.innerHTML = "Please enter a valid email address.";
        return;
    }

    result.style.color = "green";
    result.innerHTML = "✅ Message sent successfully!";

    // Clear the form
    document.getElementById("contactForm").reset();
});