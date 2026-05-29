// import axios from "axios";
// import React, { useState } from "react";
// import { toast } from "react-toastify";
// import { url } from "../../config";

// const CreateProduct = () => {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [isDamage, setIsDamage] = useState(false);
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
//         url: `${url}/product`,
//         method: "POST",
//         data: data,
//       });

//       toast.success(result.data.message);
//       (setName(""), setPrice(""), setQuantity(""), setIsDamage(false));
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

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
//           <button>Submit</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CreateProduct;

import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { url } from "../../config";
// import "./CreateProduct.css";

const CreateProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [isDamage, setIsDamage] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let data = { name, price, quantity, isDamage };

    try {
      let result = await axios({
        url: `${url}/product`,
        method: "POST",
        data: data,
      });

      toast.success(result.data.message);

      setName("");
      setPrice("");
      setQuantity("");
      setIsDamage(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error");
    }
  };

  return (
    <div className="form-wrapper">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="form-title">Create Product</h2>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            placeholder="Enter quantity"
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

        <button className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default CreateProduct;
