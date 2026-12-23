import { Route, Routes } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";


function App(){

  return(
    <>
    <Navbar/>
    <ProductList/>
    </>
  )
}

export default App;