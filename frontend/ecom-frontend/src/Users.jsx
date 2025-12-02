import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Users = () => {
    const [allUsers, setAllUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get("http://localhost:7654/fetchUsers", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });
            setAllUsers(response.data.users);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    return (
        <>
            <h1>Users List</h1>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th className='tableBorder'>Username</th>
                        <th className='tableBorder'>Email</th>
                        <th className='tableBorder'>Number</th>
                        <th className='tableBorder'>Role</th>
                    </tr>
                </thead>

                <tbody>
                    {allUsers.map((user, info) => (
                        <tr key={info}>
                            <td className='tableBorder'>{user.username}</td>
                            <td className='tableBorder'>{user.email}</td>
                            <td className='tableBorder'>{user.number}</td>
                            <td className='tableBorder'>{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default Users;
