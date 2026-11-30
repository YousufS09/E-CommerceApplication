const products = [
  { id: 1, name: "Wireless Headphones", price: 2499, category: "Electronics", rating: 4.5, inStock: true,  emoji: "🎧" },
  { id: 2, name: "Smart Watch",         price: 5999, category: "Electronics", rating: 4.7, inStock: false, emoji: "⌚" },
  { id: 3, name: "Bluetooth Speaker",   price: 1899, category: "Electronics", rating: 4.3, inStock: true,  emoji: "🔊" },
  { id: 4, name: "Running Shoes",       price: 3299, category: "Clothing",    rating: 4.2, inStock: true,  emoji: "👟" },
  { id: 5, name: "Cotton T-Shirt",      price: 799,  category: "Clothing",    rating: 3.9, inStock: true,  emoji: "👕" },
  { id: 6, name: "Denim Jacket",        price: 2199, category: "Clothing",    rating: 4.4, inStock: true,  emoji: "🧥" },
  { id: 7, name: "Coffee Mug",          price: 349,  category: "Home",        rating: 4.8, inStock: true,  emoji: "☕" },
  { id: 8, name: "Desk Lamp",           price: 1299, category: "Home",        rating: 4.1, inStock: true,  emoji: "💡" }
];

const cart = [];

function renderProducts(p){
    console.log(p.length);
    let items = document.getElementById("product-list");
    items.value = p;
    console.log(items.value)
    // let specificItems = document.createElement("p")
    // items.appendChild(specificItems)
    // specificItems.innerHTML = `<p>${p}</p>`
}

renderProducts(products)