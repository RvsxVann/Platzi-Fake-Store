import NavbarComponents from "./components/NavbarComponents";
import { Outlet } from "react-router-dom";
import AuthProvider from "./contexts/AuthContext";
import CartProvider from "./contexts/CartContext";

export default function Template() {
  return(
    <>
    {/* panggil provider context, agar context dapat digunakan*/}
    <AuthProvider>
        <CartProvider>
      {/* memanggil component yg akan ada di semua halaman */}
      <NavbarComponents />
      {/* wadah dinamis, sama kaya @yield di laravel */}
      <Outlet />
      </CartProvider>
    </AuthProvider>
    </>
  )
}
