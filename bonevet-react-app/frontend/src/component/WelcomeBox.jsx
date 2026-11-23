import React from "react";

export function WelcomeBox( {username, email, onLogout}) {
    return(
        <div>
            <h3>Miresevini {username}</h3>
            <p>Email i juaj i regjistruar <bold>{email}</bold></p>
            <button onClick={onLogout}>Qkyqu {Logout}</button>
        </div>
    )
}