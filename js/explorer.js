const grid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const modal = document.getElementById("bookModal");
const modalContent = document.getElementById("modalContent");

function displayBooks(list) {
    grid.innerHTML = "";

    list.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
    `;

        card.addEventListener("click", () => openModal(book));
        grid.appendChild(card);
    });
}

function openModal(book) {
    modalContent.innerHTML = `
    <h2>${book.title}</h2>
    <p><strong>${book.author}</strong></p>
    <p>${book.synopsis}</p>

    <h4>Sequels / Prequels</h4>
    <ul>
      ${book.sequels.length ? book.sequels.map(s => `<li>${s}</li>`).join("") : "<li>None</li>"}
    </ul>

    <h4>Ratings & Reviews</h4>
    <table>
      <tr>
        <th>Rating</th>
        <th>Reviews</th>
      </tr>
      <tr>
        <td>${book.rating}</td>
        <td>${book.reviews}</td>
      </tr>
    </table>

    <button onclick="closeModal()">Close</button>
  `;
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

function filterBooks() {
  const search = searchInput.value.toLowerCase();
  const genre = genreFilter.value;

  const filtered = books.filter(book => {
    const matchesText =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);

    const matchesGenre =
      genre === "all" || book.genre === genre;

    return matchesText && matchesGenre;
  });

  displayBooks(filtered);
}

searchInput.addEventListener("input", filterBooks);
genreFilter.addEventListener("change", filterBooks);

displayBooks(books);