import { Outlet, Navigate } from "react-router-dom";
import useAdmin from "@/customhook/useAdmin"

export default function PrivateRoutes() {
    const isAdmin = useAdmin((state) => state.isAdmin) || false;
    console.log(isAdmin)
    return (
        isAdmin ? <Outlet /> : <Navigate to="/" />
    )
}