import React, { useState } from "react";
import WelcomeBox from '../component/WelcomeBox';

export default function Sessioni13(){
    const [isLoggedIn, setIsLoggedin] = useState(false)
    const [formData, setFormData] = useState({ username: '', email: ''})
    const [error, setError] = useState('')

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.username || !formData.email) {
            setError('Ju lutem plotsoni te gjita fushat')
            return;
        }
        setError('');
        setIsLoggedin(true);
    }

    const handleLogOut = () => {
        setIsLoggedin(false);
        setFormData({username: '', email: ''});
    }

    return(
        <div>
            <h2>
                Sessioni 13: Plotsimi i formes
            </h2>

            {isLoggedIn ? (
                <WelcomeBox username={formData.username}
                            email={formData.email}
                            onLogout={handleLogOut}>

                </WelcomeBox>
            ) : (
                <form onSubmit={handleSubmit} >
                    {error && <div>{error}</div>}

                    <div>
                        <label htmlFor="">
                            Emri i perdoruesit
                        </label>
                        <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="Shkruaj emrin"/>
                    </div>

                    <div>
                        <label>
                            Email i perdoruesit
                        </label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Shkruaj email"/>
                    </div>

                    <button type="submit">Kyqu / regjistrohu</button>

                </form>


            )}

        </div>
    )
}