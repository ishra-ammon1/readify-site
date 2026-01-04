const genreSelect = document.getElementById("genreSelect");
const lengthSelect = document.getElementById("lengthSelect");
const pickBtn = document.getElementById("pickBtn");
const againBtn = document.getElementById("againBtn");
const saveBtn = document.getElementById("saveBtn");
const resultBox = document.getElementById("resultBox");

let currentBook = null;

function getFilteredBooks() {
    const genre = genreSelect.value;
    const length = lengthSelect.value;

    return books.filter(book => {
        const matchesGenre =
            genre === "all" || book.genre === genre;

        let matchesLength = true;
        if (length === "short") matchesLength = book.pages < 300;
        if (length === "medium") matchesLength = book.pages >= 300 && book.pages <= 500;
        if (length === "long") matchesLength = book.pages > 500;

        return matchesGenre && matchesLength;
    });
}

function pickBook() {
    const filtered = getFilteredBooks();

    if (filtered.length === 0) {
        resultBox.textContent = "No books found for this mood.";
        return;
    }

    currentBook = filtered[Math.floor(Math.random() * filtered.length)];

    resultBox.innerHTML = `
    <h3>${currentBook.title}</h3>
    <p>${currentBook.author}</p>
  `;

    resultBox.style.opacity = 0;
    setTimeout(() => {
        resultBox.style.opacity = 1;
    }, 100);

    againBtn.style.display = "inline-block";
    saveBtn.style.display = "inline-block";
}

pickBtn.addEventListener("click", pickBook);
againBtn.addEventListener("click", pickBook);

saveBtn.addEventListener("click", () => {
    const saved = JSON.parse(localStorage.getItem("readingList")) || [];
    saved.push(currentBook);
    localStorage.setItem("readingList", JSON.stringify(saved));
    alert("Saved to your reading list 💗");
});