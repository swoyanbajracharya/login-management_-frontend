import React, { useEffect, useState } from "react";

const LearnUseEffect3 = () => {
  let [count1, setCount1] = useState(0);
  let [count2, setCount2] = useState(100);
  let count3 = 200;

  useEffect(() => {
    let count4 = 400;
    console.log(count1, count2, count3, count4);
  }, [count1, count2, count3]);

  //choosing dependency
  //choose those variable which is used inside the useEffect but it must define outside the useEffect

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

export default LearnUseEffect3;
