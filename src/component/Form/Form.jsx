import React, { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    let data = {
      name: name,
      price: price,
      quantity: quantity,
    };
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <div>
            {" "}
            <label htmlFor="name">Name</label>
            <input type="text" onChange={(e) => setName(e.prevent.target)} />
          </div>

          <div>
            <label htmlFor="price">Price</label>
            <input type="number" onChange={(e) => setPrice(e.prevent.target)} />
          </div>

          <div>
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              onChange={(e) => setQuantity(e.prevent.target)}
            />
          </div>
        </div>
        <div></div>
      </form>
    </div>
  );
};

export default Form;
