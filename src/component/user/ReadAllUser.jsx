import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { url } from "../../config";

const ReadAllUser = () => {
  const [user, setUser] = useState([]);
  const navigate = useNavigate();
  const getData = async () => {
    try {
      let result = await axios({
        url: `${url}/user`,
        method: `GET`,
      });

      setUser(result.data.result);
    } catch (error) {}
  };
  useEffect(() => {
    getData();
  }, []);

  const handleView = (id) => {
    return (e) => {
      navigate(`/user/${id}`);
    };
  };

  const handleEdit = (id) => {
    return (e) => {
      navigate(`/user/update/${id}`);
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
              url: `${url}/user/${id}`,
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
      {user.map((item, i) => {
        return (
          <div key={i} className="card">
            <p>name is {item.name}</p>
            <p>email is {item.email}</p>
            <img src={item.profileImage} alt="profile-img" />
            <br></br>
            <button onClick={handleView(item.id)}>view</button> 
            <button onClick={handleEdit(item.id)}>Edit</button>
                        
            <button onClick={handleDelete(item.id)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
};

export default ReadAllUser;
