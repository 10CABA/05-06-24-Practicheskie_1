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
    }

    //library.find().length
    //library.find({ query: "БУЛ" }).map(b =>b.title)
    //library.find({ genre: "Повесть" }).length
    //library.find({ query: "гипер", genre: "Роман" }).length
    //library.find({ sortKey: "title"}).map(b => b.title)
    //library.find({ sortKey: "year",sortDir: -1 })[0].title
}