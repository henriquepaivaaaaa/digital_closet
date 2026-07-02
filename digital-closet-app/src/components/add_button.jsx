import { Link } from "react-router-dom"
import { useState } from "react"
import { IoAddCircleOutline } from "react-icons/io5";
import "./add_button.css"


function AddButton ({onClick}) {

    return (

        <button 
            className="add_item"
            onClick={onClick}
        >
            <div className="additem_text">
                Add Item
            </div>
            <IoAddCircleOutline className="add_icon" />

        </button>
    )
}


export default AddButton;