import { useEffect, useState } from "react";
import BannerComponents from "./components/BannerComponents";
import WrapperComponents from "./components/WrapperComponents";
import { Button } from "flowbite-react";
import { Link } from "react-router-dom";
import { Spinner } from "flowbite-react";
import { Modal, ModalBody, ModalHeader } from "flowbite-react";
import { FcApproval } from "react-icons/fc";

export default function App() {
  const [categoryProduct, setCategoryProduct] = useState([]);

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  async function getDataCategories() {
    const url = "https://api.escuelajs.co/api/v1/categories";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setCategoryProduct(result.slice(0, 4));
      setLoading(false);
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getDataProducts() {
    const url = "https://api.escuelajs.co/api/v1/products";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setProducts(result.slice(0, 4));
      setLoading(false);
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  }
  //memanggil data API saat halaman baru dibuka
  useEffect(() => {
    getDataCategories();
    getDataProducts();
  }, []);

  const [message, setMessage] = useState("");

  useEffect(() => {
    const status = localStorage.getItem("paymentStatus");
    if (status === "success") {
      setMessage("Pembelian Produk Telah Dilakukan!");
      localStorage.removeItem("paymentStatus");
    }
  });

  const [openModal, setOpenModal] = useState(true);

  return (
    <>
      {loading == true ? (
        <div className="flex flex-col justify-center items-center h-screen">
          <Spinner aria-label="loading" size="xl" />
          <p className="font-bold mt-2">sedang memuat data...</p>
        </div>
      ) : (
        <div className="px-4">

          {message && (
            <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
              <ModalHeader />

              <ModalBody>
                <div className="text-center">

                    <Button color="black" className="font-semibold " onClick={() => setOpenModal(false)}>
                      X
                    </Button>

                  <FcApproval className="mx-auto mb-4 h-14 w-14 text-green-500" />
                  <h3 className="mb-5 text-lg font-semibold">
                    {message}
                  </h3>
                </div>
              </ModalBody>
            </Modal>

          )}

          <BannerComponents />
          <WrapperComponents data={categoryProduct} type={"categoryProduct"} />
          <WrapperComponents data={products} type={"products"}>
            {}
            <div className="flex justify-between mb-10">
              <h1 className="text-2xl font-bold">Daftar Produk Populer</h1>
              <Link to="/products">
                <Button className="bg-linear-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-linear-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800">
                  Selengkapnya
                </Button>
              </Link>
            </div>
          </WrapperComponents>
        </div>
      )}
    </>
  );
}
