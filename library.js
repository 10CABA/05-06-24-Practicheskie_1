class Library {
    constructor({books, users, loans}) {
        this.books = books;
        this.users = users;
        this.loans = loans
        this.currentUser = null
    }

    // 3.3. Класс Library: метод find
    // find({ query, genre, sortKey, sortDir })
    find({ query="", genre="", sortKey="", sortDir=1 } ={}) {
        const query_ = query.trim().toLowerCase();
        const result = [];

        for (const book of this.books) {
            const title = book.title.toLowerCase().includes(query_);
            const author = book.author.toLowerCase().includes(query_);

            let equalQuery = false;
            if (query_ === "" ||  title || author) equalQuery = true;

            let equalGenre = false;
            if (genre === "" || book.genre === genre) equalGenre = true;

            if (equalQuery && equalGenre) result.push(book);
        }

        if (sortKey !== "") {
            result.sort(function(a,b) {
                let r = 0
                if (typeof a[sortKey] === "string") {
                    r = a[sortKey].localeCompare(b[sortKey], "ru");
                } else {
                    r = a[sortKey] - b[sortKey];
                }

                return r * sortDir
            })
        }

        return result
    };

    // 3.5. Выдача книги
    takeBook(bookId) {
        if (!this.currentUser) throw new Error("Войдите, чтобы взять книгу");
        let targetBook = null;
        for (const book of this.books) {
            if (book.id === bookId) {
                targetBook = book;
                break;
            }
        }

        if (!targetBook) throw new Error("Книга не найдена");
        if (!targetBook.available) throw new Error("Книга уже выдана");

        let maxId = 0;
        for (const loan of this.loans) {
            if (loan.id > maxId) maxId = loan.id;
        }

        const newLoan = {
            id: maxId + 1,
            userId: this.currentUser.id,
            bookId: targetBook.id,
            takenAt: new Date().toISOString().slice(0, 10),
            returnedAt: null,
            rating: null
        };

        this.loans.push(newLoan);
        targetBook.available = false;

        return newLoan;
    }

    getActiveLoans(userId) {
        const result = [];
        for (const loan of this.loans) {
            if (loan.userId === userId && loan.returnedAt === null) {
                result.push(loan)
            }
        }
        return result;   
    }

    //library.find().length
    //library.find({ query: "БУЛ" }).map(b =>b.title)
    //library.find({ genre: "Повесть" }).length
    //library.find({ query: "гипер", genre: "Роман" }).length
    //library.find({ sortKey: "title"}).map(b => b.title)
    //library.find({ sortKey: "year",sortDir: -1 })[0].title
};