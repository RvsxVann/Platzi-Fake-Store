import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Product from "../pages/products";
import Profile from "../pages/profile";
import Template from "../Template"; 
import CategoryProducts from "../pages/CategoryProducts"; // Adjust path as needed
import Login from "../pages/Login"
import Cart from "../pages/Cart"
import { auth} from "../middleware/auth"
import Struk from "../pages/Struk";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    loader: auth,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/products",
        element: <Product />
      },
      {
        path:"/user",
        element: <Profile />
      },
      {
        path: "/product/category/:categoryId",
        element: <CategoryProducts />,
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/cart",
        element: <Cart />
      },
      {
        path: "/struk",
        element: <Struk />
      }
    ]
  },
])
