import React,{ useState, useEffect } from 'react';
import {Navigate, Outlet,} from "react-router-dom";

export const isAuthed = async (): Promise<boolean> => {
    try {
        const response = await fetch("/api/auth/validate", {
            method: 'POST',
        });
        return response.ok;
    } catch (error) {
        console.error("Error:", error);
        return false;
    }
};


const PrivateRoute = () => {

    const [isAuthenticated, setIsAuthenticated] = useState(1);


        const fetchData = async () => {
            const auth = await isAuthed();
            if (auth) {
                setIsAuthenticated(2)
            } else {
                setIsAuthenticated(3)
            }
        };
        fetchData();


    const loading = isAuthenticated == 1;
    const authed = isAuthenticated == 2;
    const unauthed = isAuthenticated == 3;


    return (
        <div>
            {loading && <p>loading</p>}
            {authed &&  <Outlet/>}
            {unauthed && <Navigate to="/login"/>}
        </div>
    );
}

export default PrivateRoute;