import { createContext, useState } from "react";

// membuat context, nama sama dengan nama file
export const AuthContext = createContext();

// membuat proses global data/func, nama file diganti context = provider
export default function AuthProvider({children}) {

    const [isLogin, setisLogin] = useState(localStorage.getItem("access_token"));

    // update nilai isLogin, pas awalnya blm ada token, trs jd ada token
    function updateToken() {
        setisLogin(localStorage.getItem("access_token"));
    }

    function logout() {

        // menghapus localStorage token
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        // nilai isLogin di null kan agar di navbar ulang btnnya
        setisLogin(null);
    }

    return (
        
        // mengeluarkan data dan func yg akan di akses oleh file lain
        <AuthContext.Provider value={{isLogin, updateToken, logout}}>
            {children}
        </AuthContext.Provider>
        
    )
}