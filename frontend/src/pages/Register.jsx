import React, { useState } from 'react';
import { UserData } from "../context/User";
import { Link, useNavigate } from 'react-router-dom';


const Register = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [name,setName]=useState("")

  
  const {registerUser,btnLoading} = UserData();

  const navigate = useNavigate();

  const submitHandler =(e)=>{
    e.preventDefault();

    registerUser(name,email,password,navigate);
  };

  return (
    <div className="flex items-center justify-center h-screen max-h-screen">
      <div className="bg-black text-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-semibold text-center mb-8">Register to Spotify</h2>

        <form className="mt-8" onSubmit={submitHandler}>

            <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Your name"
             className=" auth-input w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={name}
            onChange={(e)=>setName(e.target.value)}
             required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email or username</label>
            <input
              type="email"
              placeholder="Email or Username"
             className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
             required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
             value={password}
            onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>

          <button disabled={btnLoading} className="auth-btn w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded mt-4">
            {btnLoading?"Please Wait...":"Register"}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link to="/login" className="text-sm text-gray-400 hover:text-gray-300">
         have an account?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
