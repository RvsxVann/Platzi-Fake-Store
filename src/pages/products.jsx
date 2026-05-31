import { useEffect, useState } from "react";
import { Card, Button, Spinner } from "flowbite-react";
import SearchComponents from "../components/SearchComponents";
import DropDownComponents from "../components/DropDownComponents";
import WrapperComponents from "../components/WrapperComponents";
import PaginationComponents from "../components/PaginationComponents";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page) => {
    setCurrentPage(page);
  
    const limit = 8;
    const offset = (page - 1) * limit;
  
    const url = search
      ? `https://api.escuelajs.co/api/v1/products?title=${search}&limit=${limit}&offset=${offset}`
      : `https://api.escuelajs.co/api/v1/products?limit=${limit}&offset=${offset}`;
  
    getDataProducts(url);
  };
  

  function processSearch(event) {
    const value = event.target.value;
    setSearch(value);
    setCurrentPage(1);
  
    getDataProducts(
      `https://api.escuelajs.co/api/v1/products?title=${value}&limit=8&offset=0`
    );
  }
  

  function sortProducts(type) {
    const newProducts = [...products];
    if (type === "Harga Termurah") {
      newProducts.sort((a, b) => a.price - b.price);
    } else if (type === "Harga Termahal") {
      newProducts.sort((a, b) => b.price - a.price);
    } else if (type === "Alfabet A-Z") {
      newProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (type === "Alfabet Z-A") {
      newProducts.sort((a, b) => b.title.localeCompare(a.title));
    }
    setProducts(newProducts);
  }
  
  async function getDataProducts(
    url = "https://api.escuelajs.co/api/v1/products/?limit=8" + "&offset=" +currentPage
  ) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result = await response.json();
      setProducts(result);
      setLoading(false);
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getDataProducts();
  }, []);

  return (
    <>
      {loading == true ? (
        <div className="flex flex-col justify-center items-center h-screen">
          <Spinner size="xl" />
          <p className="font-bold mt-2">sedang memuat data produk...</p>
        </div>
      ) : (
        <div className="px-10 py-6">
          <h1 className="text-2xl font-bold mb-6">Daftar Produk</h1>
          <div className="flex justify-between mb-20 px-30">
            <SearchComponents processSearch={processSearch} />
            <DropDownComponents sortProducts={sortProducts} />
          </div>
          <div>
            <WrapperComponents data={products} type={"products"} />
            <div className="block mx-auto my15">
              <PaginationComponents
                currentPage={currentPage}
                onPageChange={onPageChange}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
