import React, { useEffect, useState } from 'react'

const ProductCatalog = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
        .then((data) => {
            setProducts(data);
            setLoading(false);
        })
        .catch(() => {
            setError("Unable to load products.");
            setLoading(false)
        })
    }, [])

    if(loading){
        return <h2>Loading Products...</h2>
    }

    if(error){
        return <h2>{error}</h2>
    }


  return (
    <div className='products'>
        {products.map((product) => (
            <div
                key={product.id}
                className='product-card'>
                    <img src={product.image} alt={product.title} />
                    <h3>
                        {product.title.length > 40
                            ? product.title.substring(0, 40) + "..."
                            : product.title
                        }
                    </h3>
                    <p>
                        Category: {product.category}
                    </p>
                    <p>
                        Price: ${product.price}
                    </p>
                    <p>
                        Rating: {product.rating.rate}
                    </p>
                </div>
        ))}
    </div>
  )
}

export default ProductCatalog