import React, { useState } from "react";
import Header from "../../components/Header";
import { useAppSelector } from "../../store/hooks";
import userApi from "../../api/userAxios";
import axios from "axios";

export default function UserHome() {
    const [error, setError]=useState("");
    async function getError(){
        try {
            const response = await axios.get('http://localhost:5000/test-error');
            console.log("error response data",response.data)
        } catch (error) {
            console.log("error data obj",error.response)
        }
        
    }
    const userData = useAppSelector((state) => state.auth.userData);
    async function testTheAccessCookies(){
        try {
            const response = await axios.get('http://localhost:5000/user/sample', {withCredentials: true});
            console.log("cookies function response data: ", response.data)
        } catch (error) {
            console.log("cookie function error: ", error)
        }
    }

    async function testTheRefreshCookies(){
        try {
            const response = await axios.get('http://localhost:5000/user/refresh-token', {withCredentials: true});
            console.log("cookies function response data: ", response.data)
        } catch (error) {
            console.log("cookie function error: ", error)
        }
    }
    return (
        <div>
            <Header />
            <div>User Home</div>
            {userData ? (
                <p>
                    {userData.email} {userData._id}
                </p>
            ) : (
                "no user Data"
            )}
            <button onClick={()=>testTheAccessCookies()}>Test the Access cookies</button>
            <button onClick={()=>testTheRefreshCookies()}>Test the Refresh cookies</button>
        </div>
    );
}
{
    _id:objId,
    postId:objId,
    reason: string,
    reporterId: objId,
    status: string
}

{
    _id: objId,
    postId: objId,
    reason: {
        scam: number,
        offensive: number,
        illegal: number,
        other:[
            {
                reporterId: objId,
                description: string
            }
        ],
        status: string
    }
}