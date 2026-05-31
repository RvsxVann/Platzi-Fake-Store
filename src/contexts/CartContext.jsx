import { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(product, qty) {
    setCart((prev) => {
      // array find untuk mengecek jika ada id product yang dipilih sudah ada di state
      const exist = prev.find((item) => item.id == product.id);
      if (exist) {
        // update qty dari product id yg udah ada
        return prev.map((item) => {
          if (item.id == product.id) {
            return { ...item, qty: item.qty + qty };
          } else {
            return item;
          }
        });
      }
       // jika tidak ada product id tsb, maka tambahkan tab baru
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.images ? product.images[0] : "",
          qty: qty,
        },
      ];
    });
  }

  function addQty(productId) {
    setCart ((prev) => {
      // Cari product yg akan di update Qty nya
      return prev.map((item) => {
        if (item.id == productId) {
          return {...item, qty: item.qty+1}
        } else {
          return item;
        }
      })
    })
  }


  function minQty(productId) {
    setCart ((prev) => {
      // Cari product yg akan di update Qty nya
      return prev.map((item) => {
        if (item.id == productId) {
          if (item.qty > 1) {
            return {...item, qty: item.qty-1}
        } else {
          // kalau Qty saat ini <1, jangan di kurangi Qty nya agar tidak mines
          return item;
        }
        } else {
        return item;
        }
      });
    });
  }

  function deleteProduct(productId) {
    // filter : mencari data, cari selain yang mau dihapus, update ke state
    setCart((prev) => prev.filter((item) => item.id != productId));
  }

  function deleteAll() {
    // kosongkan cart
    setCart([]);
  }

  useEffect (() => {
    console.log(cart);
  }, [cart]);

  function clearCart() {
    setCart([]);
  }

  return (
    <>
       <CartContext.Provider value = {{cart, addToCart, addQty, minQty, deleteProduct, deleteAll, clearCart }}>
        {children}
       </CartContext.Provider>
    </>
  )
 
}
