import {BrowserRouter, Routes, Route} from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Closet from "./pages/Closet";
import Favorites from "./pages/Favorites";
import Tshirts from "./pages/Tshirts";
import Hoodies from "./pages/Hoodies";
import Jackets from "./pages/Jackets";
import Pants from "./pages/Pants";
import Shoes from "./pages/Shoes";
import Headwear from "./pages/Headwear";
import Accessories from "./pages/Accessories";
import Other from "./pages/Other";
import ItemDetail from "./components/ItemDetail"


import "./App.css";
import Sidebar from "./components/Sidebar";
import AddButton from "./components/add_button";


function App () {

  const [sidebarOpen, setSideBarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="applayout">
        <Sidebar  open={sidebarOpen} setOpen={setSideBarOpen} />
        
        <main className={sidebarOpen ? "shifted" : ""} >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            
            <Route path = "/closet" element={<Closet />} />
            <Route path = "/favorites" element={<Favorites />} />
            <Route path = "/tshirts" element={<Tshirts />} />
            <Route path = "/hoodies" element={<Hoodies />} />
            <Route path = "/jackets" element={<Jackets />} />
            <Route path = "/pants" element={<Pants />} />
            <Route path = "/shoes" element={<Shoes />} />
            <Route path = "/headwear" element={<Headwear />} />
            <Route path = "/accessories" element={<Accessories />} />
            <Route path = "/other" element={<Other />} />
            <Route path = "/item/:item_id" element={<ItemDetail />} />
          </Routes> 
        </main>
      </div>
      
    </BrowserRouter>
  );
}


export default App;