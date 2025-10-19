import { useEffect, useState } from "react";
import Users from "./components/Users";
import Form from "./components/Form";

function App() {
  const [users, setUsers] = useState([]);

  // Obtener usuarios desde la API
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error al obtener usuarios:", err));
  }, []);

  // Agregar nuevo usuario al inicio
  const addUser = (newUser) => {
    setUsers([newUser, ...users]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Lista de Usuarios</h1>
      <Form onUserCreated={addUser} />
      <Users users={users} />
    </div>
  );
}

export default App;
