import React, { useEffect, useState } from "react";
import { fetchUsers } from "../services/userService";
import UserCard from '../component/UserCard'

function Sessioni12(){
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error,setError] = useState(null)

    useEffect(()=> {
    const getUsers = async () => {
        try {
            setLoading(true)
            const data = await fetchUsers();
            setUsers(data)

        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    };
        getUsers();
        }, []
    )

    return(
        <div>
            <h2>Sessioni 12: te dhena nga API (useEffect)</h2>

            {loading && <p>Po ngarkohen te dhenat...</p>}
            {error && <p>Gabim: {error}</p>}

            {!loading && !error && (
                <div>
                    {users.slice(0, 6).map((users) => (
                        <UserCard key={users.id} user={user}></UserCard>
                    ))}
                </div>
            )}
        </div>
    )
}