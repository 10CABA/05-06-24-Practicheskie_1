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

// textContent показывает всё, и обычный текст, и текст типа <b>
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
document.querySelectorAll("#books tbody tr.body").forEach((tr) => {
    const rating = Number(tr.querySelector(".rating").textContent);
    if (rating >= 4.5) {tr.classList.add("highlight")};
})

// 2.3.2
const showLogin = document.getElementById("login");
showLogin.classList.remove(".hidden");
showLogin.classList.add(".hidden");

// 2.3.3
console.log(document.querySelector("#books tbody tr.book").contains("highlight"));
console.log(document.querySelector("#books tbody tr.book").className);


// 2.3.4
document.querySelectorAll("#books tbody tr.book[data-available=false]").forEach((tr) => {
    tr.styly.removeProperty("opacity");
})

// Уровень B
const style = document.createElement("style")
style.textContent = " .odd { background: #f4f4f4 } "
document.head.append(style)

// 2.4. Создаём и перемещаем элементы
// Уровень A
// 2.4.1
const hypidrion_li = document.createElement("li")
hypidrion_li.textContent = "Гиперион"


// 2.4.2
const vim_li = document.createElement("li")
vim_li.textContent = "Война и мир"

// 2.4.3
const sz_li = document.createElement("li")
sz_li.textContent = "Собачье сердце"

// 2.4.4


// 2.4.5
const solaris_li = document.createElement("li")
solaris_li.textContent = "Солярис"


// 2.4.6

// Уровень B


// 2.5. Каталог из массива
// Уровень A

// Уровень B


// 2.6. «Мои книги» из loans
//Уровень A

// Уровень B