const library = new Library({});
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

    if (!library.currentUser) {
        myList.replaceChildren();
        return
    }

    const activeLoans = library.getActiveLoans(library.currentUser.id);
    const activeItems = [];

    for (const l of activeLoans) {
        let fBook = null;
        for (const b of library.books) {
            if (b.id === l.bookId) {
                fBook = b;
                break
            }
        }

        if (fBook) {
            const li = document.createElement("li");
            li.textContent = `${fBook.title} — взята ${l.takenAt} `;

            const returnBtn = document.createElement("button");
            returnBtn.type = "button";
            returnBtn.className = "return-btn";
            returnBtn.dataset.loanId = l.id;
            returnBtn.textContent = "Вернуть";

            li.append(returnBtn);
            activeItems.push(li);
        }
    }

    myList.replaceChildren(...activeItems);
}

// 4.5. Возврат и оценка
function renderHistory() {
    const myList = document.getElementById("my-list");

    let historyTitle = document.getElementById("history-title");
    let historyList = document.getElementById("history");

    if (!historyTitle) {
        historyTitle = document.createElement("h3");
        historyTitle.id = "history-title";
        historyTitle.textContent = "История";

        historyList = document.createElement("ul");
        historyList.id = "history";

        myList.after(historyTitle, historyList);
    }

    if (!library.currentUser) {
        historyList.replaceChildren();
        return
    }


    const historyLoans = library.getHistory(library.currentUser.id);
    const historyItems = [];

    for (const l of historyLoans) {
        let fBook = null;
        for (const b of library.books) {
            if (b.id === l.bookId) {
                fBook = b;
                break;
            }
        }

        if (fBook) {
            const li = document.createElement("li");
            if (l.rating !== null) {
                li.textContent = `${fBook.title} (возвращена ${l.returnedAt}) — ${starsRating(l.rating)}`;
            } else {
                li.textContent = `${fBook.title} (возвращена ${l.returnedAt}) `;

                const select = document.createElement("select");
                select.className = "rate";
                select.dataset.loanId = l.id;

                const eptyMOt = document.createElement("option");
                eptyMOt.value = "";
                eptyMOt.textContent = "Оценить";
                select.append(eptyMOt);

                for (let i=1; i<=5; i++) {
                    const option = document.createElement("option");
                    option.value = i;
                    option.textContent = `${i} ★`;
                    select.append(option);
                }

                li.append(select);
            }

            historyItems.push(li)
        }
    }

    historyList.replaceChildren(...historyItems)
}

// 4.3 Вход и выход
function showMessage(text) {
    const msgEl = document.getElementById("message");
    if (msgEl) {
        msgEl.textContent = text;
    }
}

function act(fnctn) {
    showMessage("");
    try {
        fnctn();
        refresh();
    } catch (e) {
        showMessage(e.message);
    }
}

function take(bookId) {
    act(function () {
        library.takeBook(bookId);
    });
}

function renderAuth() {
    const authBlock = document.getElementById("auth");
    if (!library.currentUser) {
        authBlock.innerHTML = 'Гость. <button type="button" id="btn-login">Войти</button>';
    } else {
        authBlock.innerHTML = `Здравствуйте, ${library.currentUser.name}! <button type="button" id="btn-logout">Выйти</button>`;
    }
}

// 3.4. Страница: поиск, фильтр, сортировка
function refresh() {
    renderAuth();
    const books = library.find(state);
    renderCatalog(books);
    renderMyBooks();
    renderHistory()
}

const searchForm = document.querySelector("#search-form");
const inputQ = searchForm.querySelector('[name="q"]');
const changeGenre = searchForm.querySelector('[name="genre"]');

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

const thead = document.querySelector("#books thead");
const tbody = document.querySelector("#books tbody");
thead.addEventListener("click", e => {
    const th = e.target.closest("th[data-sort]");
    if (!th) return;
    const key = th.dataset.sort;
    
    if (state.sortKey === key) {
        state.sortDir *= -1
    } else {
        state.sortKey = key;
        state.sortDir = 1
    }

    refresh();
});

tbody.addEventListener("click", e => {
    const btn = e.target.closest("button.take");

    if (!btn || btn.disabled) return;
    const tr = btn.closest("tr.book");
    const bookId = Number(tr.dataset.id);
    take(bookId);
});

const authBlock = document.getElementById("auth");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

authBlock.addEventListener("click", e => {
    if (e.target.closest("#btn-login")) {
        loginError.textContent = "";
        loginForm.classList.toggle("hidden");
    }

    if (e.target.closest("#btn-logout")) {
        library.logout();
        showMessage("");
        refresh();
    }
});

loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(loginForm));

    try {
        library.login(data.login, data.password);
        loginError.textContent = "";
        loginForm.reset();
        loginForm.classList.add("hidden");
        showMessage("");
        refresh();
    } catch (err) {
        loginError.textContent = err.message;
    }
});

// 4.4 Добавление книги
const addForm = document.getElementById("add-form");
const addError = document.getElementById("add-error");

if (addForm) {
    addForm.addEventListener("submit", e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(addForm));

        try {
            library.addBook(data);
            if (addError) addError.textContent = "";
            addForm.reset();
            refresh();
        } catch (err) {
            if (addError) addError.textContent = err.message
        }
    });
}

// 5.1.2
window.addEventListener("resize", () => {
    console.log(window.innerWidth)
})

// 5.1.3
let prevTitle = document.title;
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {document.title = "Вернись"}
    else document.title = prevTitle
})

const my = document.getElementById("my");
my.addEventListener("click", e => {
    if (e.target.className !== "return-btn") return;
    act(function () {
        library.returnBook(Number(e.target.dataset.loanId));
    });
})

my.addEventListener("change", e => {
    if (e.target.className !== "rate" || e.target.value === "") return;
    const loanId = Number(e.target.dataset.loanId)
    const tValue = Number(e.target.value)
    act(function () {
        library.rateLoan(loanId, tValue)
    })
})

async function init(params) {
    try {
        await library.load();
        refresh()
    } catch(err) {
        showMessage(`app.js, ошибка загрузки: ${err.message}`)
    }
}

init()