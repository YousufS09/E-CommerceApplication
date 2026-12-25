import {products} from './data/product.js';
import {ProductCard} from './components/ProductCard.jsx';
import { useState } from 'react';
import './App.css';

function App() {
  const [search , setSearch] = useState('');
  const [cart , setCart] = useState([]);

  
  function handleAddToCart(product){
    //products id , name , price , qty;
    const cartItem = {id : product.id , name : product.name , price : product.price , quantity : 1};
    const existingItem = cart.find((c) =>{
      return c.id === product.id;
    })

    if(existingItem)
      cartItem.quantity+=1
    else{
      const newCart = [...cart, cartItem];
      setCart(newCart);
    }
      

  }

  function handleChange(event){
    setSearch(event.target.value);
  }

  let filteredProducts = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="product-grid">
      <input type="text" placeholder="Search Products" value={search} onChange={handleChange} />{filteredProducts.length === 0 &&  <p>No products found.</p>}
      {filteredProducts.map((filteredProduct) => {
        return <ProductCard name={filteredProduct.name} price={filteredProduct.price} emoji={filteredProduct.emoji} inStock={filteredProduct.inStock} key={filteredProduct.id} onAddToCart={handleAddToCart} product={filteredProduct}/>})}
    </div>
  )
}

export default App;