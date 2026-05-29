import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { url } from "../../config";
import { useNavigate } from "react-router-dom";
import htmlDateFormat from "../../utils/dateFormat";

const UpdateProfile = () => {
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("male");
  let navigate = useNavigate();
  let token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      fullName: fullName,
      dob: dob,
      gender: gender,
    };

    try {
      let result = await axios({
        url: `${url}/web-users/update-profile`,
        method: "PATCH",
        data: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      navigate("/admin/my-profile");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  let genderOption = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
  ];

  let getAdminProfile = async () => {
    try {
      let result = await axios({
        url: `${url}/web-users/my-profile`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      let data = result.data.data;
      setDob(data.dob);
      setFullName(data.fullName);
      setGender(data.gender);
    } catch (error) {}
  };

  useEffect(() => {
    getAdminProfile();
  }, []);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <div>
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              placeholder="Dibin Rana"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="dob">Dob</label>
            <input
              type="date"
              placeholder=""
              id="dob"
              value={htmlDateFormat(dob)}
              onChange={(e) => setDob(e.target.value)}
            />
          </div>

          <div>
            <label>Gender</label>
            {genderOption.map((item, i) => {
              return (
                <div key={i}>
                  <input
                    type="radio"
                    value={item.value}
                    id={item.value}
                    checked={gender === item.value}
                    onChange={(e) => {
                      setGender(e.target.value);
                    }}
                  />
                  <label htmlFor={item.value}>{item.label}</label>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <button>Update</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProfile;
