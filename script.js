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

    let items = document.getElementById("product-list");
    items.addEventListener('click' , ((event)=> {
      let close = event.target.closest(".add-btn");
      if(close === null){
        return;
      }

      let buttonId = Number(close.dataset.id);

      let product = products.find((prod)=> {
        return prod.id === buttonId});
        
      let existing = cart.find((cartItem) => {
        return cartItem.id === buttonId;
      })
      
      if(existing){
        existing.qty += 1
      }
      else{
        cart.push({id : product.id , name : product.name , price : product.price , qty : 1});
      }
    
      renderCart()
    }))

    
    let sortElement = document.getElementById('sort')
    sortElement.addEventListener('change', () => {
    applyFilters()
  });

    let activeCategory = "" ;

    const allCategories = products.map((p) => p.category);
    let check = allCategories.filter((categoryItem , position) => {
      return allCategories.indexOf(categoryItem) == position;
    });
    let categoryButtons = check.map((item) => `<button class="category-btn" data-category = "${item}">${item}</button>`);
    let c = categoryButtons.join("");
    let category = document.getElementById("category-buttons");
    category.innerHTML = c;
    let category_btns = document.querySelectorAll(".category-btn");
    category_btns.forEach((button) => button  .addEventListener('click' , () => {
      activeCategory = button.dataset.category;
      category_btns.forEach((category_btn)=>{
        if(category_btn.classList.contains("active")){
          category_btn.classList.remove('active');
        }
      })
      button.classList.add('active');
    applyFilters();
    }))

    let searchInput = document.getElementById("search");
    let noResults = document.getElementById("no-results");
    function applyFilters(){
        let sortDropDown = sortElement.value;
        let baseList = products
          if(activeCategory)
            baseList =  products.filter((p)=>p.category === activeCategory);
          let matches  = baseList.filter((baseProduct)=>{
            let query = searchInput.value.toLowerCase().trim();
            if(baseProduct.name.toLowerCase().trim().includes(query))
              return true;
            return false;
        });
        if(matches.length === 0)
          noResults.hidden = false;
        else
          noResults.hidden = true;
        let copyOfMatches = [...matches];

        if(sortDropDown == "price-asc")
          copyOfMatches.sort((productCompare1, productCompare2) => productCompare1.price - productCompare2.price);
        else if(sortDropDown == "price-desc")
          copyOfMatches.sort((productCompare1, productCompare2) => productCompare2.price - productCompare1.price);
        else  if(sortDropDown == "rating")
          copyOfMatches.sort((productCompare1, productCompare2) => productCompare2.rating - productCompare1.rating);
        renderProducts(copyOfMatches);
    }
        searchInput.addEventListener('input' , () => {
          applyFilters();
      });

    const cart = [];
    let emptyMessage = document.getElementById("empty-msg");
    function renderCart(){
      checkoutMessage.textContent = "";
      let newCart = cart.map(i=> `<div class="cart-item"> <div class="cart-item-info"><strong>${i.name}</strong> <small>${i.qty * i.price}</small></div><div class="qty-controls"><button class="qty-btn" data-id="${i.id}" data-action="decrease">-</button> <span>${i.qty}</span><button class="qty-btn" data-id="${i.id}" data-action="increase">+</button> <button class="remove-btn" data-id="${i.id}" data-action="remove">x</button></div></div>`);
    
      let joinedNewCart = newCart.join('');
      cartItems.innerHTML = joinedNewCart;

      if(cart.length === 0)
        emptyMessage.hidden = false;
      else
        emptyMessage.hidden = true;

      const count =cart.reduce((sum,item) => sum + item.qty,0);
      const cart_count = document.getElementById("cart-count");
      cart_count.textContent = count;
      const totalPrice = cart.reduce((sum,item) => sum + item.price * item.qty,0);

      const cartTotalPrice = document.getElementById("cart-total");
      cartTotalPrice.textContent = totalPrice.toFixed(2);
  }

    const cartItems = document.getElementById("cart-items");
    cartItems.addEventListener('click' , (event)=>{
      let clicked = event.target.closest(".qty-btn , .remove-btn");

      if(clicked === null)
        return

      const action = clicked.dataset.action;
      const itemId = Number(clicked.dataset.id);
      let entry = cart.find((cartItem)=>cartItem.id === itemId)
      if(entry && action && action === "increase")
        entry.qty += 1;

      else if(entry && action && action === "decrease"){
        if(entry.qty > 1){
          entry.qty -= 1;
        }
      }
      
      else if(entry && action && action === "remove"){
        const position = cart.indexOf(entry);
        cart.splice(position, 1)
      }
      renderCart()
    })
    const checkoutMessage = document.getElementById("checkout-message");
const checkout = document.getElementById("checkout-btn");
checkout.addEventListener("click" , () =>{
  if(cart.length === 0){
    checkoutMessage.textContent = "Cart is Empty";
    return;
  }
  else{
    checkoutMessage.textContent ="";
  }

  const hasOutOfStock = cart.some((cartItem)=>{
    const item = products.find((productItem) =>cartItem.id === productItem.id);
    return item.inStock === false;})

  if(hasOutOfStock === true)
    checkoutMessage.textContent = "Remove the out-of-stock item to place your order.";
  else
    checkoutMessage.textContent = "Order Placed";
})

    function renderProducts(p){
        let names = p.map(i => `<div class="product-card ${i.inStock === false ? "is-out" : ""}"><p class="product-name">${i.name}</p> <p class="product-price">${i.price}</p> <p class="product-image">${i.emoji}</p> <p class="product-meta">${i.category} ${i.rating}</p>  ${i.inStock === false ? '<p class="out-of-stock">Out of stock</p>' : ""}<button class="add-btn" data-id="${i.id}" ${i.inStock === false? "disabled" : " "} >Add</button> </div>`);
        let newNames = names.join("");
        items.innerHTML = newNames;
    } 
    renderProducts(products);

