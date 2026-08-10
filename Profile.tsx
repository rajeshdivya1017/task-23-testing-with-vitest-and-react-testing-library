import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

interface User {
  name: string;
  email: string;
  password: string;
}

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User>({
    name: "",
    email: "",
    password: "",
  });

  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser) {
      navigate("/login");
      return;
    }

    setUser(currentUser);
  }, [navigate]);

  const handleSave = () => {
    const updatedUser = {
      ...user,
      password:
        newPassword.trim() !== ""
          ? newPassword
          : user.password,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const updatedUsers = users.map((u: User) =>
      u.email === updatedUser.email
        ? updatedUser
        : u
    );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    alert("Profile updated successfully.");
    setNewPassword("");
  };

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <div className="profile-card">
        <label>Name</label>

        <input
          type="text"
          value={user.name}
          onChange={(e) =>
            setUser({
              ...user,
              name: e.target.value,
            })
          }
        />

        <label>Email</label>

        <input
          type="email"
          value={user.email}
          disabled
        />

        <label>Change Password</label>

        <input
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) =>
            setNewPassword(e.target.value)
          }
        />

        <button onClick={handleSave}>
          Save Profile
        </button>

        <button
  className="home-btn"
  onClick={() => navigate("/expense-tracker")}
>
  ← Back to Home
</button>
      </div>
    </div>
  );
}