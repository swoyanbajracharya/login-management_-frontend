import axios from "axios";
import React, { useEffect, useState } from "react";
import { url } from "../../config";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const ReadAllProduct = () => {
  let [product, setProduct] = useState([]);
  let navigate = useNavigate();
  const getData = async () => {
    try {
      let result = await axios({
        url: `${url}/product`,
        method: "GET",
      }); // console.log(result.data.result);

      setProduct(result.data.result);
    } catch (error) {}
  }; /*
  [
  {name:"laptop1", price:10, quantity:10, isDamge:false},
  {name:"laptop2", price:10, quantity:10, isDamge:false},
  {name:"laptop3", price:10, quantity:10, isDamge:false},
  {name:"laptop1", price:10, quantity:10, isDamge:false},
  ]
  */

  useEffect(() => {
    getData();
  }, []);

  const handleView = (id) => {
    return (e) => {
      navigate(`/product/${id}`);
    };
  };

  const handleEdit = (id) => {
    return (e) => {
      navigate(`/product/update/${id}`);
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
              url: `${url}/product/${id}`,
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
  // return (
  //   <div>
  //
  //     {product.map((item, i) => {
  //       return (
  //         <div key={i} className="card">
  //                       <p>name is {item.name}</p>
  //                       <p>price is {item.price}</p>
  //                       <p>quantity is {item.quantity}</p>
  //                       <p>isDamage is {item.isDamage ? "yes" : "no"}</p>
  //
  //           <button onClick={handleView(item.id)}>View</button>
  //
  //           <button onClick={handleEdit(item.id)}>Edit</button>
  //
  //           <button onClick={handleDelete(item.id)}>Delete</button>
  //
  //         </div>
  //       );
  //     })}
  //
  //   </div>
  // );

  return (
    <div className="container">
      <h2 className="title">Product List</h2>

      <div className="grid">
        {product.map((item, i) => {
          return (
            <div key={i} className="card">
              <h3 className="product-name">{item.name}</h3>

              <div className="details">
                <p>💰 Price: Rs {item.price}</p>
                <p>📦 Quantity: {item.quantity}</p>
                <p>
                  ⚠ Status:{" "}
                  <span className={item.isDamage ? "damage" : "ok"}>
                    {item.isDamage ? "Damaged" : "Good"}
                  </span>
                </p>
              </div>

              <div className="actions">
                <button className="view" onClick={handleView(item.id)}>
                  View
                </button>
                <button className="edit" onClick={handleEdit(item.id)}>
                  Edit
                </button>
                <button className="delete" onClick={handleDelete(item.id)}>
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

export default ReadAllProduct;
