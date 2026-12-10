// חלק ב
const book = {
    title: "שמיים וארץ",
    author: "ליבי קליין",
    pages: 350,
    price: 80
};
console.log(`${book.title} - ${book.pages}`);
book.inStock = true;
book.price = 95;
console.log(book);
function bookCard(b) {
    return `
        <div style="
            border: 2px solid #444;
            border-radius: 14px;
            padding: 12px 16px;
            width: 220px;
            text-align: right;
        ">
            <h2>📘 ${b.title}</h2>
            <p>${b.author}</p>
            <p>${b.pages} עמודים</p>
            <p>💰 ${b.price} ש"ח</p>
        </div>
    `;
}
function createBook(title, author, pages, price = 50) {
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}
const book2 = createBook("מבוך הבדולח", "מיה קינן", 320, 55);
document.body.innerHTML = `
    <div style="
        display: flex;
        gap: 20px;
        align-items: flex-start;
    ">
        ${bookCard(book)}
        ${bookCard(book2)}
    </div>
`;


