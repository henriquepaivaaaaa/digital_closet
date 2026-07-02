import AddButton from "../components/add_button";
import AddItemModal from "../components/AddItemModal";
import { useState } from "react";

function Pants () {
    
    const [showModal, setShowModal] = useState(false);
    
    return(
        <>
            <h1 className="headers">Pants/Shorts</h1>
            <div className="items-grid">
                <AddButton onClick={() => setShowModal(true)}/>
            </div>

            {showModal && (
                <AddItemModal
                    onClose={() => setShowModal(false)}
                />
            )}
        </>
    );


}

export default Pants;