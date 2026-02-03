import React from 'react'
import { useNavigate } from "react-router-dom";

const Header = ({role}) => {
    const navigate = useNavigate();

  const logoutHandler = () => {
    navigate("/login");
  };
  return (
    <div className="bg-[#111111] text-white p-4 flex justify-between items-center border-b border-gray-700">

      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold tracking-wider">
          INFINITE LOCUS
        </h1>
        <span className="text-gray-400 text-sm">
          {role === "admin" ? "Admin Panel" : "User Panel"}
        </span>
      </div>

      <div className="flex gap-4 items-center">
        <button
          onClick={() => navigate("/")}
          className="text-sm hover:text-gray-300"
        >
          Home
        </button>

        <button
          onClick={logoutHandler}
          className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
        >
          Logout
        </button>
      </div>

    </div>
  )
}

export default Header
