// Калькулятор успеваемости
function calculateStudent() {
    const name = document.getElementById("studentName").value;
    const grade1 = Number(document.getElementById("grade1").value);
    const grade2 = Number(document.getElementById("grade2").value);
    const grade3 = Number(document.getElementById("grade3").value);
    const tasks = Number(document.getElementById("tasks").value);

    const average = (grade1 + grade2 + grade3) / 3;

    let rating = "";

    if (average >= 4.5) {
        rating = "Отлично";
    } else if (average >= 3.5) {
        rating = "Хорошо";
    } else if (average >= 2.5) {
        rating = "Удовлетворительно";
    } else {
        rating = "Нужно улучшить результат";
    }

    document.getElementById("result").innerHTML =
        "Студент: " + name +
        "<br>Средний балл: " + average.toFixed(2) +
        "<br>Результат: " + rating +
        "<br>Выполнено заданий: " + tasks;
}

// Расчёт количества дней до даты
function daysLeft() {
    const dateInput = document.getElementById("targetDate").value;

    if (!dateInput) {
        alert("Выберите дату!");
        return;
    }

    const today = new Date();
    const target = new Date(dateInput);

    const difference = target - today;
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    document.getElementById("dateResult").textContent =
        days >= 0
            ? "До выбранной даты осталось дней: " + days
            : "Эта дата уже прошла";
}

// Примеры JavaScript
const student = {
    name: "Студент",
    group: "WD-2-135",
    profession: "Web-дизайнер"
};

console.log("Имя:", student.name);
console.log("Группа:", student.group);
console.log("Профессия:", student.profession);

// Проверка ошибок
try {
    console.log("JavaScript работает!");
} catch (error) {
    console.log("Произошла ошибка:", error);
}
// Локальная база учебных работ — IndexedDB

const DB_NAME = "StudentPortfolioDB";
const STORE_NAME = "records";

let database;

const sampleRecords = [
    {
        title: "Диагностика компьютера",
        category: "Компьютерное оборудование",
        description: "Проверка внутренних и внешних устройств компьютера."
    },
    {
        title: "Операционная система Windows",
        category: "Операционные системы",
        description: "Изучение настроек и функций операционной системы."
    },
    {
        title: "Создание сайта HTML и CSS",
        category: "Веб-разработка",
        description: "Разработка структуры и оформления сайта."
    },
    {
        title: "Проект в Figma",
        category: "Дизайн и Figma",
        description: "Создание интерактивного прототипа."
    },
    {
        title: "3D-моделирование",
        category: "3D и Blender",
        description: "Создание трёхмерных моделей в Blender."
    }
];

function openDatabase() {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = function (event) {
        const db = event.target.result;

        if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, {
                keyPath: "id",
                autoIncrement: true
            });

            sampleRecords.forEach(record => store.add(record));
        }
    };

    request.onsuccess = function (event) {
        database = event.target.result;
        loadRecords();
    };

    request.onerror = function () {
        document.getElementById("recordCount").textContent =
            "Ошибка загрузки базы данных.";
    };
}

function loadRecords() {
    const transaction = database.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = function () {
        displayRecords(request.result);
    };
}

function displayRecords(records) {
    const list = document.getElementById("recordList");
    const count = document.getElementById("recordCount");

    const search = document.getElementById("recordSearch").value.toLowerCase();
    const category = document.getElementById("recordFilter").value;

    const filtered = records.filter(record =>
        record.title.toLowerCase().includes(search) &&
        (category === "all" || record.category === category)
    );

    count.textContent = "Найдено записей: " + filtered.length;

    list.innerHTML = "";

    if (filtered.length === 0) {
        list.textContent = "Записи не найдены.";
        return;
    }

    filtered.forEach(record => {
        const card = document.createElement("article");
        card.className = "record-card";

        const title = document.createElement("h3");
        title.textContent = record.title;

        const categoryText = document.createElement("p");
        categoryText.textContent = record.category;

        const description = document.createElement("p");
        description.textContent = record.description;

        card.append(title, categoryText, description);
        list.appendChild(card);
    });
}

function filterRecords() {
    const transaction = database.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = function () {
        displayRecords(request.result);
    };
}

document.getElementById("recordSearch")?.addEventListener("input", filterRecords);
document.getElementById("recordFilter")?.addEventListener("change", filterRecords);
document.getElementById("refreshRecords")?.addEventListener("click", filterRecords);

if ("indexedDB" in window) {
    openDatabase();
} else {
    document.getElementById("recordCount").textContent =
        "Браузер не поддерживает IndexedDB.";
}
// Обратная связь
// ОТЗЫВЫ ПОСЕТИТЕЛЕЙ

const feedbackForm = document.getElementById("feedbackForm");
const reviewsList = document.getElementById("reviewsList");

