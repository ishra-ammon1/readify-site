const form = document.getElementById("feedbackForm");
const messageBox = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const feedback = {
        name: name.value.trim(),
        email: email.value.trim(),
        message: message.value.trim()
    };

    if (!feedback.name || !feedback.email || !feedback.message) {
        messageBox.textContent = "Please fill in all fields.";
        return;
    }

    const stored = JSON.parse(localStorage.getItem("feedbackList")) || [];
    stored.push(feedback);
    localStorage.setItem("feedbackList", JSON.stringify(stored));

    messageBox.textContent = "Thank you for your feedback 💗";
    form.reset();
});

const questions = document.querySelectorAll(".faq-question");

questions.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("active");
    });
});