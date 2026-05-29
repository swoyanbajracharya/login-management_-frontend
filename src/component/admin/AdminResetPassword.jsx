import axios from "axios";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { url } from "../../config";

const AdminResetPassword = () => {
  let [query] = useSearchParams();
  let token = query.get("token");
  const [password, setPassword] = useState("");
  let navigate = useNavigate();

  let handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      password: password,
    };

    try {
      let result = await axios({
        url: `${url}/web-users/reset-password`,
        method: "PATCH",
        data: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      navigate("/admin/login");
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
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <div>
          <button style={{ cursor: "pointer" }}>Reset</button>
        </div>
      </form>
    </div>
  );
};

export default AdminResetPassword;
