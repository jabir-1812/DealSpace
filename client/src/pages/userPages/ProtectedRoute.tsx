import { Navigate, Outlet } from "react-router-dom"
import { useAppSelector } from "../../store/hooks"
export default function ProtectedRoute() {
    const userData = useAppSelector((state)=>state.auth.userData);
    console.log("userdata protected: ", userData)

  return userData ? <Outlet/> : <Navigate to="/user/login" replace/>
}
