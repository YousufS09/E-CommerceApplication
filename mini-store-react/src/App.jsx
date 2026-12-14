import {products} from './data/product.js'
import {ProductCard} from './components/ProductCard.jsx'
import './App.css'

function App() {
  
  return (
    <div className="product-grid">
      {products.map((product) => {
        return <ProductCard name={product.name} price={product.price} emoji={product.emoji} inStock={product.inStock} key={product.id}/>})}
    </div>
  )
}

export default App;
