import React, {useState, useEffect} from "react";
import { Link } from "react-router-dom";
import {isAuthed} from "./PrivateRoute";

export default function Navbar() {

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    isAuthed().then(auth => {
        setIsAuthenticated(auth);
    });

    const handleLogout = async () => {
        const response = await fetch('/api/auth/logout', {
            method: 'POST',
        });

        if (response.ok) {
            window.location.href = '/login';
        }
    };


    return (
        <div className={"topnav"}>
            {isAuthenticated ?
                <div className={"rows"}>
                    <div className={"Name"}>
                        <h1>SQL Coach 2.0</h1>
                    </div>
                    <div className={"links"}>
                        <a><Link to="/">Home</Link></a>
                        {/*<a><Link to="/about">About page</Link></a>*/}
                        <a><Link to="/login" onClick={handleLogout}>Logout</Link></a>
                    </div>
                </div>
                :
                <>
                    <a>SQL Coach 2.0</a>
                    <a><Link to="../login">Login</Link></a>
                </>
            }
        </div>
    );
}