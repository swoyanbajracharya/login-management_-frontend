import axios from "axios";
import React, { useEffect, useState } from "react";
import { url } from "../../config";
import { useNavigate } from "react-router-dom";

const AdminProfile = () => {
  let [profile, setProfile] = useState({});
  let token = localStorage.getItem("token");
  let navigate = useNavigate();
  let getAdminProfile = async () => {
    try {
      let result = await axios({
        url: `${url}/web-users/my-profile`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProfile(result.data.data);
    } catch (error) {}
  };

  useEffect(() => {
    getAdminProfile();
  }, []);
  return (
    <div>
      <p>Full name = {profile.fullName}</p>
      <p>Gender = {profile.gender}</p>
      <p>Date of birth = {new Date(profile.dob).toLocaleDateString()}</p>
      <p>Email = {profile.email}</p>
      <p>Role = {profile.role}</p>
      <button
        onClick={() => {
          navigate("/admin/profile-update");
        }}
      >
        Update Profile
      </button>
    </div>
  );
};

export default AdminProfile;