function showReviews() {
    if (!reviewsList) return;

    const reviews = JSON.parse(
        localStorage.getItem("feedbackMessages") || "[]"
    );

    reviewsList.innerHTML = "";

    if (reviews.length === 0) {
        reviewsList.textContent = "Пока отзывов нет. Будьте первым!";
        return;
    }

    reviews.slice().reverse().forEach(review => {
        const card = document.createElement("div");
        card.className = "review-card";

        const name = document.createElement("h3");
        name.textContent = review.name;

        const message = document.createElement("p");
        message.textContent = review.message;

        const date = document.createElement("div");
        date.className = "review-date";
        date.textContent = review.date;

        card.append(name, message, date);
        reviewsList.appendChild(card);
    });
}

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const message = document.getElementById("visitorMessage").value.trim();
        const consent = document.getElementById("visitorConsent").checked;

        const status = document.getElementById("feedbackStatus");

        if (!consent) {
            status.textContent = "Необходимо дать согласие.";
            return;
        }

        const reviews = JSON.parse(
            localStorage.getItem("feedbackMessages") || "[]"
        );

        reviews.push({
            name: name,
            email: email,
            message: message,
            date: new Date().toLocaleString()
        });

        localStorage.setItem(
            "feedbackMessages",
            JSON.stringify(reviews)
        );

        status.textContent = "Спасибо! Ваш отзыв добавлен.";

        feedbackForm.reset();
        showReviews();
    });
}

showReviews();
// 2. Счётчик проектов
const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.getElementById("projectCount");

if (projectCount) {
    projectCount.textContent = projectCards.length;
}

// 3. Показ и скрытие информации
document.querySelectorAll(".details-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
        const details = button.nextElementSibling;

        if (details && details.classList.contains("project-details")) {
            details.hidden = !details.hidden;

            button.textContent = details.hidden
                ? "Подробнее"
                : "Скрыть";
        }
    });
});

// Система оценки успеваемости
function calculateStudent() {
    const name = document.getElementById("student").value.trim();

    const g1 = Number(document.getElementById("g1").value);
    const g2 = Number(document.getElementById("g2").value);
    const g3 = Number(document.getElementById("g3").value);
    const tasks = Number(document.getElementById("tasks").value);

    const result = document.getElementById("gradeResult");

    if (!name || [g1, g2, g3].some(g => !Number.isFinite(g) || g < 0 || g > 100)
        || [ "g1", "g2", "g3" ].some(id => document.getElementById(id).value === "")
        || document.getElementById("tasks").value === ""
        || !Number.isInteger(tasks) || tasks < 0 || tasks > 20) {
        result.textContent = "Проверь введённые данные!";
        return;
    }

    const averageGrade = (g1 + g2 + g3) / 3;
    const allTasksCompleted = tasks === 20;

    let gradeResult;

    if (averageGrade >= 90) {
        gradeResult = "Отлично";
    } else if (averageGrade >= 75) {
        gradeResult = "Хорошо";
    } else if (averageGrade >= 50) {
        gradeResult = "Удовлетворительно";
    } else {
        gradeResult = "Неудовлетворительно";
    }

    const canPass = averageGrade >= 70 && tasks >= 8;
    const needsHelp = averageGrade < 70 || tasks < 5;
    const hasIncompleteWork = !allTasksCompleted;
    const getsBonus = averageGrade >= 85 && allTasksCompleted;

    result.innerHTML = `
        <strong>Студент:</strong> ${name.replace(/[&<>"']/g, "")}<br>
        <strong>Средний балл:</strong> ${averageGrade.toFixed(2)}<br>
        <strong>Результат:</strong> ${gradeResult}<br>
        <strong>Можно пройти:</strong> ${canPass ? "Да" : "Нет"}<br>
        <strong>Нужна помощь:</strong> ${needsHelp ? "Да" : "Нет"}<br>
        <strong>Есть незавершённые работы:</strong> ${hasIncompleteWork ? "Да" : "Нет"}<br>
        <strong>Бонус:</strong> ${getsBonus ? "Да" : "Нет"}
    `;
}


