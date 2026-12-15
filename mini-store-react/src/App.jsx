import {products} from './data/product.js';
import {ProductCard} from './components/ProductCard.jsx';
import { useState } from 'react';
import './App.css';

function App() {
  const [search , setSearch] = useState('');
  
  function handleChange(event){
    setSearch(event.target.value);
    console.log(event.target.value);
  }

  let filteredProducts = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="product-grid">
      <input type="text" placeholder="Search Products" value={search} onChange={handleChange} />
      {filteredProducts.map((filteredProduct) => {
        return <ProductCard name={filteredProduct.name} price={filteredProduct.price} emoji={filteredProduct.emoji} inStock={filteredProduct.inStock} key={filteredProduct.id}/>})}
    </div>
  ) 
}

export default App;