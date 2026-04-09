import React, { useState } from "react";
import Login from "../pages/login";
import Register from "../pages/register";

function AuthPage() {

  const [isLogin, setIsLogin] = useState(false);

  return (
    <div>
      {isLogin ? (
        <Login setIsLogin={setIsLogin} />
      ) : (
        <Register setIsLogin={setIsLogin} />
      )}
    </div>
  );
}

export default AuthPage;