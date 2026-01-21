function handleBorrow(id) {
    books = borrowBook(books, id);
    render();
}
function handleReturn(id) {
    books = returnBook(books, id);
    render();
}
function handleDelete(id) {
    books = deleteBook(books, id);
    render();
}

let books = [];
let nextId = 1;

const booksList = document.getElementById("books-list");
const availableList = document.getElementById("available-books-list");
const borrowedList = document.getElementById("borrowed-books-list");
const totalBooksSpan = document.getElementById("total-books");
const borrowedBooksSpan = document.getElementById("borrowed-books");

// Könyv hozadása
const addBook = (books, book) => [
    ...books,
    { ...book, azonosito: nextId++, kolcsonozve: false }
];

// Könyv kölcsönzése
const borrowBook = (books, id) =>
    books.map(book =>
        book.azonosito === id
            ? { ...book, kolcsonozve: true }
            : book
    );

// Könyv visszavétele
const returnBook = (books, id) =>
    books.map(book =>
        book.azonosito === id
            ? { ...book, kolcsonozve: false }
            : book
    );

// Könyv törlése
const deleteBook = (books, id) =>
    books.filter(book => book.azonosito !== id);

// Elérhető könyvek
const availableBooks = books =>
    books.filter(book => !book.kolcsonozve);

// Kölcsönzött könyvek
const borrowedBooks = books =>
    books.filter(book => book.kolcsonozve);

// Szerző szerinti szűrés
const filterByAuthor = (books, author) =>
    books.filter(book =>
        book.szerzo.toLowerCase().includes(author.toLowerCase())
    );

// Kölcsönzött könyvek száma (reduce)
const countBorrowed = books =>
    books.reduce((count, book) => book.kolcsonozve ? count + 1 : count, 0);

function render() {
    booksList.innerHTML = "";
    availableList.innerHTML = "";
    borrowedList.innerHTML = "";

    books.forEach(book => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${book.cim}</strong> - ${book.szerzo} (${book.kiadasEve})
            <div>
                <button onclick="handleBorrow(${book.azonosito})">Kölcsön</button>
                <button onclick="handleReturn(${book.azonosito})">Vissza</button>
                <button onclick="handleDelete(${book.azonosito})">Törlés</button>
            </div>
        `;
        booksList.appendChild(li);
    });

    availableBooks(books).forEach(book => {
        const li = document.createElement("li");
        li.textContent = book.cim;
        availableList.appendChild(li);
    });

    borrowedBooks(books).forEach(book => {
        const li = document.createElement("li");
        li.textContent = book.cim;
        borrowedList.appendChild(li);
    });

    totalBooksSpan.textContent = books.length;
    borrowedBooksSpan.textContent = countBorrowed(books);
}

/* ====== ESEMÉNYKEZELŐK ====== */
document.getElementById("add-book-form").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const year = parseInt(document.getElementById("year").value);
    books = addBook(books, {
        cim: title,
        szerzo: author,
        kiadasEve: year
    });
    e.target.reset();
    render();
});
document.getElementById("filter-btn").addEventListener("click", () => {
    const author = document.getElementById("filter-author").value;
    const filtered = filterByAuthor(books, author);

    booksList.innerHTML = "";
    filtered.forEach(book => {
        const li = document.createElement("li");
        li.textContent = `${book.cim} - ${book.szerzo}`;
        booksList.appendChild(li);
    });
});

