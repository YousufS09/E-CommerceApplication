export function ProductCard({name,price,emoji,inStock}){
    
return(
    <div className="product-card">
    {name}
    {price.toFixed(2)}
    {emoji}
    <button type="button" disabled = {!inStock}>Add to Cart</button>
    </div>
);
}
