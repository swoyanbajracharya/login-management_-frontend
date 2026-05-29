import axios from "axios";
import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import { url } from "../../config";
import { useNavigate } from "react-router-dom";
import { GlobalVariableContext } from "../../App";
const AdminLogin = () => {
  let navigate = useNavigate();
  let global = useContext(GlobalVariableContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      email: email,
      password: password,
    };

    try {
      let result = await axios({
        url: `${url}/web-users/login`,
        method: "POST",
        data: data,
      });

      let token = result.data.token;
      localStorage.setItem("token", token);
      global.setToken(token);
      navigate("/admin");
    } catch (error) {
      console.log("Full ERROR", error);

      toast.error(error.response.data.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              placeholder="dibin@gmail.com"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              placeholder="abc@123"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <div>
          <button style={{ cursor: "pointer" }}>Login</button>
          <div
            style={{ cursor: "pointer" }}
            onClick={() => {
              navigate("/admin/forgot-password");
            }}
          >
            Forget Password
          </div>
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;
