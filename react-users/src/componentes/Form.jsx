import { useState } from "react";

function Form({ onUserCreated }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    age: "",
    photoUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((newUser) => {
        onUserCreated(newUser);
        setFormData({
          name: "",
          phone: "",
          email: "",
          address: "",
          age: "",
          photoUrl: "",
        });
      })
      .catch((err) => console.error("Error al crear usuario:", err));
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "300px",
      }}
    >
      <input
        name="name"
        placeholder="Nombre"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Teléfono"
        value={formData.phone}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Correo"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="address"
        placeholder="Dirección"
        value={formData.address}
        onChange={handleChange}
      />
      <input
        name="age"
        placeholder="Edad"
        type="number"
        value={formData.age}
        onChange={handleChange}
      />
      <input
        name="photoUrl"
        placeholder="URL de foto"
        value={formData.photoUrl}
        onChange={handleChange}
      />
      <button type="submit">Agregar Usuario</button>
    </form>
  );
}

export default Form;
