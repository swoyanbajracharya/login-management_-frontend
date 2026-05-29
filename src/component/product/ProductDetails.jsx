// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { url } from "../../config";
// import axios from "axios";

// const ProductDetails = () => {
//   const [product, setProduct] = useState({});
//   const params = useParams();
//   const getData = async () => {
//     try {
//       const result = await axios({
//         url: `${url}/product/${params.id}`,
//         methode: "get",
//       });
//       setProduct(result.data.result);
//     } catch (error) {}
//   };

//   useEffect(() => {
//     getData();
//   }, []);
//   return (
//     <div>
//       <p>name is {product.name}</p>
//       <p>price is {product.price}</p>
//       <p>quantity is {product.quantity}</p>
//       <p>isDamage is {product.isDamage ? "Yes" : "No"}</p>
//       <p>createdAt is {new Date(product.createdAt).toLocaleString()}</p>
//       <p>updatedAt is {new Date(product.updatedAt).toLocaleString()}</p>
//     </div>
//   );
// };

// export default ProductDetails;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { url } from "../../config";
import axios from "axios";
// import "./ProductDetails.css";

const ProductDetails = () => {
  const [product, setProduct] = useState({});
  const params = useParams();

  const getData = async () => {
    try {
      const result = await axios({
        url: `${url}/product/${params.id}`,
        method: "GET",
      });
      setProduct(result.data.result);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="details-wrapper">
      <div className="details-card">
        <h2 className="heading">Product Details</h2>

        <div className="row">
          <span>Name:</span>
          <span>{product.name || "-"}</span>
        </div>

        <div className="row">
          <span>Price:</span>
          <span>Rs {product.price || "-"}</span>
        </div>

        <div className="row">
          <span>Quantity:</span>
          <span>{product.quantity || "-"}</span>
        </div>

        <div className="row">
          <span>Status:</span>
          <span className={product.isDamage ? "bad" : "good"}>
            {product.isDamage ? "Damaged" : "Good"}
          </span>
        </div>

        <div className="row">
          <span>Created:</span>
          <span>
            {product.createdAt
              ? new Date(product.createdAt).toLocaleString()
              : "-"}
          </span>
        </div>

        <div className="row">
          <span>Updated:</span>
          <span>
            {product.updatedAt
              ? new Date(product.updatedAt).toLocaleString()
              : "-"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
