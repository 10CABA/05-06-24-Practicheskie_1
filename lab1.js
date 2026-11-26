// 1.1 Паспорт страницы (BOM)
// Уровень A
// 1.1.1
const fileName = location.pathname.split("/").pop();
console.log(location.href);
console.log(location.pathname.split("/").pop());
console.log(navigator.language);
console.log(window.innerWidth);
console.log(window.innerHeight);
console.log(navigator.onLine);

// 1.1.2
const userName = prompt("Как вас зовут?");
if (userName === null) console.log("Аноним");
else console.log(userName);

//1.1.3
setTimeout(() => {
    location.hash = "#my";
    setTimeout(() => {
        location.hash = "#catalog";
    }, 3000);
}, 3000);

// Уровень B
let sec = 0;
const timer = setInterval(() => {
  sec++;
  console.log(`Вы на странице ${sec} с`);
  if (sec === 10) clearInterval(timer);
}, 1000);


// 1.2. Карта страницы (дерево)
// Уровень A
// 1.2.1
const nav = document.querySelector("nav");
console.log(nav.childNodes.length, nav.children.length);

// 1.2.2
["#my-list", "#my", "main"].forEach(e => {
    const el = document.querySelector(e);
    console.log(e, el.childNodes.length, el.children.length);
});
// childNodes считает все узлы, а children только дочерние элементы

// 1.2.3
const nt = document.getElementById("my-list");
console.log(nt.firstChild.nodeType);
console.log(nt.lastChild.nodeType);

// Уровень B
function countNodes(node) {
    const result = {};

    function walk(n) {
        const type = n.nodeType
        if (result[type] === undefined) result[type] = 1;
        else result[type] = result[type] + 1;

        const children = n.childNodes
        for (let i=0; i<children.length; i++) {
            const child = children[i];
            walk(child);
        }
    }
    walk(node);
    return result;
}

console.log(countNodes(document.body));


// 1.3. Навигация по таблице
// Уровень A
// 1.3.1
const table = document.getElementById("books");
const tbody = table.tBodies[0];
const headers = Array.from(table.tHead.rows[0].cells).map((th) => th.textContent.trim());
console.log(headers);

// 1.3.2
console.log(tbody.rows[2].cells[1].textContent);

// 1.3.3
for (const row of tbody.rows) {
    console.log(`${row.cells[0].textContent} - ${row.cells[2].textContent}`);
}

// 1.3.4
console.log(tbody.lastElementChild.cells[0].textContent);

// 1.3.5
let row = tbody.firstElementChild;
while (row) {
    console.log(row.dataset.id);
    row = row.nextElementSibling;
}

// Уровень B
let minRow = tbody.firstElementChild;
for (const row of tbody.rows) {
    if (Number(row.cells[2].textContent) < Number(minRow.cells[2].textContent)) {
        minRow = row;
    }
}
console.log(`${minRow.cells[0].textContent} (${minRow.cells[2].textContent})`);

// 1.4. Поиск селекторами: десять запросов
// Уровень A
console.log("1. ", Array.from(document.querySelectorAll("#books .title")).map(td => td.textContent));
console.log("2. ", document.querySelectorAll('#books tr[data-available="true"]').length);
console.log("3. ", Array.from(document.querySelectorAll('#books tr[data-available="false"] .title')).map(td => td.textContent));
console.log("4. ", Array.from(document.querySelectorAll('#books tbody .book[data-genre="Фантастика"] .title')).map(td => td.textContent));
console.log("5. ", Array.from(document.querySelectorAll("#books .author")).filter(td => td.textContent.includes("Булгаков")).map(td => td.parentElement.cells[0].textContent))
console.log("6. ", document.querySelector("#books tbody tr:last-child"));
console.log("7. ", document.querySelectorAll("#books tbody tr:nth-child(even)"))
console.log("8. ", document.querySelectorAll("#books th[data-sort]"))
console.log("9. ", document.querySelectorAll('a[href^="#"]'))
console.log("10. ", document.querySelectorAll("#add-form [required]"))

// Уровень B
function titlesByGenre(genre) {
    return Array.from(document.querySelectorAll(`#books tbody .book[data-genre="${genre}"] .title`)).map((td) => td.textContent);
}

["Роман", "Фантастика", "Повесть"].forEach((genre) => {
    console.log(`titlesByGenre("${genre}"):`, titlesByGenre(genre));
});

// 1.5. Очистка таблицы
//tbody.innerHTML = "";
//console.log(document.getElementsByClassName("book").length);
//
//for (const row of Array.from(tbody.rows)) row.remove();
//console.log(document.getElementsByClassName("book").length);