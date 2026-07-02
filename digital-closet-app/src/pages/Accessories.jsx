import AddButton from "../components/add_button";
import AddItemModal from "../components/AddItemModal";
import { useState } from "react"


function Accessories () {
    
    const [showModal, setShowModal] = useState(false);
    
    return(
        <>
            <h1 className="headers">Accessories</h1>
            <div className="items-grid">
                <AddButton  onClick={() => setShowModal(true)}/>
            </div>

            {showModal && (
                <AddItemModal
                    onClose={() => setShowModal(false)}
                />
            )}
        </>
    
    );
}

export default Accessories;