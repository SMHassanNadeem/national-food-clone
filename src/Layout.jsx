import { Outlet } from "react-router-dom"
import Navbar from "./navbar"
import FooterFun from "./Footer"
export default function Layout() {
    return (
        <>
            <Navbar />
            <Outlet />
            <FooterFun/>
        </>
    )
}