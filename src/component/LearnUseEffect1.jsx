import React, { useEffect } from "react";

const LearnUseEffect1 = () => {
  useEffect(() => {
    console.log("i am useEffect");
  });
  console.log("i am component");
  return <div>LearnUseEffect1</div>;
};

export default LearnUseEffect1;

/* 
useEffect is asynchronous function
useEffect will run once the dom is printed on the browser
*/
