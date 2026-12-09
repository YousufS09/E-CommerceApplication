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
    console.log(items);
    items.addEventListener('click' , ((event)=> {
      // console.log(event.target.tagName);
      // console.log(event);
      let current = event.target;
      while(current != null){
        console.log(current.className);
        current = current.parentElement;
      }
      
      console.log("target:", event.target, "| listener on:", event.currentTarget)
      let close = event.target.closest(".add-btn");
      
      if(close === null){
        return null ;
      }

      let buttonId = Number(close.dataset.id);
      // Number(buttonId);
      console.log(typeof buttonId);

      let product = products.find((prod)=> {
        console.log(typeof prod.id);
        return prod.id === buttonId});
        
      let existing = cart.find((cartItem) => {
        console.log(typeof cartItem.id);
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
    // console.log(sortElement.value);
    // const copyOfProducts = [...products];
    // console.log(copyOfProducts);
    // console.log(products);

    // copyOfProducts.sort((productCompare1, productCompare2) => productCompare1.price - productCompare2.price);
    // console.log(copyOfProducts)
    // renderProducts(copyOfProducts)
    applyFilters()
  });

    let activeCategory = "" ;
    // console.log(activeCategory )

    const allCategories = products.map((p) => p.category);
    // console.log(allCategories);
    let check = allCategories.filter((categoryItem , position) => {
      // let value = allCategories.indexOf(categoryItem)
      // console.log(position + " " + categoryItem + " " + value);
      return allCategories.indexOf(categoryItem) == position;
      
      // if(allCategories.indexOf(categoryItem) == )
      //   return true;
      
      // return false;
    });
    //console.log(check);
    let categoryButtons = check.map((item) => `<button class="category-btn" data-category = "${item}">${item}</button>`);
    let c = categoryButtons.join("");
    let category = document.getElementById("category-buttons");
    category.innerHTML = c;
    // console.log(category);
    let category_btns = document.querySelectorAll(".category-btn");
    // console.log(category_btns);
    category_btns.forEach((button) => button.addEventListener('click' , () => {
      // let btn_catgry =  button.dataset.category;
      activeCategory = button.dataset.category;
      category_btns.forEach((category_btn)=>{
        if(category_btn.classList.contains("active")){
          category_btn.classList.remove('active');
        }
      })
      button.classList.add('active');
      // console.log(activeCategory)
    // console.log(btn_catgry);
    // let catgy = products.filter((p) => btn_catgry ===  p.category)
    // // console.log(catgy);
    // renderProducts(catgy);
    applyFilters();
    }))

    let searchInput = document.getElementById("search");
    let noResults = document.getElementById("no-results");
    function applyFilters(){
        let sortDropDown = sortElement.value;
        console.log(sortDropDown);
        let baseList = products
          if(activeCategory)
            baseList =  products.filter((p)=>p.category === activeCategory);
          // console.log(baseList)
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
        console.log(copyOfMatches);

        if(sortDropDown == "price-asc")
          copyOfMatches.sort((productCompare1, productCompare2) => productCompare1.price - productCompare2.price);
        else if(sortDropDown == "price-desc")
          copyOfMatches.sort((productCompare1, productCompare2) => productCompare2.price - productCompare1.price);
        else  if(sortDropDown == "rating")
          copyOfMatches.sort((productCompare1, productCompare2) => productCompare2.rating - productCompare1.rating);
        // else
          
        
        // console.log(matches);
        renderProducts(copyOfMatches);
    }
        searchInput.addEventListener('input' , () => {
          applyFilters();
      });

    // const prod = [
    //   { id: 1, name: "Wireless Headphones", price: 2499, category: "Electronics", rating: 4.5, inStock: true,  emoji: "🎧" },
    //   { id: 2, name:  "Smart Watch",         price: 5999, category: "Electronics", rating: 4.7, inStock: false, emoji: "⌚" },
    //   { id: 3, name: "Bluetooth Speaker",   price: 1899, category: "Electronics", rating: 4.3, inStock: true,  emoji: "🔊" },
    // ];

    // let prod = products.slice(-7,-1 )

    const cart = [];
    let emptyMessage = document.getElementById("empty-msg");
    function renderCart(){
      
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
      console.log("Count: " +  cart_count.textContent);
      const totalPrice = cart.reduce((sum,item) => sum + item.price * item.qty,0);
      console.log("totalPrice: " + totalPrice);

      const cartTotalPrice = document.getElementById("cart-total");
      cartTotalPrice.textContent = totalPrice.toFixed(2);
      console.log(cartTotalPrice.textContent);
      // console.log(cart);
  }

    const cartItems = document.getElementById("cart-items");
    cartItems.addEventListener('click' , (event)=>{
      let clicked = event.target.closest(".qty-btn , .remove-btn");

      if(clicked === null)
        return

      const action = clicked.dataset.action;
      const itemId = Number(clicked.dataset.id);
      let entry = cart.find((cartItem)=>cartItem.id === itemId)
      if(action && action === "increase")
        entry.qty += 1
    })
    renderCart()

    function renderProducts(p){
        // console.log(p.length);
          
        
        
        // console.log(items);
        // items.value = p;
        // console.log(items.value)
        // let specificItems = document.createElement("p")
        // // items.appendChild(specificItems)
        // // specificItems.innerHTML = `<p>${p}</p>`

        // const cardText =  `<div class="product-card"><p class="product-name">${products[0].name}</p> <p class="product-price">${products[0].price}</p> <p class="product-image">${products[0].emoji}</p> <p class="product-meta">${products[0].category} ${products[0].rating}</p> <button class="add-btn">Add</button> </div>`
        // console.log(cardText)

        let names = p.map(i => `<div class="product-card"><p class="product-name">${i.name}</p> <p class="product-price">${i.price}</p> <p class="product-image">${i.emoji}</p> <p class="product-meta">${i.category} ${i.rating}</p> <button class="add-btn" data-id="${i.id}">Add</button> </div>`);
        // console.log(names)
        let newNames = names.join("");
        // console.log(newNames)

        items.innerHTML = newNames;
        // console.log(items.innerHTML)
    }
      
    renderProducts(products);

