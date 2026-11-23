import React from "react";

function Header({currentSession, onSelectSession}) {
    return (
        <header> 
            <h1 style={{ margin: 0, fontSize: '22px', color: 'black' }}>
                React Core
            </h1>

            <div>
                <button onClick={()=> onSelectSession()}>
                    Sessioni 12: useEffects and API
                </button>

                <button onClick={()=> onSelectSession()}>
                    Sessioni 13: Forms and conditional
                </button>


            </div>
        </header>
    )
}