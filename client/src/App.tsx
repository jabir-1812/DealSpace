import {BrowserRouter, Route, Routes} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import UserLayout from "./pages/userPages/UserLayout";
import Home from "./pages/userPages/Home";
import Login from "./pages/userPages/Login";
import Register from "./pages/userPages/Register";
import VerifyEmailOtp from "./pages/userPages/VerifyEmailOtp";
import UserHome from "./pages/userPages/UserHome";

function App() {
    return (
        <>
            <Toaster/>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}></Route>
                    <Route path="/user" element={<UserLayout/>}>
                        <Route path="login" element={<Login/>}></Route>
                        <Route path="register" element={<Register/>}></Route>
                        <Route path="register/verify-email-otp" element={<VerifyEmailOtp/>}></Route>
                        <Route path="home" element={<UserHome/>}></Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    ) 
}

export default App;
