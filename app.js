const library = new Library({ books, users, loans });
library.currentUser = users[0];

const state = { query: "", genre: "", sortKey: "", sortDir: 1 }

function starsRating(rating) {
    //★★★★☆
    let stars = "";
    const allStars = Math.round(rating);
    for (let i=0; i<5; i++) {
        if (i < allStars) {stars += "★"}
        else {stars += "☆"}
    }

    return stars
}

function createRow(book) {
    const tr = document.createElement("tr")
    tr.className = "book"
    tr.dataset.id = book.id
    tr.dataset.genre = book.genre
    tr.dataset.available = book.available

    const tdTitle = document.createElement("td")
    tdTitle.className = "title"
    tdTitle.textContent = book.title

    const tdAuthor = document.createElement("td")
    tdAuthor.className = "author"
    tdAuthor.textContent = book.author

    const tdYear = document.createElement("td")
    tdYear.className = "year"
    tdYear.textContent = book.year

    const tdGenre = document.createElement("td")
    tdGenre.className = "genre"
    tdGenre.textContent = book.genre

    const tdRating = document.createElement("td")
    tdRating.className = "rating"
    tdRating.dataset.value = book.rating
    tdRating.textContent = starsRating(book.rating)

    if (book.rating >= 4.7) tdRating.classList.add("top");
    const tdAction = document.createElement("td");
    const btn = document.createElement("button");
    btn.className = "take";
    btn.type = "button";

    if (book.available) {
        btn.disabled = false
        btn.textContent = "Взять"
        btn.addEventListener("click", e => {
            take(book.id);
        });
    } else {
        btn.disabled = true
        btn.textContent = "Выдана"
    }

    tdAction.append(btn)
    tr.append(tdTitle, tdAuthor, tdYear, tdGenre, tdRating, tdAction)
    return tr
}

function renderCatalog(list) {
    const tbody = document.querySelector("#books tbody");
    tbody.replaceChildren(...list.map((book) => createRow(book)))
}

function renderMyBooks() {
    const myList = document.getElementById("my-list");
    const activeLoans = library.getActiveLoans(library.currentUser.id);

    const activeItems = [];
    for (const loan of activeLoans) {
        let book_ = null;
        for (const book of library.books) {
            if (book.id === loan.bookId) {
                book_ = book;
                break;
            }
        }

        if (book_) {
            const newLi = document.createElement("li");
            newLi.dataset.bookId = book_.id;
            newLi.textContent = `${book_.title} — взята ${loan.takenAt}`;
            activeItems.push(newLi);
        }
    }

    myList.replaceChildren(...activeItems);
}

function take(bookId) {
    try {
        library.takeBook(bookId);
        refresh();
    } catch (e) {
        alert(e.message);
    }
}

// 3.4. Страница: поиск, фильтр, сортировка
function refresh() {
    const books = library.find(state);
    renderCatalog(books);
    renderMyBooks();
}

for (const form of document.querySelectorAll("form")) {
    form.addEventListener("submit", e => {
        e.preventDefault();
    });
}

const searchForm = document.querySelector("#search-form");
const inputQ = searchForm.querySelector('[name="q"]');
const changeGenre = searchForm.querySelector('[name="genre"]');
const sortHeaders = document.querySelectorAll("#books th[data-sort]");

if (searchForm) {
    searchForm.addEventListener("submit", e => {
        e.preventDefault();
    });
}

if (inputQ) {
    inputQ.addEventListener("input", e => {
        state.query = e.target.value;
        refresh();
    });
}

if (changeGenre) {
    changeGenre.addEventListener("change", e => {
        state.genre = e.target.value;
        refresh();
    });
}

for (const th of sortHeaders) {
    th.addEventListener("click", function () {
        const key = th.dataset.sort;

        if (state.sortKey === key) {
            state.sortDir *= -1;
        } else {
            state.sortKey = key;
            state.sortDir = 1;
        }

        refresh();
    });
}

refresh();