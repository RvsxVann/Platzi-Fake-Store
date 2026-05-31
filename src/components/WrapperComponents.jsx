import { use, useState } from "react";
import CardComponent from "./CardComponents";
import CardCommerseComponent from "./CardCommerceComponents";
import ModalCartComp from "./ModalCartComp";

export default function WrapperComponent({ data, children, type }) {
    const [openModal,setOpenModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState({});
  
    function onCloseModal() {
      setOpenModal(false);
    }

    function handleAddToCart(item) {
      setOpenModal(true);
      setSelectedItem(item);
    }

  return (
    <div className="w-4xl block mx-auto">  
      {children}  
      <div className="grid grid-cols-4 gap-4 my-15">
            {data.map((item, index) => 
            type == "categoryProduct" ? (
              <CardComponent categoryProduct={item} key={index}/>
            ) : (
              <CardCommerseComponent product={item} key={index} handleAddToCart={handleAddToCart}/>
            ),
        )}
      </div>
         <ModalCartComp openModal={openModal} onCloseModal={onCloseModal} item={selectedItem} />
    </div>
  );
}