import React, { useState, useEffect } from 'react';
import { Message, useToaster, ButtonToolbar, SelectPicker, Button } from 'rsuite';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rpassword, setRPassword] = useState('');
    // const [error, setError] = useState('');
    const [login, setLogin] = useState(true);
    const toaster = useToaster();


    const handleLogin = async () => {
        if (username == '' || password == '') {
            toaster.push(
                (
                    <Message showIcon type={"error"} closable>
                        Passwort oder Benutzername sind leer
                    </Message>
                ),
                {placement: 'topStart', duration: 2000, }
            )
        } else {
            const response = await fetch('/api/auth/signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            if (response.ok) {
                window.location.href = '/';
            } else {
                toaster.push(
                    (
                        <Message showIcon type={"error"} closable>
                            Passwort oder Benutzername sind inkorrekt
                        </Message>
                    ),
                    {placement: 'topStart', duration: 2000, }
                )
            }
        }
    };

    const handleSignup = async () => {
        if (rpassword == '' || password == '' || username == '') {
            toaster.push(
                (
                    <Message showIcon type={"error"} closable>
                        Passwort oder Benutzername sind leer
                    </Message>
                ),
                {placement: 'topStart', duration: 2000, }
            )
        } else if (rpassword != password) {
            toaster.push(
                (
                    <Message showIcon type={"error"} closable>
                        Die Passwörter stimmen nicht überein
                    </Message>
                ),
                {placement: 'topStart', duration: 2000, }
            )
        } else {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            if (response.ok) {
                await handleLogin();
            } else {
                toaster.push(
                    (
                        <Message showIcon type={"error"} closable>
                            Es gibt schon einen Nutzer mit diesem Namen. Bitte wählen Sie einen anderen.
                        </Message>
                    ),
                    {placement: 'topStart', duration: 2000, }
                )
            }
        }
    };

    return (
        <div className={"login-page"}>
            <h2>Login</h2>
            {/*{error && <p>{error}</p>}*/}
            {login ?
                <>
                    <div className={"username"}>
                        <label>Benutzername:</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}/>
                    </div>
                    <div className={"password"}>
                        <label>Passwort:</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                    <p>
                        <span className={"logintext"}>Sie haben noch keinen Account?</span>
                        <span className="link logintext" onClick={() => setLogin(false)}>Jetzt registrieren</span>
                    </p>
                    <button className={"login-button"} onClick={handleLogin}>Anmelden</button>
                </>
                :
                <>
                    <div className={"username"}>
                    <label>Benutzername:</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}/>
                    </div>
                    <div className={"password"}>
                        <label>Passwort:</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                    <div className={"password"}>
                        <label>Passwort wiederholen:</label>
                        <input type="password" value={rpassword} onChange={(e) => setRPassword(e.target.value)}/>
                    </div>
                    <p>
                        <span className={"logintext"}>Sie haben schon einen Account?</span>
                        <span className="link logintext" onClick={() => setLogin(true)}>Jetzt anmelden</span>
                    </p>
                    <button className={"login-button"} onClick={handleSignup}>Registrieren</button>
                </>
            }
        </div>
    );
};

export default Login;