// Форматирование даты
function formatDate(date) {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}.${month}.${year}`;
}


// Расчёт дней до срока
function daysUntilDeadline(deadline) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const target = new Date(deadline + "T00:00:00");
    const diff = target - now;

    return Math.ceil(diff / 86400000);
}


function daysLeft() {
    const deadline = document.getElementById("deadline").value;
    const result = document.getElementById("daysResult");

    if (!deadline) {
        result.textContent = "Выбери дату сдачи!";
        return;
    }

    const days = daysUntilDeadline(deadline);

    if (days > 0) {
        result.textContent = `До сдачи осталось ${days} дн.`;
    } else if (days === 0) {
        result.textContent = "Срок сдачи сегодня!";
    } else {
        result.textContent = `Срок прошёл ${Math.abs(days)} дн. назад.`;
    }
}


// Обработка ошибок
function safeAddStudent(grade) {
    try {
        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Некорректная оценка");
        }

        return "Оценка корректна";
    } catch (error) {
        return error.message;
    }
}


// Подключение кнопок
document.getElementById("calculateBtn").addEventListener("click", calculateStudent);
document.getElementById("deadlineBtn").addEventListener("click", daysLeft);
document.addEventListener("DOMContentLoaded", () => {

    // Плавная прокрутка
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
        link.addEventListener("click", function(event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Подсветка активного раздела
    const sections = document.querySelectorAll("main section");
    const links = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 150) {
                current = section.id;
            }
        });

        links.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + current
            );
        });
    });

});
// Электронная библиотека — SQL

let books = [
    { id: 1, title: "1984", author: "Джордж Оруэлл", genre: "Антиутопия", year: 1949 },
    { id: 2, title: "Мастер и Маргарита", author: "Михаил Булгаков", genre: "Роман", year: 1967 },
    { id: 3, title: "Преступление и наказание", author: "Фёдор Достоевский", genre: "Роман", year: 1866 },
    { id: 4, title: "Гарри Поттер", author: "Джоан Роулинг", genre: "Фэнтези", year: 1997 },
    { id: 5, title: "Маленький принц", author: "Антуан де Сент-Экзюпери", genre: "Сказка", year: 1943 },
    { id: 6, title: "Война и мир", author: "Лев Толстой", genre: "Роман", year: 1869 },
    { id: 7, title: "Шерлок Холмс", author: "Артур Конан Дойл", genre: "Детектив", year: 1892 },
    { id: 8, title: "Алхимик", author: "Пауло Коэльо", genre: "Приключения", year: 1988 },
    { id: 9, title: "Дюна", author: "Фрэнк Герберт", genre: "Фантастика", year: 1965 },
    { id: 10, title: "Цветы для Элджернона", author: "Дэниел Киз", genre: "Фантастика", year: 1966 }
];

function renderBooks(list = books) {
    const table = document.getElementById("booksTable");

    if (!table) return;

    table.innerHTML = "";

    list.forEach(book => {
        const row = document.createElement("tr");

        [book.id, book.title, book.author, book.genre, book.year]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Удалить";
        deleteButton.onclick = () => removeBook(book.id);

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        table.appendChild(row);
    });

    document.getElementById("bookCount").textContent = books.length;
}

function showMessage(message) {
    document.getElementById("sqlMessage").textContent = message;
}

function showAllBooks() {
    renderBooks();
    showMessage("Показаны все книги.");
}

function searchBooks() {
    const search = document.getElementById("searchBook")
        .value.toLowerCase();

    const year = document.getElementById("filterYear").value;

    const result = books.filter(book => {
        const matchesSearch =
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search);

        const matchesYear = !year || book.year == year;

        return matchesSearch && matchesYear;
    });

    renderBooks(result);
    showMessage("Найдено книг: " + result.length);
}

function sortBooks() {
    const sorted = [...books].sort((a, b) =>
        a.title.localeCompare(b.title, "ru")
    );

    renderBooks(sorted);
    showMessage("Книги отсортированы по названию.");
}

function showNewest() {
    const newest = [...books]
        .sort((a, b) => b.year - a.year)
        .slice(0, 5);

    renderBooks(newest);
    showMessage("Показаны 5 самых новых книг.");
}

function addBook() {
    const title = document.getElementById("newTitle").value.trim();
    const author = document.getElementById("newAuthor").value.trim();
    const genre = document.getElementById("newGenre").value.trim();
    const year = Number(document.getElementById("newYear").value);

    if (!title || !author || !genre || !year) {
        showMessage("Заполните все поля!");
        return;
    }

    const newBook = {
        id: Math.max(0, ...books.map(book => book.id)) + 1,
        title,
        author,
        genre,
        year
    };

    books.push(newBook);

    renderBooks();
    showMessage("Книга успешно добавлена!");

    document.getElementById("newTitle").value = "";
    document.getElementById("newAuthor").value = "";
    document.getElementById("newGenre").value = "";
    document.getElementById("newYear").value = "";
}

function removeBook(id) {
    books = books.filter(book => book.id !== id);

    renderBooks();
    showMessage("Книга удалена из списка.");
}

function updateThreeBooks() {
    const firstThree = books.slice(0, 3);

    firstThree.forEach(book => {
        book.genre = "Обновлённый жанр";
    });

    renderBooks();
    showMessage("Обновлены данные трёх книг.");
}

function deleteTwoBooks() {
    books = books.filter(book => book.id !== 9 && book.id !== 10);

    renderBooks();
    showMessage("Удалены книги с ID 9 и 10.");
}

// Запуск библиотеки
document.addEventListener("DOMContentLoaded", renderBooks);
// Делаем функции доступными для HTML-кнопок
window.searchBooks = searchBooks;
window.showAllBooks = showAllBooks;
window.sortBooks = sortBooks;
window.showNewest = showNewest;
window.addBook = addBook;
window.updateThreeBooks = updateThreeBooks;
window.deleteTwoBooks = deleteTwoBooks;
window.removeBook = removeBook;
window.renderBooks = renderBooks;
