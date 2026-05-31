import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { use, useState } from "react";
import { Toast, ToastToggle } from "flowbite-react";
import { HiCheck, HiExclamation, HiX } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export default function Login() {
  const [formValue, setFormValue] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  function handleSubmitForm() {
    // console.log(formValue);
    if (formValue.email == "" || formValue.password == "") {
      setError("Gagal!, pastikan semua data terisi");
    } else {
      setError("");
      loadingProcess();
    }
  }

  // panggil context, untuk dijalan setelah  berhasil login
  const {updateToken} = useContext(AuthContext);

  // perpindahan halaman
  const navigate = useNavigate();

  async function loadingProcess() {
    const url = "https://api.escuelajs.co/api/v1/auth/login";
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValue),
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
  
      const result = await response.json();
      // simpan token di lokalStorage: biar ga ilang kalaupun di refresh
      localStorage.setItem("access_token", result.access_token);
      localStorage.setItem("refresh_token", result.refresh_token);

      // panggil func context
      updateToken();
      
    //   console.log(result);
    navigate("/cart");
    } catch (error) {
      setError("Gagal!, email atau password salah");
    }
  }

  return (
    <>
      {error != "" && (
        <div className="w-full flex justify-end">
          <Toast className="bg-red-100">
            <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-500 dark:bg-red-800 dark:text-red-200">
              <HiX className="h-5 w-5" />
            </div>
            <div className="ml-3 text-sm font-bold">{error}</div>
            <ToastToggle />
          </Toast>
        </div>
      )}
      <div className="block mx-auto my-25 w-75">
        <h1 className="text-center font-bold text-2xl">LOGIN</h1>
        <form className="flex max-w-md flex-col gap-4">
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email1">Your email</Label>
            </div>
            <TextInput
              id="email1"
              type="email"
              placeholder="name@flowbite.com"
              required
              onKeyUp={(e) =>
                setFormValue({ ...formValue, email: e.target.value })
              }
            />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password1">Your password</Label>
            </div>
            <TextInput
              id="password1"
              type="password"
              required
              onKeyUp={(e) =>
                setFormValue({ ...formValue, password: e.target.value })
              }
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember">Remember me</Label>
          </div>
          <Button type="button" onClick={handleSubmitForm}>
            Submit
          </Button>
        </form>
      </div>
    </>
  );
}