import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
        <Navbar/>

        <main className='page-conten'>
            <Outlet/>
        </main>
    </>
  )
}

export default Layout