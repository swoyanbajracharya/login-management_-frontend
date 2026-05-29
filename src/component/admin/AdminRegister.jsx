import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { url } from "../../config";

const AdminRegister = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    dob: "",
    gender: "male",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${url}/web-user`, {
        ...form,
        role: "superadmin",
      });

      toast.success(
        "A verification link has been sent to your email. Please verify your account."
      );

      // reset form
      setForm({
        fullName: "",
        email: "",
        password: "",
        dob: "",
        gender: "male",
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    }
  };

  const genderOption = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
  ];

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {/* Full Name */}
        <div>
          <label>Full Name</label>
          <input
            id="fullName"
            type="text"
            placeholder="Dibin Rana"
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div>
          <label>Email</label>
          <input
            id="email"
            type="email"
            placeholder="dibin@gmail.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <div>
          <label>Password</label>
          <input
            id="password"
            type="password"
            placeholder="abc@123"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        {/* DOB */}
        <div>
          <label>DOB</label>
          <input
            id="dob"
            type="date"
            value={form.dob}
            onChange={handleChange}
          />
        </div>

        {/* Gender */}
        <div>
          <label>Gender</label>
          {genderOption.map((item) => (
            <div key={item.value}>
              <input
                type="radio"
                id="gender"
                value={item.value}
                checked={form.gender === item.value}
                onChange={(e) =>
                  setForm({ ...form, gender: e.target.value })
                }
              />
              <label>{item.label}</label>
            </div>
          ))}
        </div>

        {/* Submit */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AdminRegister;