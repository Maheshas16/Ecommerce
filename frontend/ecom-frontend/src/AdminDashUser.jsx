import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashUser = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [editId, setEditId] = useState(null); // row under editing
  const [editData, setEditData] = useState({
    username: "",
    email: "",
    number: "",
    role: ""
  });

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

  // When clicking "Edit"
  const enableEdit = (user) => {
    setEditId(user._id);
    setEditData({
      username: user.username,
      email: user.email,
      number: user.number,
      role: user.role
    });
  };

  // Save changes
  const saveUser = async (id) => {
    try {
      await axios.put(
        `http://localhost:7654/updateUser/${id}`,
        editData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("User updated!");
      setEditId(null);
      fetchUsers();
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(`http://localhost:7654/deleteUser/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("User deleted");
      fetchUsers();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <>
      <div>
        <h1 style={{margin:"3vh 0vw 3vh 46vw"}}>Users List</h1>

        <table border="1" cellPadding="10" style={{ marginLeft: "35vw" }}>
          <thead>
            <tr style={{backgroundColor:"lightGray"}}>
              <th className='tableBorder'>Username</th>
              <th className='tableBorder'>Email</th>
              <th className='tableBorder'>Number</th>
              <th className='tableBorder'>Role</th>
              <th className='tableBorder'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {allUsers.map((u) => (
              <tr key={u._id}>

                {/* Username */}
                <td className='tableBorder'>
                  {editId === u._id ? (
                    <input
                      name="username"
                      value={editData.username}
                      onChange={(e) =>
                        setEditData({ ...editData, username: e.target.value })
                      }
                    />
                  ) : (
                    u.username
                  )}
                </td>

                {/* Email */}
                <td className='tableBorder'>
                  {editId === u._id ? (
                    <input
                      name="email"
                      value={editData.email}
                      onChange={(e) =>
                        setEditData({ ...editData, email: e.target.value })
                      }
                    />
                  ) : (
                    u.email
                  )}
                </td>

                {/* Number */}
                <td className='tableBorder'>
                  {editId === u._id ? (
                    <input
                      name="number"
                      value={editData.number}
                      onChange={(e) =>
                        setEditData({ ...editData, number: e.target.value })
                      }
                    />
                  ) : (
                    u.number
                  )}
                </td>

                {/* Role */}
                <td className='tableBorder'>
                  {editId === u._id ? (
                    <select
                      value={editData.role}
                      onChange={(e) =>
                        setEditData({ ...editData, role: e.target.value })
                      }
                    >
                      <option value="member">Member</option>
                      <option value="admin">Admin</option>
                    </select>
                  ) : (
                    u.role
                  )}
                </td>

                {/* Action Buttons */}
                <td className='tableBorder'>
                  {editId === u._id ? (
                    <>
                      <button onClick={() => saveUser(u._id)}>Save</button>
                      <button onClick={() => setEditId(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => enableEdit(u)}><i class="bi bi-pencil-square"></i></button>
                      <button
                        style={{ backgroundColor: "lightcoral", marginLeft: "10px" }}
                        onClick={() => deleteUser(u._id)}
                      >
                        <i class="bi bi-trash3"></i>
                      </button>
                    </>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminDashUser;
