import React from "react";
import Left from "./home/leftpart/Leftpart";
import Right from "./home/Rightpart/Rightpart";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useAuth } from "./context/AuthProvider";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";

function App() {
  const [authUser] = useAuth();

  return (
    <>
      <Routes>
        {/* صفحه اصلی */}
        <Route
          path="/"
          element={
            authUser ? (
              <div className="drawer lg:drawer-open">
                <input
                  id="my-drawer-2"
                  type="checkbox"
                  className="drawer-toggle"
                />
                <div className="drawer-content flex flex-col items-center justify-center">
                  <Right />
                </div>
                <div className="drawer-side">
                  <label
                    htmlFor="my-drawer-2"
                    className="drawer-overlay"
                  ></label>
                  <ul className="menu w-80 min-h-full bg-black text-base-content">
                    {/* Left باید لیست آیتم‌ها داخل <li> برگرداند */}
                    <Left />
                  </ul>
                </div>
              </div>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* صفحه ورود */}
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" replace /> : <Login />}
        />

        {/* صفحه ثبت‌نام */}
        <Route
          path="/signup"
          element={authUser ? <Navigate to="/" replace /> : <Signup />}
        />
      </Routes>

      <Toaster />
    </>
  );
}

export default App;
