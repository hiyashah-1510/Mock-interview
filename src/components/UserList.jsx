import React from "react";
import { useState } from "react";

export default function UserList() {

    const [users, setUsers] = useState([]);
    const [Image, setImage] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !phone) {
            alert("Please fill all the fields");
            return;
        }
        const newUser = {
            name: name,
            email: email,
            phone: phone
        }
        setUsers([...users, newUser]);
        setName("");
        setEmail("");
        setPhone("");
    };



    return (
        <>
            <div>
                <h1 style={{marginBottom : "20px"}}>User List</h1>
                <form action="">
                    <div style={{ display: "flex", flexDirection: "column", width: "500px", color: "white" }}>
                        <label htmlFor="image" style={{color: "white"}}>Image</label>
                        <input id="image" type="file" placeholder="Image" value={Image} onChange={(e) => setImage(e.target.value)} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", width: "500px", color: "white" }}>
                        <label htmlFor="name">Name</label>
                        <input id="name" type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", width: "500px", color: "white" }}>
                        <label htmlFor="email">Email : </label>
                        <input id="email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", width: "500px", color: "white" }}>
                        <label htmlFor="phone">Phone Number : </label>
                        <input id="phone" type="number" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <button type="submit" onClick={handleSubmit} style={{marginBottom : "20px", marginTop:"30px"}}>Add User</button>
                </form>
            </div>
            {
                users.length == 0 ? <p>No users to display</p> : (
                    <table style={{border: "1px solid white", padding: "10px", width: "100%", borderCollapse: "collapse"}}>
                        <thead>
                            <tr>
                                <th style={{border: "1px solid white", padding: "10px"}}>ID</th>
                                <th style={{border: "1px solid white", padding: "10px"}}>Image</th>
                                <th style={{border: "1px solid white", padding: "10px"}}>Name</th>
                                <th style={{border: "1px solid white", padding: "10px"}}>Email</th>
                                <th style={{border: "1px solid white", padding: "10px"}}>Phone Number</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr key={index}>
                                    <td style={{border: "1px solid white", padding: "10px"}}>{index + 1}</td>
                                    <td style={{border: "1px solid white", padding: "10px"}}><img src={user.image} alt="User Image" width="50" height="50"/></td>
                                    <td style={{border: "1px solid white", padding: "10px"}}>{user.name}</td>
                                    <td style={{border: "1px solid white", padding: "10px"}}>{user.email}</td>
                                    <td style={{border: "1px solid white", padding: "10px"}}>{user.phone}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )
            }
        </>
    );
}