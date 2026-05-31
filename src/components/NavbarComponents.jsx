import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import imgLogo from "../assets/logo.png";
import { FcPaid } from "react-icons/fc";
import { Link } from "react-router-dom";

import { Button } from "flowbite-react";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../contexts/CartContext";
import { Badge } from "flowbite-react";

export default function NavbarComponents() {
  const {isLogin, logout} = useContext(AuthContext);
  const {cart} = useContext(CartContext);


  const navigate = useNavigate();
  
  function handleLogout() {

    
    // panggil func logout dari context
    logout();
    // context tdk bisa menggunakan navigate redirect, disimpan di comp/page
    navigate("/login");
  }

  return (
    <div>
      <Navbar fluid rounded>
        <NavbarBrand href="https://flowbite-react.com">
          <img src={imgLogo} className="mr-3 h-6 sm:h-9" />
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            Platzi Fake Store
          </span>
        </NavbarBrand>
        <div className="flex md:order-2">
          <Link to="/cart">
          <Badge color="failure" className="rounded-full absolute top-3 right-4xl">{cart.length}</Badge>
            <FcPaid className="text-4xl me-2 pt-2" />
          </Link>
          <Dropdown
            arrowIcon={false}
            inline
            label={
              <Avatar
                alt="User settings"
                img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                rounded
              />
            }
          >
            <DropdownHeader>
              <span className="block text-sm">Bonnie Green</span>
              <span className="block truncate text-sm font-medium">
                name@flowbite.com
              </span>
            </DropdownHeader>
            <DropdownItem as={Link} to={"/"}>
              Dashboard
            </DropdownItem>
            <DropdownItem>Settings</DropdownItem>
            <DropdownItem as={Link} to="/user">
              Profile
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem>Sign out</DropdownItem>
          </Dropdown>

          {isLogin != null && (
            <Button color="red" className="ms-3" onClick={handleLogout}>
              Logout
            </Button>
          )}

          <NavbarToggle />
        </div>
      </Navbar>
    </div>
  );
}
