function User({ user }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        width: "200px",
        textAlign: "center",
        boxShadow: "2px 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={user.photoUrl}
        alt={user.name}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h3>{user.name}</h3>
      <p>📞 {user.phone}</p>
      <p>📧 {user.email}</p>
      <p>🏠 {user.address}</p>
      <p>🎂 Edad: {user.age}</p>
    </div>
  );
}

export default User;
