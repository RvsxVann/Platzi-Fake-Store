import { useEffect, useState } from "react";
import { Card, Spinner } from "flowbite-react";

export default function Profile() {
  const [dataUser, setDataUser] = useState([
  ]);
  const [loading, setLoading] = useState(true);

  async function getDataUser() {
    const url = "https://api.escuelajs.co/api/v1/users/1";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setDataUser(result);
      setLoading(false);
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getDataUser();
  }, []);

  return (
    <>
      {loading == true ? (
        <div className="flex flex-col justify-center items-center h-screen">
          <Spinner size="xl" />
          <p className="font-bold mt-2">sedang memuat profile...</p>
        </div>
      ) : (
        <div className="flex justify-center items-center min-h-screen px-4">
          <Card className="max-w-sm w-100 text-center">
            <img
              src={dataUser.avatar}
              alt="profile"
              className="w-28 h-28 mx-auto rounded-full object-cover"
            />
            <h2 className="text-white font-bold mt-4">{dataUser.name}</h2>
            <p className="text-gray-500 text-sm">{dataUser.email}</p>
            <p className="mt-3 inline-block px-4 py-1 text-sm font-semibold  border border-cyan-500 text-cyan-600 rounded-full">
  Role: {dataUser.role}
</p>

          </Card>
        </div>
      )}
    </>
  );
}
