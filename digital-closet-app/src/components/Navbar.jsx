import { Link } from "react-router-dom"

function Navbar () {
    return (
        <nav>
            <Link to="/Home">Home</Link> | {" "}
            <Link to="/Tshirts">Tshirts</Link> | {" "}
            <Link to="/Hoodies">Hoodies/Sweaters</Link> | {" "}
            <Link to="/Jackets">Jackets</Link> | {" "}
            <Link to="/Pants">Pants/Shorts</Link> | {" "}
            <Link to="/Shoes">Shoes</Link> | {" "}
            <Link to="/Headwear">Headwear</Link> | {" "}
            <Link to="/Accessories">Accessories</Link> | {" "}
            <Link to="/Other">Other</Link> | {" "}
        </nav>

    );
}

export default Navbar;