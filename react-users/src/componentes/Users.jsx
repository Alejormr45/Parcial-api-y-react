import User from "./User";

function Users({ users }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {users.map((user, index) => (
        <User key={index} user={user} />
      ))}
    </div>
  );
}

export default Users;
