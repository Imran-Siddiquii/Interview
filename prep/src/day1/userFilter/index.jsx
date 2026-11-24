
import "./styles.css";
import React from "react";

const users = [
  { id: 1, name: "Imran", active: true },
  { id: 2, name: "Rahul", active: false },
  { id: 3, name: "Amit", active: true },
  { id: 4, name: "Priya", active: false },
  { id: 5, name: "John", active: true },
];

export default function App() {
  const [filterValue, setFilterValue] = React.useState("");
  const [activeUserToggle, setActiveUserToggle] = React.useState(false);

  const activeAndInactive = (value) =>
    value ? "Active" : "Inactive";

  // Calculate the displayed users from the original array
  const filteredUsers = users.filter((user) => {
    const searchMatches = user.name
      .toLowerCase()
      .includes(filterValue.trim().toLowerCase());

    const activeMatches = !activeUserToggle || user.active;

    return searchMatches && activeMatches;
  });

  return (
    <div className="App">
      <p>User List</p>

      <input
        type="text"
        value={filterValue}
        onChange={(e) => setFilterValue(e.target.value)}
        placeholder="Search users..."
      />

      <button
        onClick={() => setActiveUserToggle((prev) => !prev)}
        style={{ color: activeUserToggle ? "green" : "black" }}
      >
        {activeUserToggle ? "Show All Users" : "Active Users Only"}
      </button>

      <p>
        {activeUserToggle ? "Active users only" : "All users"}
      </p>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map(({ id, name, active }) => (
              <tr key={id}>
                <td>{name}</td>
                <td style={{ color: active ? "green" : "red" }}>
                  {activeAndInactive(active)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
