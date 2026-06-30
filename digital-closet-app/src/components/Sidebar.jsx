import { Link } from "react-router-dom"
import { useState } from "react"
import { GiArmoredPants, GiRunningShoe, GiBandana, GiPoloShirt, GiHoodie, GiMonclerJacket, GiJewelCrown } from "react-icons/gi"
import { TfiHeadphone } from "react-icons/tfi"
import { SiHomeassistantcommunitystore } from "react-icons/si"


import "./Sidebar.css"

function Sidebar () {
    const [open, setOpen] = useState(false);
    
    return (
        <>
            <nav className={`sidebar ${open ? "open" : ""}`}>
                <div 
                    className="logo"
                    onClick={(() => setOpen(!open))}
                >
                    LOGO

                </div>
                
                <Link className="side_button" to="/home">
                    <SiHomeassistantcommunitystore className="icon" />
                    {open && <span className="text">Home</span>}
                </Link>
                <Link className="side_button" to="/tshirts">
                    <GiPoloShirt className="icon" />
                    {open && <span className="text">T-shirt</span>}
                </Link>
                <Link className="side_button" to="/hoodies">
                    <GiHoodie className="icon" /> 
                    {open && <span className="text">Hoodies/Sweaters</span>}
                </Link>
                <Link className="side_button" to="/jackets">
                    <GiMonclerJacket className="icon" />
                    {open && <span className="text">Jackets</span>}
                </Link>
                <Link className="side_button" to="/pants">
                    <GiArmoredPants className="icon" />
                    {open && <span className="text">Pants/Shorts</span>}
                </Link>
                <Link className="side_button" to="/shoes">
                    <GiRunningShoe className="icon" />
                    {open && <span className="text">Shoes</span>}
                </Link>
                <Link className="side_button" to="/headwear">
                    <GiBandana className="icon" />
                    {open && <span className="text">Headwear</span>}
                </Link>
                <Link className="side_button" to="/accessories">
                    <GiJewelCrown className="icon" />
                    {open && <span className="text">Accessories</span>}
                </Link>
                <Link className="side_button" to="/other">
                    <TfiHeadphone className="icon" />
                    {open && <span className="text">Other</span>}
                </Link> 
            </nav>
        </>
    );
}

export default Sidebar;