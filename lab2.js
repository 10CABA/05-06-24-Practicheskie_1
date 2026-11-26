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

// textContent показывает всё как обычный текст и текст <b> тоже вывелся на экран как текст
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


// 2.3.2

// 2.3.3

// Уровень B


// 2.4. Создаём и перемещаем элементы
// Уровень A
// 2.4.1

// 2.4.2

// 2.4.3

// 2.4.4

// 2.4.5

// Уровень B


// 2.5. Каталог из массива
// Уровень A

// Уровень B


// 2.6. «Мои книги» из loans
//Уровень A

// Уровень B