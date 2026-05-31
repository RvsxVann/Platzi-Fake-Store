import { Card, Button, ButtonGroup } from "flowbite-react";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { FaMinus, FaPlus } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CardCartComponent() {
    const {cart, addQty, minQty, deleteProduct, deleteAll}= useContext(CartContext);
    const navigate = useNavigate();

    function handleCheckout() {
        navigate("/struk");
    }

    return (
        
    <Card className="block mx-auto w-4xl mt-20">
      <div className="mb-4 flex items-center justify-between">
        <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Keranjang</h5>
        <div onClick={deleteAll} className="text-sm font-medium text-red-600 hover:underline dark:text-red-500">
          Hapus Semua
        </div>
      </div>
      <div className="flow-root">

        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {
                cart.map((item, index) => (
        <li className="py-3 sm:py-4">
            <div className="flex items-center space-x-4">
              <div className="shrink-0">
                <img
                  alt={item.title}
                  height="50"
                  src={item.image}
                  width="50"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                <p className="truncate text-sm text-gray-500 dark:text-gray-400"><b>x{item.qty}</b></p>
              </div>
              <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">${item.price}</div>
            </div>
                <div className="flex justify-end">
                <ButtonGroup outline>
                        <Button onClick={() => minQty(item.id)}><FaMinus className="me-2 h-4 w-4" /></Button>
                        <Button disabled>{item.qty}</Button>
                        <Button onClick={() => addQty(item.id)}><FaPlus className="me-3 h-4 w-4"/></Button>
                     </ButtonGroup>
                     <FaTrash onClick={() => deleteProduct(item.id)} className="text-red-500 text-xl ms-2 mt-2"  />
                 </div>
          </li>
        ))
    }

 
        </ul>
      </div>
        <div className="flex justify-end">
            <Button color="green" onClick={handleCheckout}>Checkout</Button>
        </div>
    </Card>
  );
}