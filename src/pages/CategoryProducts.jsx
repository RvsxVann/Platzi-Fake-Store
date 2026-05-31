import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import WrapperComponents from "../components/WrapperComponents";
import { Spinner } from "flowbite-react";
import SearchComponents from "../components/SearchComponents";
import DropDownComponents from "../components/DropDownComponents";
import PaginationComponents from "../components/PaginationComponents";

export default function CategoryProducts() {
  // mengambil anka di url (ambil path dinamis)
  // {namadiroute}
  const { categoryId } = useParams();
  const [category, setCategory] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState([]);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page) => {
    setCurrentPage(page);
  getCategoryProducts(
    "https://api.escuelajs.co/api/v1/products/?categoryId=" +
      categoryId +
      "&limit=8" +
      "&offset=" +
      currentPage
  );
}

  function processSearch(event) {
    setSearch(event.target.value);
    getCategoryProducts(
      "https://api.escuelajs.co/api/v1/products/?categoryId=" +
        categoryId +
        "&title=" +
        search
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

  async function getCategory() {
    const url = "https://api.escuelajs.co/api/v1/categories/" + categoryId;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status} `);
      }

      const result = await response.json();
      setCategory(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getCategoryProducts(
    url = "https://api.escuelajs.co/api/v1/products/?categoryId=" +
      categoryId +
      "&limit=8" +
      "&offset=" +
      currentPage
  ) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status} `);
      }

      const result = await response.json();
      setProducts(result);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getCategory();
    getCategoryProducts();
  }, []);

  return (
    <>
      <h1 className="font-bold text-2x1 p-10">
        Product Kategori {category.name}{" "}
      </h1>
      <div className="flex justify-between mb-20 px-40">
        <SearchComponents processSearch={processSearch} />
        <DropDownComponents sortProducts={sortProducts} />
      </div>
      {loading == true ? (
        <div className="flex flex-col justify-center items-center h-screen">
          <Spinner aria-label="loading" size="xl" />
          <p className="font-bold mt-2">sedang memuat data...</p>
        </div>
      ) : (
        <div>
          <WrapperComponents data={products} type={"Products"} />
          <div className="block mx-auto my-15">
            <PaginationComponents
              onPageChange={onPageChange}
              currentPage={currentPage}
            />
          </div>
        </div>
      )}
    </>
  );
}
