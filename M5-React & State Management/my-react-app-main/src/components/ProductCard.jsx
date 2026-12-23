import React, { useState } from 'react'

const ProductCard = () => {

    const [quantity, setQuantity] = useState(1);
    const [favorite, setFavorite] = useState(false);
    const [stock, setStock] = useState(10);
  return (
    <div className='product-card'>
        <img src="https://picsum.photos/350" alt="Product" />

        <h2>Wireless Mouse</h2>
        <h3>$999</h3>
        <p>Quantity: {quantity}</p>
        <p>Stock Left: {stock}</p>
        <p>
            {stock>0 ? "In Stock" : "Out of Stock"}
        </p>

        <div className='buttons'>
                <button onClick={() => {if(quantity>1){
                    setQuantity(quantity-1)
                }}}>-</button>
                <button onClick={() => setQuantity(quantity+1)}>+</button>
                <button onClick={() => setFavorite(!favorite)}>{favorite ? "❤️ Favorited" : "🤍 Add to Favorites"}</button>
                <button
                disabled={stock === 0}
                onClick={() => {
                    if(stock > 0){
                        setStock(stock-1)
                    }
                }}>Buy Now</button>
        </div>
    </div>
  )
}

export default ProductCard