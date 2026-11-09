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
        }
    )
}