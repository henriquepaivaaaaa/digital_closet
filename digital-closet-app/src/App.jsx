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
import Sidebar from "./components/Sidebar";
import AddButton from "./components/add_button";


function App () {
  return (
    <BrowserRouter>
      <div className="applayout">
        <Sidebar />
        
        <main>
          <Routes>
            <Route path = "/home" element={<Home />} />
            <Route path = "/tshirts" element={<Tshirts />} />
            <Route path = "/hoodies" element={<Hoodies />} />
            <Route path = "/jackets" element={<Jackets />} />
            <Route path = "/pants" element={<Pants />} />
            <Route path = "/shoes" element={<Shoes />} />
            <Route path = "/headwear" element={<Headwear />} />
            <Route path = "/accessories" element={<Accessories />} />
            <Route path = "/other" element={<Other />} />
          </Routes> 
        </main>
      </div>
      
    </BrowserRouter>
  );
}


export default App;