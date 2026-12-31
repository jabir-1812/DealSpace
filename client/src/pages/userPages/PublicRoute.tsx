import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../store/hooks"

export default function PublicRoute() {
    const userData=useAppSelector((state)=>state.auth.userData);
    console.log("user data public route:", userData)
  return userData ? <Navigate to="/user/home" replace /> : <Outlet/>
}
