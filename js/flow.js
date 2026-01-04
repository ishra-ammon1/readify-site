const soundButton = document.getElementById("soundToggle");
const bookInput = document.getElementById("completedBook");
const addButton = document.getElementById("addBook");
const list = document.getElementById("completedList");

const audio = new Audio("assets/sounds/cozy.mp3");
audio.loop = true;

let isPlaying = false;

soundButton.addEventListener("click", () => {
    if (!isPlaying) {
        audio.play();
        soundButton.textContent = "Stop Cozy Sound";
        isPlaying = true;
    } else {
        audio.pause();
        soundButton.textContent = "Play Cozy Sound";
        isPlaying = false;
    }
});

const savedBooks = JSON.parse(localStorage.getItem("completedBooks")) || [];

savedBooks.forEach(book => {
    const li = document.createElement("li");
    li.textContent = book;
    list.appendChild(li);
});

addButton.addEventListener("click", () => {
    const book = bookInput.value.trim();
    if (!book) return;

    savedBooks.push(book);
    localStorage.setItem("completedBooks", JSON.stringify(savedBooks));

    const li = document.createElement("li");
    li.textContent = book;
    list.appendChild(li);

    bookInput.value = "";
});