import React from 'react'
import { useDispatch } from 'react-redux'
import { addItem, removeItem } from '../redux/cartSlice.js';

const ProductList = () => {

    const dispatch = useDispatch();

  return (
    <div>
        <h2>Products</h2>

        <button onClick={() => dispatch(addItem())}>
            Add Item
        </button>

        <button onClick={() => dispatch(removeItem())}>
            Remove Item
        </button>
    </div>
  )
}

export default ProductList