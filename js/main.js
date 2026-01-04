const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


const quotes = [
    "There is no friend as loyal as a book.",
    "A book is a gift you can open again and again.",
    "Books are uniquely portable magic.",
    "One more chapter… that’s what I said five hours ago.",
    "Think before you speak. Read before you think.",
    "A book a day keeps reality away."
];

let q = 0;
const quoteText = document.getElementById("quoteText");

setInterval(() => {
    quoteText.textContent = quotes[q];
    q = (q + 1) % quotes.length;
}, 4000);


const authors = [
    "Ana Huang",
    "Colleen Hoover",
    "Emily Henry",
    "Ali Hazelwood",
    "Sarah J. Maas"
];

const today = new Date().getDate();
document.getElementById("authorDay").textContent =
    authors[today % authors.length];


document.getElementById("saveEmail").addEventListener("click", () => {
    const email = document.getElementById("newsletterEmail").value;
    if (email) {
        localStorage.setItem("newsletterEmail", email);
        alert("Subscribed successfully");
    }
});