import React from "react";
import "./AccountSetting.css";

export default function AccountPage() {
  const name = localStorage.getItem("name");
  const email = localStorage.getItem("loggedInEmail"); // ✅ from login

  return (
    <div className="container">
      <div className="card">
        <h2>Account Settings</h2>
        <div className="profile">
          <img
            src="https://i.pravatar.cc/101" // random avatar
            alt="profile"
            className="avatar"
          />
          <div>
            <h3>{name || "User"}</h3>
            <p>{email || "No email available"}</p>
          </div>
        </div>
        <p>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
        </p>
      </div>
         
    </div>
  );
}
