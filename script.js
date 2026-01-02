let user = JSON.parse(localStorage.getItem("user"));

const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");

if (user) {
    loginLink.style.display = "none";
    logoutLink.style.display = "inline";
}

// Fetch books
fetch('/api/books')
.then(res => res.json())
.then(data => {
    const booksDiv = document.getElementById("books");

    data.forEach(book => {
        let div = document.createElement("div");
        div.className = "book";

        div.innerHTML = `
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p>₹${book.price}</p>
            <button onclick='addToCart(${JSON.stringify(book)})'>Add to Cart</button>
        `;

        booksDiv.appendChild(div);
    });
});

function addToCart(book) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(book);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

function logout() {
    localStorage.removeItem("user");
    window.location.reload();
}
