import { Label, TextInput } from "flowbite-react";
import { IoIosSearch } from "react-icons/io";

export default function SearchComponents({processSearch}) {

  return (
    <div className="w-5xl">
      <TextInput id="email4" type="email" icon={IoIosSearch} placeholder="Cari Nama Produk" required 
      onKeyUp={(event) => processSearch(event)}
      />
    </div>
  );
}
