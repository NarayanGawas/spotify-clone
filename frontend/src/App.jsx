import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserData } from "./context/User";

import Loading from "./components/Loading";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import PlayList from "./pages/PlayList";
import Album from "./pages/Album";
 
const App = () => {
  const { loading, user, isAuth } = UserData();

  if (loading) return <Loading />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isAuth ? <Home /> : <Login />} />
        
        {/* Protected Routes */}
        <Route
  path="/playlist"
  element={isAuth ? <PlayList user={user || {}} /> : <Navigate to="/login" replace />}
/>

        <Route
          path="/album/:id"
          element={isAuth ? <Album user={user} /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/admin"
          element={
            isAuth
              ? user?.role === "admin"
                ? <Admin />
                : <Navigate to="/" replace />
              : <Navigate to="/login" replace />
          }
        />

        {/* Auth Routes */}
        <Route path="/login" element={isAuth ? <Home /> : <Login />} />
        <Route path="/register" element={isAuth ? <Home /> : <Register />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
