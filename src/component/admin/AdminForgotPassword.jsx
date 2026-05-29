import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { url } from "../../config";
import { useNavigate } from "react-router-dom";

const AdminForgotPassword = () => {
  const [email, setEmail] = useState("");
  let navigate = useNavigate();
  let token = localStorage.getItem("token");

  let handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      email: email,
    };

    try {
      let result = await axios({
        url: `${url}/web-users/forget-password`,
        method: "POST",
        data: data,
      });
      setEmail("");
      toast.success("Link has beed sent to your email to reset password");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <div>
      <ToastContainer></ToastContainer>
      <form onSubmit={handleSubmit}>
        <div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        <div>
          <button>Forgot Password</button>
        </div>
      </form>
    </div>
  );
};

export default AdminForgotPassword;
