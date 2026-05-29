import React, { useContext } from "react";
import { Outlet, Route, Routes } from "react-router-dom";
import ReadAllProduct from "./product/ReadAllProduct";
import CreateProduct from "./product/CreateProduct";
import ReadAllUser from "./user/ReadAllUser";
import CreateUser from "./user/CreateUser";
import UserDetails from "./user/UserDetails";
import ProductDetails from "./product/ProductDetails";
import UpdateProduct from "./product/UpdateProduct";
import UpdateUser from "./user/UpdateUser";
import ReadAllReview from "./review/ReadAllReview";
import CreateReview from "./review/CreateReview";
import ReviewDetails from "./review/ReviewDetails";
import UpdateReview from "./review/UpdateReview";
import Register from "./admin/AdminRegister";
import AdminRegister from "./admin/AdminRegister";
import AdminVerify from "./admin/AdminVerify";
import AdminLogin from "./admin/AdminLogin";
import AdminProfile from "./admin/AdminProfile";
import AdminLogout from "./admin/AdminLogout";
import UpdateProfile from "./admin/UpdateProfile";
import AdminUpdatePassword from "./admin/AdminUpdatePassword";
import AdminLayout from "./admin/AdminLayout";
import AdminForgotPassword from "./admin/AdminForgotPassword";
import AdminResetPassword from "./admin/AdminResetPassword";
import AdminReadAllUser from "./admin/AdminReadAllUser";
import AdminReadSpecificUser from "./admin/AdminReadSpecificUser";
import AdminUpdateSpecificUser from "./admin/AdminUpdateSpecificUser";
import Navbar from "./admin/Navbar";
import { GlobalVariableContext } from "../App";

const DwRoutes = () => {
  let { token, setToken } = useContext(GlobalVariableContext);
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Navbar></Navbar>
              <Outlet></Outlet>
            </div>
          }
        ></Route>
        <Route
          path="reset-password"
          element={<AdminResetPassword></AdminResetPassword>}
        ></Route>
        <Route
          path="verify-email"
          element={<AdminVerify></AdminVerify>}
        ></Route>
        <Route path="product">
          <Route index element={<ReadAllProduct></ReadAllProduct>}></Route>
          <Route
            path="create"
            element={<CreateProduct></CreateProduct>}
          ></Route>
          <Route path=":id" element={<ProductDetails></ProductDetails>}></Route>
          <Route
            path="update/:id"
            element={<UpdateProduct></UpdateProduct>}
          ></Route>
        </Route>
        <Route path="user">
          <Route index element={<ReadAllUser></ReadAllUser>}></Route>
          <Route path="create" element={<CreateUser></CreateUser>}></Route>
          <Route path=":id" element={<UserDetails></UserDetails>}></Route>
          <Route path="update/:id" element={<UpdateUser></UpdateUser>}></Route>
        </Route>
        <Route path="review">
          <Route index element={<ReadAllReview></ReadAllReview>}></Route>
          <Route path="create" element={<CreateReview></CreateReview>}></Route>
          <Route path=":id" element={<ReviewDetails></ReviewDetails>}></Route>
          <Route
            path="update/:id"
            element={<UpdateReview></UpdateReview>}
          ></Route>
        </Route>
        <Route
          path="admin"
          element={
            <div>
              <Outlet></Outlet>
            </div>
          }
        >
          {token ? (
            <>
              <Route
                path="update-password"
                element={<AdminUpdatePassword></AdminUpdatePassword>}
              ></Route>
              <Route
                path="profile-update"
                element={<UpdateProfile></UpdateProfile>}
              ></Route>
              <Route
                path="logout"
                element={<AdminLogout></AdminLogout>}
              ></Route>
              <Route
                path="my-profile"
                element={<AdminProfile></AdminProfile>}
              ></Route>
              <Route index element={<div>This is admin dashboard</div>}></Route>
              <Route
                path="read-all-user"
                element={<AdminReadAllUser></AdminReadAllUser>}
              ></Route>
              <Route
                path=":id"
                element={<AdminReadSpecificUser></AdminReadSpecificUser>}
              ></Route>
              <Route
                path="update"
                element={
                  <div>
                    <Outlet></Outlet>
                  </div>
                }
              >
                <Route
                  path=":id"
                  element={<AdminUpdateSpecificUser></AdminUpdateSpecificUser>}
                ></Route>
              </Route>
            </>
          ) : (
            <>
              <Route path="login" element={<AdminLogin></AdminLogin>}></Route>
            </>
          )}
          <Route
            path="register"
            element={<AdminRegister></AdminRegister>}
          ></Route>
          <Route
            path="forgot-password"
            element={<AdminForgotPassword></AdminForgotPassword>}
          ></Route>
          <Route path="*" element={<div>404 page</div>}></Route>
        </Route>
        <Route path="user"></Route>
        <Route path="review"></Route>
      </Routes>
    </div>
  );
};

export default DwRoutes;

/* 
while getting token
  add token to useContext from localStorage

 if other component needs token
  get token from useContext rather than localStorage (for page refresh purpose)

 while change token 
  change to localStorage
  change to useContext 
 */
