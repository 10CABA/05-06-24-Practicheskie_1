// 2.1. Текст и разметка
// 2.1.1
document.querySelector("h1").textContent = "Библиотека колледжа";

// 2.1.2
document.getElementById("year").textContent = new Date().getFullYear();

// 2.1.3
const auth = document.getElementById("auth");
auth.textContent = "Здравствуйте, Анна!";
auth.insertAdjacentHTML("beforeend", ' <a href="#">Выйти</a>');

// 2.1.4
// Вар1
const auth1 = document.getElementById("auth");
auth1.textContent = "Здравствуйте, <b>Анна</b>!";

// Вар2
const auth2 = document.getElementById("auth");
auth2.innerHTML = "Здравствуйте, <b>Анна</b>!";

// textContent показывает и выводит всё, и обычный текст, и текст типа <b>
// innerHTML понимает HTML-теги, поэтому имя стало жирным


// 2.2. Атрибуты и data-*
// Уровень A
// 2.2.1
console.log(Array.from(document.querySelectorAll("#books th[data-sort]")).map((th) => th.dataset.sort));

// 2.2.2
document.querySelectorAll("#books .take").forEach((btn) => {
    const row = btn.closest("tr.book");
    if (row.dataset.available === "true") btn.title = "Взять книгу";
    else btn.title = "Книга выдана";
});

// 2.2.3
const row6 = document.querySelector('#books tr.book[data-id="6"]');
row6.dataset.available = "true";
const btn6 = row6.querySelector(".take");
btn6.disabled = false;
btn6.textContent = "Взять";

// Уровень B
function datasetToObject(el) {
    return {...el.dataset};
}

function rightValue(obj) {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
    if (value === "true") result[key] = true;
    else if (value === "false") result[key] = false;
    else if (value !== "" && !isNaN(Number(value))) result[key] = Number(value);
    else result[key] = value;
  }
  
    return result;
}


// 2.3. Классы и стили
// Уровень A
// 2.3.1
document.querySelectorAll("#books tbody tr.book").forEach((tr) => {
    const rating = Number(tr.querySelector(".rating").textContent);
    if (rating >= 4.5) tr.classList.add("highlight");
})

// 2.3.2
const loginForm = document.getElementById("login");
loginForm.classList.remove("hidden");
loginForm.classList.add("hidden");

// 2.3.3
const firstRow = document.querySelector("#books tbody tr.book");
console.log(firstRow.classList.contains("highlight"));
console.log(firstRow.className);


// 2.3.4
document.querySelectorAll("#books tbody tr.book[data-available=false]").forEach((tr) => {
    tr.style.opacity = "0.5";
    tr.style.removeProperty("opacity");
})

// Уровень B
const style = document.createElement("style");
style.textContent = " .odd { background: #f4f4f4 } "
document.head.append(style);

document.querySelectorAll("#books tbody tr.book").forEach((tr, index) => {
    if (index % 2 === 0) tr.classList.add("odd")
})


// 2.4. Создаём и перемещаем элементы
// Уровень A
// 2.4.1
const myList = document.getElementById("my-list");
const hypidrion_li = document.createElement("li")
hypidrion_li.textContent = "Гиперион"
myList.append(hypidrion_li)

// 2.4.2
const vim_li = document.createElement("li")
vim_li.textContent = "Война и мир"
myList.prepend (vim_li)

// 2.4.3
const sz_li = document.createElement("li")
sz_li.textContent = "Собачье сердце"
myList.firstElementChild.after(sz_li)

// 2.4.4
myList.lastElementChild.remove()

// 2.4.5
const solaris_li = document.createElement("li")
solaris_li.textContent = "Солярис"
myList.children[1].replaceWith(solaris_li)

// 2.4.6
const tbody = document.querySelector("#books tbody");
const rowClone = tbody.firstElementChild.cloneNode(true);
rowClone.dataset.id = "7";
rowClone.querySelector(".title").textContent = "Копия";
tbody.append(rowClone)

// Уровень B
myList.insertAdjacentHTML("beforebegin", "<li>beforebegin</li>");
myList.insertAdjacentHTML("afterbegin", "<li>afterbegin</li>");
myList.insertAdjacentHTML("beforeend", "<li>beforeend</li>");
myList.insertAdjacentHTML("afterend", "<li>afterend</li>");


// 2.5. Каталог из массива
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


// 2.6. «Мои книги» из loans
function renderMyBooks(userId) {
    const myList = document.getElementById("my-list")

    // Уровень A
    const activeItems = [];
    for (const loan of loans) {
        if (loan.userId === userId && loan.returnedAt === null) {
            let book_ = null
            for (const book of books) {
                if (book.id === loan.bookId) {
                    book_ = book;
                    break
                }
            }

            if (book_) {
                const newLi = document.createElement("li");
                newLi.dataset.bookId = book_.id;
                newLi.textContent = `${book_.title} — взята ${loan.takenAt}`;
                activeItems.push(newLi)
            }
        }
    }

    myList.replaceChildren(...activeItems)

    // Уровень B
    // В колонке рейтинга покажите звёзды (★★★★☆), а число сохраните в data-value. Ячейкам с рейтингом 4.7 и выше добавьте класс top.
    let historyTitle = document.getElementById("history-title");
    let historyList = document.getElementById("history");

    if (!historyTitle) {
        historyTitle = document.createElement("h3");
        historyTitle.id = "history-title";
        historyTitle.textContent = "История";
        historyList = document.createElement("ul");
        historyList.id = "history";
        myList.parentElement.append(historyTitle, historyList)
    }

    const historyItems = [];
    for (const loan of loans) { 
        if (loan.userId === userId && loan.returnedAt !== null) {
            let book_ = null;
            for (const book of books) {
                if (book.id === loan.bookId) {
                    book_ = book;
                    break
                }
            }

            if (book_) {
                const newLi = document.createElement("li");
                newLi.textContent = `${book_.title} — ${starsRating(loan.rating)}`;
                historyItems.push(newLi);
            }
        }
    }
    
    historyList.replaceChildren(...historyItems);
}

renderCatalog(books)

renderMyBooks(1)
//renderMyBooks(99)
//renderMyBooks(2)