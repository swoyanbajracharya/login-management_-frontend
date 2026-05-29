import { createContext, useState } from "react";
import DwNavbar from "./component/DwNavbar";
import DwRoutes from "./component/DwRoutes";
import LearnUseEffect1 from "./component/LearnUseEffect1";
import LearnUseEffect2 from "./component/LearnUseEffect2";
import LearnUseEffect3 from "./component/LearnUseEffect3";
import CleanUpFunction from "./component/CleanUpFunction";

export let GlobalVariableContext = createContext();

const App = () => {
  // let token = localStorage.getItem("token");
  let [token, setToken] = useState(localStorage.getItem("token"));
  const [show, setShow] = useState(true);
  return (
    <div>
      <GlobalVariableContext.Provider
        value={{ token: token, setToken: setToken }}
      >
        <DwNavbar></DwNavbar>
        <DwRoutes></DwRoutes>
      </GlobalVariableContext.Provider>
      {/* <LearnUseEffect1></LearnUseEffect1> */}
      {/* <LearnUseEffect2></LearnUseEffect2> */}
      {/* <LearnUseEffect3></LearnUseEffect3> */}
      {/* {show ? <CleanUpFunction></CleanUpFunction> : null}
      <button
        onClick={() => {
          setShow(true);
        }}
      >
        Show
      </button>
      <button
        onClick={() => {
          setShow(false);
        }}
      >
        Hide
      </button> */}
    </div>
  );
};

export default App;
