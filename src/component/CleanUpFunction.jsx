import React, { useEffect, useState } from "react";

const CleanUpFunction = () => {
  let [count1, setCount1] = useState(0);

  //clean up function
  //it is the function which is return by the useEffect function

  useEffect(() => {
    let interval = setInterval(() => {
      /// set timer
      console.log("i will execute after each 1 sec");
    }, 1000);
    return () => {
      clearInterval(interval); //clear duing unmount
    };
  }, [count1]);

  /* 
  clean up function will not execute in the first render
  but fron the second render, if dependency changes
    first clean up function will execute and then other code of useEffect will execute
    cleanup function will not execute on component mount, but will execute on component unmount
     */

  return (
    <div style={{ backgroundColor: "blue" }}>
      <p>count1 is{count1} </p>
      <button
        onClick={() => {
          setCount1(count1 + 1);
        }}
      >
        increment
      </button>
    </div>
  );
};

export default CleanUpFunction;
