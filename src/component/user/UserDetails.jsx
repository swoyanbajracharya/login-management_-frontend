import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { url } from "../../config";

const UserDetails = () => {
  const [user, setUser] = useState([]);
  const params = useParams();
  const getData = async () => {
    try {
      const result = await axios({
        url: `${url}/user/${params.id}`,
        methode: "get",
      });
      setUser(result.data.result);
    } catch (error) {}
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <div>
        <p>name is {user.name}</p>
        <p>price is {user.email}</p>
        <p>quantity is {user.password}</p>
        <p>profileImage is {user.profileImage}</p>
        <p>createdAt is {new Date(user.createdAt).toLocaleString()}</p>
        <p>updatedAt is {new Date(user.updatedAt).toLocaleString()}</p>
      </div>
    </div>
  );
};

export default UserDetails;
