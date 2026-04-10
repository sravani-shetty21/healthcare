// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import doctorImage from "../assets/doctor.jpg";
// import { loginUser } from "../api/services";

// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import {
//   TextField,
//   Button,
//   InputAdornment,
//   IconButton,
//   CircularProgress
// } from "@mui/material";

// function Login({ setIsLogin }) {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false); //  NEW

//   // VALIDATION
//   const validate = () => {
//     const validationErrors = {};

//     if (!formData.email) {
//       validationErrors.email = "Email is required";
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       validationErrors.email = "Invalid email format";
//     }

//     if (!formData.password) {
//       validationErrors.password = "Password is required";
//     }

//     setErrors(validationErrors);
//     return Object.keys(validationErrors).length === 0;
//   };

//   // HANDLE INPUT CHANGE
//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   // HANDLE SUBMIT
//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (!validate()) return;

//     setLoading(true); // START LOADING
//     setErrors({});

//     try {
//       const response = await loginUser(formData);
//       const data = response.data;

//       localStorage.setItem("access", data.access);
//       localStorage.setItem("refresh", data.refresh);

//       navigate("/dashboard");
//     } catch (error) {
//       setErrors({
//         general: "Invalid email or password"
//       });
//     } finally {
//       setLoading(false); //  STOP LOADING
//     }
//   };

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center bg-cover bg-center"
//       style={{
//         backgroundImage:
//           "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/src/assets/background.jpg')"
//       }}
//     >
//       <div className="w-full max-w-3xl bg-white/95 rounded-3xl shadow-2xl flex overflow-hidden">

//         {/* LEFT SIDE */}
//         <div className="w-1/2 p-6 pt-16">
//           <h6 className="text-gray-500">Welcome Back</h6>
//           <h4 className="text-3xl font-bold">Sign In</h4>

//           <form onSubmit={handleSubmit} className="space-y-4 pt-10">

//             <TextField
//               label="Email"
//               name="email"
//               type="email"
//               size="small"
//               fullWidth
//               value={formData.email}
//               onChange={handleChange}
//               error={!!errors.email}
//               helperText={errors.email}
//             />

//             <TextField
//               label="Password"
//               name="password"
//               type={showPassword ? "text" : "password"}
//               size="small"
//               fullWidth
//               value={formData.password}
//               onChange={handleChange}
//               error={!!errors.password}
//               helperText={errors.password}
//               InputProps={{
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <IconButton
//                       size="small"
//                       onClick={() => setShowPassword((prev) => !prev)}
//                     >
//                       {showPassword ? <FaEyeSlash /> : <FaEye />}
//                     </IconButton>
//                   </InputAdornment>
//                 )
//               }}
//             />

//             {/* GENERAL ERROR */}
//             {errors.general && (
//               <p className="text-red-500 text-sm">{errors.general}</p>
//             )}

//             {/* FORGOT PASSWORD */}
//             <p
//               className="text-blue-600 cursor-pointer text-sm flex justify-end"
//               onClick={() => navigate("/forgot-password")}
//             >
//               Forgot Password?
//             </p>

//             {/*  UPDATED BUTTON */}
//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               disabled={loading}
//               sx={{
//                 padding: "10px",
//                 borderRadius: "12px",
//                 textTransform: "none",
//                 fontSize: "14px"
//               }}
//             >
//               {loading ? (
//                 <span className="flex items-center gap-2">
//                   <CircularProgress size={18} color="inherit" />
//                   Signing in...
//                 </span>
//               ) : (
//                 "Sign In"
//               )}
//             </Button>
//           </form>

//           <p className="text-center mt-4">
//             Don't have an account?{" "}
//             <span
//               className="text-blue-600 cursor-pointer"
//               onClick={() => setIsLogin(false)}
//             >
//               Sign Up
//             </span>
//           </p>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="w-1/2">
//           <img
//             src={doctorImage}
//             alt="Doctor"
//             className="w-full h-full object-cover"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;





import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/authSlice"; //  Import Redux action
import doctorImage from "../assets/doctor.jpg";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import {
  TextField,
  Button,
  InputAdornment,
  IconButton,
  CircularProgress
} from "@mui/material";

function Login({ setIsLogin }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  //  Redux state
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Validation errors state (for frontend checks like email format)
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // VALIDATION
  const validate = () => {
    const validationErrors = {};

    if (!formData.email) {
      validationErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      validationErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      validationErrors.password = "Password is required";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  // HANDLE INPUT CHANGE
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear specific field error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // HANDLE SUBMIT
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) return;

    // ✅ Dispatch Redux Login Action
    const result = await dispatch(login(formData));

    // ✅ Check if request was successful before navigating
    if (login.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/src/assets/background.jpg')"
      }}
    >
      <div className="w-full max-w-3xl bg-white/95 rounded-3xl shadow-2xl flex overflow-hidden">

        {/* LEFT SIDE */}
        <div className="w-1/2 p-6 pt-16">
          <h6 className="text-gray-500">Welcome Back</h6>
          <h4 className="text-3xl font-bold">Sign In</h4>

          <form onSubmit={handleSubmit} className="space-y-4 pt-10">

            <TextField
              label="Email"
              name="email"
              type="email"
              size="small"
              fullWidth
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
            />

            <TextField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              size="small"
              fullWidth
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            {/* ✅ DISPLAY REDUX API ERROR */}
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}

            {/* FORGOT PASSWORD */}
            <p
              className="text-blue-600 cursor-pointer text-sm flex justify-end"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot Password?
            </p>

            {/* BUTTON WITH REDUX LOADING */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                padding: "10px",
                borderRadius: "12px",
                textTransform: "none",
                fontSize: "14px"
              }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <CircularProgress size={18} color="inherit" />
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <p className="text-center mt-4">
            Don't have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </span>
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2">
          <img
            src={doctorImage}
            alt="Doctor"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default Login;