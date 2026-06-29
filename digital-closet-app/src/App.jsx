import {BrowserRouter, Routes, Route} from "react-router-dom";

import Home from "./pages/Home";
import Tshirts from "./pages/Tshirts";
import Hoodies from "./pages/Hoodies";
import Jackets from "./pages/Jackets";
import Pants from "./pages/Pants";
import Shoes from "./pages/Shoes";
import Headwear from "./pages/Headwear";
import Accessories from "./pages/Accessories";
import Other from "./pages/Other";

import "./App.css";
import Navbar from "./components/Navbar";

function App () {
  return (
    <BrowserRouter>
      
      <Navbar />
      
      <Routes>
        <Route path = "/Home" element={<Home />} />
        <Route path = "/Tshirts" element={<Tshirts />} />
        <Route path = "/Hoodies" element={<Hoodies />} />
        <Route path = "/Jackets" element={<Jackets />} />
        <Route path = "/Pants" element={<Pants />} />
        <Route path = "/Shoes" element={<Shoes />} />
        <Route path = "/Headwear" element={<Headwear />} />
        <Route path = "/Accessories" element={<Accessories />} />
        <Route path = "/Other" element={<Other />} />

      </Routes> 
    </BrowserRouter>
  );
}


export default App;