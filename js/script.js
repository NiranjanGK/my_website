document.addEventListener("DOMContentLoaded", function() {
    
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields.");
                return;
            }

            console.log("Form Submitted", { name, email, message });
            
            alert("Thank you, " + name + "! Your message has been sent (simulated).");
            
            contactForm.reset();
        });
    }
});