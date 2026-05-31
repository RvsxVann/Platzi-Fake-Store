    // tidak ada html, tanpa default

import { redirect } from "react-router-dom";

export function auth() {
    
    // ambil token di localStorage
    const token = localStorage.getItem("access_token");

    // kalau gaada, arahkan kembali ke login
    if (!token) {

        // karna gaad html jd gabisa pake navigate, gunakan redirect
        return redirect("/login");
    }
    // kalau ada token , boleh akses
    return null;
}