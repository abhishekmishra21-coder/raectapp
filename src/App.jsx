import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Welcome from "./Pages/Welcome/Welcome";
import Login from "./Pages/Login/Login";
import SignUp from "./Pages/SignUp/SignUp";
import AccountSetting from "./Pages/AccountSetting/AccountSetting"

const App = () => {
  return (
    
      <BrowserRouter>
        <Routes>
          <Route path = "/" element = {<Welcome/>}  ></Route>
          <Route path = "/login" element = {<Login/>}  ></Route>
          <Route path = "/signUp" element = {<SignUp/>}  ></Route>
          <Route path = "/accountsetting" element = {<AccountSetting/>}  ></Route>
        </Routes>
      </BrowserRouter>
    
  );
};

export default App;
