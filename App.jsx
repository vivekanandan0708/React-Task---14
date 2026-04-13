import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Add or Update user
  const handleSubmit = () => {
    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex !== null) {
      // Update
      const updatedData = [...data];
      updatedData[editIndex] = { name, email };
      setData(updatedData);
      setEditIndex(null);
    } else {
      // Add
      setData([...data, { name, email }]);
    }

    setName("");
    setEmail("");
  };

  // Edit user
  const handleEdit = (index) => {
    setName(data[index].name);
    setEmail(data[index].email);
    setEditIndex(index);
  };

  // Delete user
  const handleDelete = (index) => {
    const filteredData = data.filter((_, i) => i !== index);
    setData(filteredData);
  };

  return (
    <div className="container">
      <h2>CRUD Table</h2>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="3">No data found</td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;