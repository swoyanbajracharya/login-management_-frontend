import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { url } from "../../config";

const AdminReadAllUser = () => {
  let [webusers, setWebUsers] = useState([]);
  let navigate = useNavigate();
  const getData = async () => {
    try {
      let result = await axios({
        url: `${url}/web-users`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setWebUsers(result.data.data);
    } catch (error) {}
  };
  useEffect(() => {
    getData();
  }, []);

  const handleView = (id) => {
    return (e) => {
      navigate(`/admin/${id}`);
    };
  };

  const handleEdit = (id) => {
    return (e) => {
      navigate(`/admin/update/${id}`);
    };
  };

  //   const handleDelete = (id) => {
  //     return async (e) => {
  //       Swal.fire({
  //         title: "Are you sure?",
  //         text: "You won't be able to revert this!",
  //         icon: "warning",
  //         showCancelButton: true,
  //         confirmButtonColor: "#3085d6",
  //         cancelButtonColor: "#d33",
  //         confirmButtonText: "Yes, delete it!",
  //       }).then(async (result) => {
  //         if (result.isConfirmed) {
  //           try {
  //             let result = await axios({
  //               url: `${url}/web-users/${id}`,
  //               method: "delete",
  //               headers: {
  //                 Authorization: `Bearer ${localStorage.getItem("token")}
  //                 `,
  //               },
  //             });
  //             getData();
  //             toast.success(result.data.message);
  //           } catch (error) {
  //             console.log("ERROR OBJECT 👉", error);
  //             console.log("ERROR RESPONSE 👉", error.response);
  //             console.log("ERROR DATA 👉", error.response?.data);
  //             console.log("ERROR MESSAGE 👉", error.message);
  //             // toast.error(error.response.data.message);
  //           }
  //         }
  //       });
  //     };
  //   };

  return (
    <div className="container">
      <h2 className="title">Product List</h2>

      <div className="grid">
        {webusers.map((item, i) => {
          return (
            <div key={i} className="card">
              <h3 className="webusers-name">{item.name}</h3>

              <div className="details">
                <p> email: {item.email}</p>
                <p>Fullname: {item.fullName}</p>
                <p>Gender: {item.gender}</p>
              </div>

              <div className="actions">
                <button className="view" onClick={handleView(item.id)}>
                  View
                </button>
                <button className="edit" onClick={handleEdit(item.id)}>
                  Edit
                </button>
                <button
                  className="delete"
                  onClick={async () => {
                    let result = await axios({
                      url: `${url}/web-users/${item.id}`,
                      method: "delete",
                      headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                      },
                    });
                    getData();
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminReadAllUser;
