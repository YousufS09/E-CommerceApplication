export function ProductCard(props)
{
 return(
    <div className="product-card">
      {props.emoji}
      {props.name}
      {props.price}
      <button type="button" onClick={()=> props.onAddToCart(props.product)}>Add to Cart</button>
    </div>
 )
}