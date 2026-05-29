import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { url } from "../../config";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const ReadAllReview = () => {
  const [review, setReview] = useState([]);
  const navigate = useNavigate();
  const getData = async () => {
    try {
      let result = await axios({
        url: `${url}/review`,
        method: `GET`,
      });
      console.log(result);
      setReview(result.data.result);
    } catch (error) {}
  };
  useEffect(() => {
    getData();
  }, []);

  const handleView = (id) => {
    return (e) => {
      navigate(`/review/${id}`);
    };
  };

  const handleEdit = (id) => {
    return (e) => {
      navigate(`/review/update/${id}`);
    };
  };

  const handleDelete = (id) => {
    return async (e) => {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            let result = await axios({
              url: `${url}/review/${id}`,
              method: "delete",
            });
            getData();
            toast.success(result.data.message);
          } catch (error) {
            toast.error(error.response.data.message);
          }
        }
      });
    };
  };
  return (
    <div>
      {review.map((item, i) => {
        return (
          <div key={i} className="card">
            <p>Product is {item.product.name}</p>
            <p>password is {item.user.name}</p>
            <p>profileImage is {item.description}</p>
            <button onClick={handleView(item.id)}>view</button> 
            <button onClick={handleEdit(item.id)}>Edit</button>
                        
            <button onClick={handleDelete(item.id)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
};

export default ReadAllReview;
