import axios from "axios";
import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";

import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { url } from "../../config";

const UpdateUser = () => {
  const params = useParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const Navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      email: email,
      password: password,
      profileImage: profileImage,
    };
    try {
      let result = await axios({
        url: `${url}/user/${params.id}`,
        method: "patch",
        data: data,
      });
      console.log(result);

      toast.success(result.data.message);
      Navigate(`/user/${params.id}`);

      // setName("");
      // setPrice("");
      // setQuantity("");
      // setIsDamage("");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const getData = async () => {
    try {
      let result = await axios({
        url: `${url}/user/${params.id}`,
        method: "get",
      });
      let data = result.data.result;
      setEmail(data.email);
      setPassword(data.password);
      setProfileImage(data.profileImage);
    } catch (error) {}
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <div>
            {" "}
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="profileImage">ProfileImage</label>
            <input
              id="profileImage"
              type="text"
              value={profileImage}
              onChange={(e) => setProfileImage(e.target.value)}
            />
          </div>
        </div>
        <div>
          <button>Update</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateUser;
