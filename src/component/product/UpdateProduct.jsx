// import axios from "axios";
// import React, { useEffect, useState } from "react";
// // import { toast } from "react-toastify";
// import { url } from "../../config";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "react-toastify";

// const UpdateProduct = () => {
//   const params = useParams();
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [isDamage, setIsDamage] = useState(false);

//   const Navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     let data = {
//       name: name,
//       price: price,
//       quantity: quantity,
//       isDamage: isDamage,
//     };
//     try {
//       let result = await axios({
//         url: `${url}/product/${params.id}`,
//         method: "patch",
//         data: data,
//       });
//       console.log(result);

//       toast.success(result.data.message);
//       Navigate(`/product/${params.id}`);

//       // setName("");
//       // setPrice("");
//       // setQuantity("");
//       // setIsDamage("");
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

//   const getData = async () => {
//     try {
//       let result = await axios({
//         url: `${url}/product/${params.id}`,
//         method: "get",
//       });
//       let data = result.data.result;
//       setName(data.name);
//       setPrice(data.price);
//       setQuantity(data.quantity);
//       setIsDamage(data.isDamage);
//     } catch (error) {}
//   };
//   useEffect(() => {
//     getData();
//   }, []);

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <div>
//             {" "}
//             <label htmlFor="name">Name</label>
//             <input
//               id="name"
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//           </div>

//           <div>
//             <label htmlFor="price">Price</label>
//             <input
//               id="price"
//               type="number"
//               value={price}
//               onChange={(e) => setPrice(e.target.value)}
//             />
//           </div>

//           <div>
//             <label htmlFor="quantity">Quantity</label>
//             <input
//               id="quantity"
//               type="number"
//               value={quantity}
//               onChange={(e) => setQuantity(e.target.value)}
//             />
//           </div>

//           <div>
//             <label htmlFor="isDamage">IsDamage</label>
//             <input
//               id="isDamaged"
//               type="checkbox"
//               checked={isDamage}
//               onChange={(e) => {
//                 setIsDamage(e.target.checked);
//               }}
//             />
//           </div>
//         </div>
//         <div>
//           <button>Update</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default UpdateProduct;

import axios from "axios";
import React, { useEffect, useState } from "react";
import { url } from "../../config";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
// import "./UpdateProduct.css";

const UpdateProduct = () => {
  const params = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [isDamage, setIsDamage] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { name, price, quantity, isDamage };

    try {
      const result = await axios({
        url: `${url}/product/${params.id}`,
        method: "PATCH",
        data,
      });

      toast.success(result.data.message);
      navigate(`/product/${params.id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error");
    }
  };

  const getData = async () => {
    try {
      const result = await axios({
        url: `${url}/product/${params.id}`,
        method: "GET",
      });

      const data = result.data.result;
      setName(data.name);
      setPrice(data.price);
      setQuantity(data.quantity);
      setIsDamage(data.isDamage);
    } catch (error) {}
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="form-wrapper">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="form-title">Update Product</h2>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            checked={isDamage}
            onChange={(e) => setIsDamage(e.target.checked)}
          />
          <label>Damaged Product</label>
        </div>

        <button className="update-btn">Update</button>
      </form>
    </div>
  );
};

export default UpdateProduct;
