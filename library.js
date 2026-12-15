class Library {
    constructor({books = [], users = [], loans = []} = {}) {
        this.books = books;
        this.users = users;
        this.loans = loans
        this.currentUser = null
    }

    // 5.4
    save() {
    localStorage.setItem(
        "library",
        JSON.stringify({
            books: this.books,
            users: this.users,
            loans: this.loans,
            currentUserId: this.currentUser ? this.currentUser.id : null
        })
    )}

    async load() {
        const saved = localStorage.getItem("library");
        let data = null;

        if (saved) {
            try {
                data = JSON.parse(saved);
            } catch {
                localStorage.removeItem("library")
            }
        }

        if (!data) {
            const res = await fetch("seed.json")
            if (!res.ok) throw new Error(`library.js, ошибка загрузки ${res.status}`);
            data = await res.json()

        }

        this.books = data.books;
        this.users = data.users;
        this.loans = data.loans;
        this.currentUser = null;

        if (data.currentUserId) {
            for (const user of this.users) {
                if (user.id === data.currentUserId) {
                    this.currentUser = user
                    break
                }
            }
        }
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
        this.save()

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

    login(login, password) {
        let foundUser = null;
        for (const user of this.users) {
            if (user.login === login && user.password === password) {
                foundUser = user;
                break
            }
        }

        if (!foundUser) throw new Error("Неверный логин или пароль");
        this.currentUser = foundUser;
        this.save();
        return foundUser;
    }

    logout() {
        this.currentUser = null;
        this.save();
    }

    addBook(data) {
        const title = (data.title || "").trim();
        const author = (data.author || "").trim();
        const year = Number(data.year);
        const genre = data.genre || "";
        const allowedGenres = ["Роман", "Фантастика", "Повесть"];


        if (title.length < 2) throw new Error("Название должно быть от 2 символов");
        if (author === "") throw new Error("Укажите автора");
        if (!Number.isInteger(year) || year < 1450 || year > 2026) throw new Error("Год должен быть целым числом от 1450 до 2026");
        if (!allowedGenres.includes(genre)) throw new Error("Выберите жанр из списка");  
        
        let maxId = 0;
        for (const book of this.books) {
            if (book.id > maxId) {
                maxId = book.id;
            }
        }

        const newBook = {
            id: maxId + 1,
            title: title,
            author: author,
            year: year,
            genre: genre,

            available: true,
            rating: Number(data.rating) || 0,
        };

        this.books.push(newBook);
        this.save();
        return newBook
    }

    getHistory(userId) {
        const result = [];
        for (const l of this.loans) {
            if (l.userId === userId && l.returnedAt !== null) {
                result.push(l);
            }
        }
        return result;
    }

    returnBook(loanId) {
        if (!this.currentUser) throw new Error("Войдите в аккаунт");
        let fLoan = null;

        for (const l of this.loans) {
            if (l.id === loanId) {
                fLoan = l;
                break;
            }
        }

        if (!fLoan) throw new Error("Нет записи выдачи данной книги");
        if (fLoan.userId !== this.currentUser.id) throw new Error("Это книга другого пользователя!");
        if (fLoan.returnedAt !== null) throw new Error("Книга уже возвращена");
        fLoan.returnedAt = new Date().toISOString().slice(0, 10);

        for (const b of this.books) {
            if (b.id === fLoan.bookId) {
                b.available = true;
                break
            }
        }

        this.save();
        return fLoan;
    }

    rateLoan(loanId, rating) {
        let sum = 0, count = 0;
        if (!this.currentUser) throw new Error("Войдите в аккаунт");

        const numRating = Number(rating);
        if (!Number.isInteger(numRating) || numRating < 1 || numRating > 5) throw new Error("Оценка должна быть от 1 до 5");

        let fLoan = null;
        for (const l of this.loans) {
            if (l.id === loanId) {
                fLoan = l;
                break
            }
        }

        if (!fLoan) throw new Error("Нет записи выдачи данной книги");
        if (fLoan.userId !== this.currentUser.id) throw new Error("Нельзя оценить чужую выдачу");
        if (fLoan.returnedAt === null) throw new Error("Сначала верните книгу");
        if (fLoan.rating !== null) throw new Error("Книга оценена");
        fLoan.rating = numRating;

        for (const l of this.loans) {
            if (l.bookId === fLoan.bookId && l.rating !== null) {
                sum += l.rating;
                count += 1
            }
        }

        for (const b of this.books) {
            if (b.id === fLoan.bookId) {
                b.rating = Math.round((sum/count) * 10) / 10;
                break
            }
        }

        this.save();
        return fLoan;
    }

    //library.find().length
    //library.find({ query: "БУЛ" }).map(b =>b.title)
    //library.find({ genre: "Повесть" }).length
    //library.find({ query: "гипер", genre: "Роман" }).length
    //library.find({ sortKey: "title"}).map(b => b.title)
    //library.find({ sortKey: "year",sortDir: -1 })[0].title
};