import React, { useEffect, useState } from "react";

const LearnUseEffect2 = () => {
  let [count1, setCount1] = useState(0);
  let [count2, setCount2] = useState(100);
  console.log("i am component");
  //   useEffect(() => {
  //     console.log("i am useEffect");
  //   }, []);

  // this kind of useEffect will only run in the first render of the component

  /* useEffect(() => {
    console.log("i am useEffect");
  }, [count1]); */
  //this kind of useEffect will run in first render
  //but from second render it depends on count 1 dependency

  useEffect(() => {
    console.log("i am useEffect");
  }, [count1, count2]);

  //this kind of useEffect will run in first render
  //but from second render it depends on the value of count1 and count2 dependency
  return (
    <div>
      <p>count1 is {count1}</p>
      <p>count2 is {count2}</p>

      <button
        onClick={(e) => {
          setCount1(count1 + 1);
        }}
      >
        increment1
      </button>
      <button
        onClick={(e) => {
          setCount2(count2 + 1);
        }}
      >
        increment2
      </button>
    </div>
  );
};

export default LearnUseEffect2;
//useEffect(()=>{
// console.log("i am useEffect")},[])
// if not dependency it will run on every render(it is the mistake)
