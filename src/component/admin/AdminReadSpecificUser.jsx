import axios from "axios";
import React, { useEffect, useState } from "react";
import { url } from "../../config";
import { useNavigate, useParams } from "react-router-dom";

const AdminReadSpecificUser = () => {
  let [user, setUser] = useState({});
  let token = localStorage.getItem("token");
  let params = useParams();
  let id = params.id;
  let navigate = useNavigate();
  let getData = async () => {
    try {
      let result = await axios({
        url: `${url}/web-users/${id}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(result);
      setUser(result.data.data);
    } catch (error) {}
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <p>Full name = {user.fullName}</p>
      <p>Gender = {user.gender}</p>
      <p>Date of birth = {new Date(user.dob).toLocaleDateString()}</p>
      <p>Email = {user.email}</p>
      <p>Role = {user.role}</p>
      <button
        onClick={() => {
          navigate("/admin/user-update");
        }}
      >
        Update User
      </button>
    </div>
  );
};

export default AdminReadSpecificUser;
