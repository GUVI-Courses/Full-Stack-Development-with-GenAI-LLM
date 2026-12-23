import React from 'react'
import { useSelector } from 'react-redux'

const Navbar = () => {

    const count = useSelector((state) => state.cart.count);

  return (
        <nav className='navbar'>
            <h2>Shoppling Cart</h2>
            <h3>Cart: {count}</h3>
        </nav>
  )
}

export default Navbar