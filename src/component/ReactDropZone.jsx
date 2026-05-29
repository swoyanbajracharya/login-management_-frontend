import React from "react";
import { url } from "../config";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";

const ReactDropZone = ({ link, setLink }) => {
  const onDrop = useCallback(async (acceptedFiles) => {
    let formData = new FormData();
    formData.append("docs", acceptedFiles[0]);
    try {
      let result = await axios({
        url: `${url}/file/single`,
        method: "POST",
        data: formData,
      });
      setLink(result.data.result);
      console.log(result);
    } catch (error) {
      console.log(error.message);
    }
    // Do something with the files
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });
  return (
    <div>
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        {isDragActive ? (
          <p>Drop the files here ...</p>
        ) : (
          <p>Drag 'n' drop some files here, or click to select files</p>
        )}

        {link ? <img src={link} alt="profile-image" /> : null}
      </div>
    </div>
  );
};

export default ReactDropZone;
