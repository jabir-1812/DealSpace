import {BrowserRouter, Route, Routes} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import UserLayout from "./pages/userPages/UserLayout";
import Home from "./pages/userPages/Home";
import Login from "./pages/userPages/Login";
import Register from "./pages/userPages/Register";
import VerifyEmailOtp from "./pages/userPages/VerifyEmailOtp";
import UserHome from "./pages/userPages/UserHome";
import ProtectedRoute from "./pages/userPages/ProtectedRoute";
import PublicRoute from "./pages/userPages/PublicRoute";
import NotFound from "./pages/NotFound";
import AdminLayout from "./pages/adminPages/AdminLayout";
import AdminLogin from "./pages/adminPages/Login";
import Dashboard from "./pages/adminPages/Dashboard";

function App() {
    return (
        <>
            <Toaster/>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}></Route>
                    
                    {/* user */}
                    <Route path="/user" element={<UserLayout/>}>
                        {/* Public Route */}
                        <Route element={<PublicRoute/>}>
                            <Route path="login" element={<Login/>}></Route>
                            <Route path="register" element={<Register/>}></Route>
                        </Route>
                        <Route path="register/verify-email-otp" element={<VerifyEmailOtp/>}></Route>
                        {/* protected route */}
                        <Route element={<ProtectedRoute/>}>
                            <Route path="home" element={<UserHome/>}></Route>
                        </Route> 
                    </Route>

                    {/* admin */}
                    <Route path="/admin" element={<AdminLayout/>}>
                        <Route path="login" element={<AdminLogin/>}></Route>
                        <Route path="dashboard" element={<Dashboard/>}></Route>
                    </Route>
                    <Route path="*" element={<NotFound/>} ></Route>
                </Routes>
            </BrowserRouter>
        </>
    ) 
}

export default App;
