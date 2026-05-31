  import { useContext } from "react";
  import { CartContext } from "../contexts/CartContext";
  import { useNavigate } from "react-router-dom";


  export default function Struk() {
      const {cart, clearCart}= useContext(CartContext);
      const navigate = useNavigate();

      const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      
      const pajak = total * 0.11;
      const totaltambahpajak = total + pajak;

      function handleDone() {
          navigate("/");
          clearCart();
          localStorage.setItem("paymentStatus", "success")
      }

      return (
  <div className="p-4">
        <h2 className="text-xl font-bold mb-2">Checkout</h2>
        <ul>
          {cart.map((item, index) => {
              const hargaxQty = item.price * item.qty;
              return (
            <li>
              <img
                  height="50"
                  src={item.image}
                  width="50"
              />
              <div flex-1>
                  <p>{item.title}</p>
                  <p className="mt-1 mb-4">x{item.qty} : ${hargaxQty}</p>

              </div>
            </li>
  )})}
        </ul>
        <h1 className="font-bold mt-5">Detail Pembayaran</h1>
        <p>Total Harga Produk: ${total}</p>
        <p>Biaya Aplikasi: ${pajak}</p>
        <p>Total: ${totaltambahpajak}</p>


          <button onClick={handleDone} className="mt-6 px-4 py-2 bg-blue-600 text-white rounded">Selesaikan Pembayaran</button>
      </div>
    );
  }