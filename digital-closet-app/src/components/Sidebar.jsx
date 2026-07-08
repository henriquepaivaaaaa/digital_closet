import { Link } from "react-router-dom"
import { GiArmoredPants, GiRunningShoe, GiBandana, GiPoloShirt, GiHoodie, GiMonclerJacket, GiJewelCrown } from "react-icons/gi"
import { TfiHeadphone } from "react-icons/tfi"
import { SlArrowLeftCircle } from "react-icons/sl";
import { SiHomeassistantcommunitystore } from "react-icons/si"
import { GiClosedDoors } from "react-icons/gi";
import { IoHeartOutline } from "react-icons/io5";


import "./Sidebar.css"

function Sidebar({ open, setOpen }) {

    return (
        <>
            <nav className={`sidebar ${open ? "open" : ""}`}>
    
                <div 
                    className="logo"
                    onClick={(() => setOpen(!open))}
                >
                    CLOS1T

                </div>
                
                <Link className="side_button" to="/dashboard">
                    <SiHomeassistantcommunitystore className="icon" />
                    <span className="text">Dashboard</span>
                </Link>

                <Link className="side_button" to="/closet">
                    <GiClosedDoors className="icon" />
                    <span className="text">Closet</span>
                </Link>
                <Link className="side_button" to="/favorites">
                    <IoHeartOutline className="icon" />
                    <span className="text">Favorites</span>
                </Link>
                <Link className="side_button" to="/tshirts">
                    <GiPoloShirt className="icon" />
                    <span className="text">T-shirt</span>
                </Link>
                <Link className="side_button" to="/hoodies">
                    <GiHoodie className="icon" /> 
                    <span className="text">Hoodies/Sweaters</span>
                </Link>
                <Link className="side_button" to="/jackets">
                    <GiMonclerJacket className="icon" />
                    <span className="text">Jackets</span>
                </Link>
                <Link className="side_button" to="/pants">
                    <GiArmoredPants className="icon" />
                    <span className="text">Pants/Shorts</span>
                </Link>
                <Link className="side_button" to="/shoes">
                    <GiRunningShoe className="icon" />
                    <span className="text">Shoes</span>
                </Link>
                <Link className="side_button" to="/headwear">
                    <GiBandana className="icon" />
                    <span className="text">Headwear</span>
                </Link>
                <Link className="side_button" to="/accessories">
                    <GiJewelCrown className="icon" />
                    <span className="text">Accessories</span>
                </Link>
                <Link className="side_button" to="/other">
                    <TfiHeadphone className="icon" />
                    <span className="text">Other</span>
                </Link> 
            </nav>
        </>
    );
}

export default Sidebar;