import { useState } from "react";
import { toast } from "react-toastify";
import { url } from "../../config";
import axios from "axios";
import ReactDropZone from "../ReactDropZone";

// import { url } from "../../config";
// import axios from "axios";

const CreateUser = () => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [link, setLink] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      name: name,
      address: address,
      profileImage: link,
    };

    try {
      let result = await axios({
        url: `${url}/user`,
        method: "POST",
        data: data,
      });
      console.log(data);

      toast.success(result.data.message);
      (setName(""), setAddress(""), setLink(""));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <div>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="address">Address</label>
            <input
              id="address"
              type="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        </div>
        <ReactDropZone setLink={setLink} link={link}></ReactDropZone>

        <div>
          <button>Submit</button>
        </div>
      </form>
    </div>
  );
};

export default CreateUser;
