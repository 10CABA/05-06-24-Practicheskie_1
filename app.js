const library = new Library({});
const state = { query: "", genre: "", sortKey: "", sortDir: 1 }

const $tbody = $("#books tbody");
const $thead = $("#books thead");
const $searchForm = $("#search-form");
const $inputQ = $searchForm.find('[name="q"]');
const $changeGenre = $searchForm.find('[name="genre"]');
const $msg = $("#message");
const $my = $("#my");
const $myList = $("#my-list");

const $auth = $("#auth");
const $loginForm = $("#login-form");
const $loginError = $("#login-error");
const $addForm = $("#add-form");
const $addError = $("#add-error");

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
    const $tr = $("<tr>", {
        class: "book",
        "data-id": book.id,
        "data-genre": book.genre,
        "data-available": book.available,
    })

    const $tdTitle = $("<td>", {class: "title"}).text(book.title)
    const $tdAuthor = $("<td>", {class: "author"}).text(book.author)
    const $tdYear = $("<td>", {class: "year"}).text(book.year)
    const $tdGenre = $("<td>", {class: "genre"}).text(book.genre)
    const $tdRating = $("<td>", {class: "rating", "data-value": book.rating}).text(starsRating(book.rating))

    if (book.rating >= 4.7) $tdRating.addClass("top");
    const $btn = $("<button>", {
        class: "take",
        type: "button",
    })

    if (book.available) $btn.prop("disabled", false).text("Взять");
    else $btn.prop("disabled", true).text("Выдана");
    
    const $tdAction = $("<td>").append($btn);
    $tr.append($tdTitle, $tdAuthor, $tdYear, $tdGenre, $tdRating, $tdAction);
    return $tr
}

function renderCatalog(list) {
    $tbody.empty()
    for (const b of list) {
        $tbody.append(createRow(b))
    }
}

function renderMyBooks() {
    $myList.empty();
    
    if (!library.currentUser) return
    const activeLoans = library.getActiveLoans(library.currentUser.id)

    for (const l of activeLoans) {
        let fBook = null;
        for (const b of library.books) {
            if (b.id === l.bookId) {
                fBook = b;
                break
            }
        }

        if (fBook) {
            const $li = $("<li>").text(`${fBook.title} — взята ${l.takenAt} `);
            const $returnBtn = $("<button>", {type: "button", class: "return-btn", "data-loan-id": l.id}).text("Вернуть");
            $li.append($returnBtn);
            $myList.append($li)
        }
    }
}

// 4.5. Возврат и оценка
function renderHistory() {
    if (!$("#history-title")) {
        const $h3 = $("<h3>", { id: "history-title" }).text("История");
        const $ul = $("<ul>", { id: "history" });
        $myList.after($h3, $ul);
    }

    const $historyList = $("#history");
    $historyList.empty();

    if (!library.currentUser) return;
    const historyLoans = library.getHistory(library.currentUser.id);

    for (const l of historyLoans) {
        let fBook = null;
        for (const b of library.books) {
            if (b.id === l.bookId) {
                fBook = b;
                break;
            }
        }

        if (fBook) {
            const $li = $("<li>");
            if (l.rating !== null) {
                $li.text(`${fBook.title} (возвращена ${l.returnedAt}) — ${starsRating(l.rating)}`);
            } else {
                $li.text(`${fBook.title} (возвращена ${l.returnedAt}) `);

                const $select = $("<select>", {class: "rate", "data-loan-id": l.id});
                $select.append($("<option>", { value: "" }).text("Оценить"));

            
                for (let i=1; i<=5; i++) {
                    $select.append($("<option>", {value: i}).text(`${i} ★`))
                }

                $li.append($select);
            }

            $historyItems.push($li)
        }
    }
}

// 4.3 Вход и выход
function showMessage(text) {
    $msg.text(text)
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
    })
}

function renderAuth() {
    if (!library.currentUser) {
        $auth.html('Гость. <button type="button" id="btn-login">Войти</button>');
    } else {
        $auth.html(`Здравствуйте, ${library.currentUser.name}! <button type="button" id="btn-logout">Выйти</button>`);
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

$searchForm.on("submit", function (e) {e.preventDefault()});
$inputQ.on("input", function () {
    state.query = $(this).val();
    refresh()
})

$changeGenre.on("change", function () {
    state.genre = $(this).val();
    refresh()
})


$thead.on("click", "th[data-sort]", function () {
    const key = $(this).data("sort");

    if (state.sortKey === key) {
        state.sortDir *= -1;
    } else {
        state.sortKey = key;
        state.sortDir = 1
    }

    refresh()
})

$tbody.on("click", "button.take", function () {
    const $btn = $(this);
    if ($btn.prop("disabled")) return;
    const bookId = $btn.closest("tr.book").data("id");
    take(bookId)
})

$auth.on("click", "#btn-login", function () {
    $loginError.text("");
    $loginForm.toggleClass("hidden");
})

$auth.on("click", "#btn-logout", function () {
    library.logout();
    showMessage("");
    refresh();
})

$loginForm.on("submit", function (e) {
    e.preventDefault();
    const login = $loginForm.find('[name="login"]').val();
    const password = $loginForm.find('[name="password"]').val();

    try {
        library.login(login, password);
        $loginError.text("");
        $loginForm[0].reset();
        $loginForm.addClass("hidden");
        showMessage("");
        refresh();
    } catch (err) {
        $loginError.text(err.message);
    }
})

$addForm.on("submit", function (e) {
    e.preventDefault();
    const data = {
        title: $addForm.find('[name="title"]').val(),
        author: $addForm.find('[name="author"]').val(),
        year: $addForm.find('[name="year"]').val(),
        genre: $addForm.find('[name="genre"]').val(),
        condition: $addForm.find('[name="condition"]:checked').val(),
        available: $addForm.find('[name="available"]').prop("checked")
    }

    try {
        library.addBook(data);
        $addError.text("");
        $addForm[0].reset();
        refresh();
    } catch (err) {
        $addError.text(err.message);
    }
})


// 5.1.2
$(window).on("resize", function () {
    console.log($(window).width())
})

// 5.1.3
let prevTitle = document.title;
$(document).on("visibilitychange", function () {
    if (document.hidden) document.title = "Вернись";
    else document.title = prevTitle;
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