import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropDownComponents({sortProducts}) {

  return (
    <Dropdown label="Urutkan Data" color="alternative" dismissOnClick={false}>
      <DropdownItem onClick={() => sortProducts("Harga Termurah")}>Harga Termurah</DropdownItem>
      <DropdownItem onClick={() => sortProducts("Harga Termahal")}>Harga Termahal</DropdownItem>
      <DropdownItem onClick={() => sortProducts("Alfabet A-Z")}>Alphabet A-Z</DropdownItem>
      <DropdownItem onClick={() => sortProducts("Alfabet Z-A")} >Alphabet Z-A</DropdownItem>
    </Dropdown>
  );
}