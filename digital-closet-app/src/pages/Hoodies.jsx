import AddButton from "../components/add_button";
import AddItemModal from "../components/AddItemModal"
import { useState } from "react"


function Hoodies() {
    
    const [showModel, setShowModal] = useState(false);
    
    return(
        <>
            <h1 className="headers">Hoodies/Sweaters</h1>
            <div className="items-grid">
                <AddButton onClick={() => setShowModal(true)}/>
            </div>
            
            {showModel && (
                <AddItemModal
                    onClose={() => setShowModal(false)}
                />
            )}

        </>
    );

}

export default Hoodies;
