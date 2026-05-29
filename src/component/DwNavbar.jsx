import React, { useContext } from "react";
import { GlobalVariableContext } from "../App";

const DwNavbar = () => {
  // let token = localStorage.getItem("token");
  let global = useContext(GlobalVariableContext);
  return (
    <nav className="navbar">
      <h2 className="logo">MyApp</h2>

      <ul className="nav-links">
        <li>
          <a href="/product">Product</a>
        </li>
        <li>
          <a href="/product/create">Create Product</a>
        </li>
        <li>
          <a href="/user">User</a>
        </li>
        <li>
          <a href="/user/create">Create User</a>
        </li>
        <li>
          <a href="/review">Review</a>
        </li>
        <li>
          <a href="/review/create">Create Review</a>
        </li>
        <li>
          <a href="/admin/register">Admin Register</a>
        </li>

        {global.token ? (
          <>
            <li>
              <a href="/admin/my-profile">My Profile</a>
            </li>
            <li>
              <a href="/admin/update-password">Update Password</a>
            </li>
            <li>
              <a href="/admin/read-all-user">Read All User</a>
            </li>

            <li>
              <a href="/admin/logout">Logout</a>
            </li>
          </>
        ) : (
          <>
            <li>
              <a href="/admin/login">Admin Login</a>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default DwNavbar;
