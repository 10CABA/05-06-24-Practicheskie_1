// 1.6. «Разведчик» (scout.js)

function getBookRows() {
    return Array.from(document.querySelectorAll("tr.book"));
}

function getRowByBookId(id) {
    return document.querySelector(`tr.book[data-id="${id}"]`);
}

function getAvailableTitles() {
    return Array.from(document.querySelectorAll('tr.book[data-available="true"] .title')).map((td) => td.textContent);
}

function findByAuthor(text) {
    const needle = text.toLowerCase();
    return getBookRows()
    .filter((tr) => tr.querySelector(".author").textContent.toLowerCase().includes(needle))
    .map((tr) => tr.querySelector(".title").textContent);
}

function getRowFromButton(btn) {
    return btn.closest("tr.book");
}

function readBooks() {
    return getBookRows().map((row) => ({
        id: Number(row.dataset.id),
        title: row.querySelector(".title").textContent.trim(),
        author: row.querySelector(".author").textContent.trim(),
        year: Number(row.querySelector(".year").textContent.trim()),
        genre: row.dataset.genre,
        available: row.dataset.available === "true",
        rating: Number(row.querySelector(".rating").textContent.trim())
    }));
}

// Уровень B
function getMyBookIds() {
    return Array.from(document.querySelectorAll("#my-list li[data-book-id]")).map((li) => Number(li.dataset.bookId));
}