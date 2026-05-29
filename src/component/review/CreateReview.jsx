import axios from "axios";
import React, { useEffect, useState } from "react";
import { url } from "../../config";
import { toast } from "react-toastify";

const CreateReview = () => {
  const [product, setProduct] = useState("");
  const [user, setUser] = useState("");
  const [description, setDescription] = useState("");
  const [userOption, setUserOption] = useState([]);
  const [productOption, setProductOption] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      product: product,
      user: user,
      description: description,
    }; //send data to backend using api:

    try {
      const result = await axios({
        url: `${url}/review`,
        method: "POST",
        data: data,
      });
      toast.success(result.data.message);
      setProduct("");
      setUser("");
      setDescription("");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const getUser = async () => {
    try {
      let result = await axios({
        url: `${url}/user`,
        method: "GET",
      });
      let data = result.data.result;
      setUser(data[0].id);

      let userOpt = data.map((item, i) => {
        return { value: item.id, label: item.name };
      });

      setUserOption(userOpt);
    } catch (error) {}
  };

  const getProduct = async () => {
    try {
      let result = await axios({
        url: `${url}/product`,
        method: "GET",
      });
      let data = result.data.result;
      setProduct(data[0].id);
      let productOpt = data.map((item, i) => {
        return { value: item.id, label: item.name };
      });
      setProductOption(productOpt);
    } catch (error) {}
  };

  useEffect(() => {
    getUser();
    getProduct();
  }, []);

  return (
    <div>
      {" "}
            
      <form onSubmit={handleSubmit}>
                
        <div>
          <div>
            <label htmlFor="">user</label>
            <select
              name=""
              id=""
              value={user}
              onChange={(e) => setUser(e.target.value)}
            >
              {userOption.map((item, i) => {
                return (
                  <option key={i} value={item.value}>
                    {item.label}
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            <label htmlFor="">Product</label>
            <select
              name=""
              id=""
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              {productOption.map((item, i) => {
                return (
                  <option key={i} value={item.value}>
                    {item.label}
                  </option>
                );
              })}
            </select>
          </div>
                    
          <div>
                        <label htmlFor="description">Description </label>
                        
            <textarea
              name="text"
              id="description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
              }}
            ></textarea>
                      
          </div>
                  
        </div>
                
        <div>
                    <button>Submit</button>
                  
        </div>
              
      </form>
          
    </div>
  );
};

export default CreateReview;
