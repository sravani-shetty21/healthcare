// import React, { useState } from "react";
// import doctorImage from "../assets/doctor.jpg";
// import { registerUser } from "../api/services";

// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import {TextField, Button,  InputAdornment,  IconButton,  CircularProgress } from "@mui/material";

// function Register({ setIsLogin }) {
//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     phone_number: "",
//     email: "",
//     password: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [message, setMessage] = useState("");
//   const [status, setStatus] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const [loading, setLoading] = useState(false); //  NEW

//   const validate = () => {
//     const validationErrors = {};

//     if (!formData.first_name.trim()) {
//       validationErrors.first_name = "First name is required";
//     } else if (formData.first_name.length < 3) {
//       validationErrors.first_name = "Minimum 3 characters required";
//     }

//     if (!formData.last_name.trim()) {
//       validationErrors.last_name = "Last name is required";
//     }

//     if (!formData.phone_number) {
//       validationErrors.phone_number = "Phone number is required";
//     } else if (!/^[6-9]\d{9}$/.test(formData.phone_number)) {
//       validationErrors.phone_number =
//         "Enter valid 10-digit phone number starting with 6-9";
//     }

//     if (!formData.email) {
//       validationErrors.email = "Email is required";
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       validationErrors.email = "Invalid email format";
//     }

//     if (!formData.password) {
//       validationErrors.password = "Password is required";
//     } else if (formData.password.length < 8) {
//       validationErrors.password = "Minimum 8 characters required";
//     } else if (!/[A-Z]/.test(formData.password)) {
//       validationErrors.password = "Must contain at least one uppercase letter";
//     } else if (!/[0-9]/.test(formData.password)) {
//       validationErrors.password = "Must contain at least one number";
//     }

//     setErrors(validationErrors);
//     return Object.keys(validationErrors).length === 0;
//   };

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (!validate()) return;

//     setLoading(true); //  START LOADING
//     setMessage("");

//     try {
//       const response = await registerUser(formData);

//       setMessage("User registered successfully");
//       setStatus("success");

//       localStorage.setItem("access", response.data.access_token);
//       localStorage.setItem("refresh", response.data.refresh_token);

    

//     } catch (error) {
//       const backendErrors = error.response?.data;

//       if (backendErrors) {
//         const formattedErrors = {};

//         Object.keys(backendErrors).forEach((key) => {
//           formattedErrors[key] = backendErrors[key][0];
//         });

//         setErrors(formattedErrors);
//       } else {
//         setMessage("Something went wrong. Please try again.");
//       }

//       setStatus("error");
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
//           <h5 className="text-md mb-2">Join Us</h5>
//           <h4 className="text-3xl font-bold mb-6">Create Account</h4>

//           <form onSubmit={handleSubmit} className="space-y-4">

//             <div className="flex gap-4">
//               <TextField
//                 label="First Name"
//                 name="first_name"
//                 size="small"
//                 fullWidth
//                 onChange={handleChange}
//                 error={!!errors.first_name}
//                 helperText={errors.first_name}
//               />

//               <TextField
//                 label="Last Name"
//                 name="last_name"
//                 size="small"
//                 fullWidth
//                 onChange={handleChange}
//                 error={!!errors.last_name}
//                 helperText={errors.last_name}
//               />
//             </div>

//             <TextField
//               label="Phone Number"
//               name="phone_number"
//               size="small"
//               fullWidth
//               onChange={handleChange}
//               error={!!errors.phone_number}
//               helperText={errors.phone_number}
//             />

//             <TextField
//               label="Email"
//               name="email"
//               size="small"
//               fullWidth
//               onChange={handleChange}
//               error={!!errors.email}
//               helperText={errors.email}
//             />

//             <TextField
//               label="Password"
//               name="password"
//               size="small"
//               fullWidth
//               type={showPassword ? "text" : "password"}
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
//                   Signing Up...
//                 </span>
//               ) : (
//                 "Sign Up"
//               )}
//             </Button>
//           </form>

//           {message && (
//             <p
//               className={`text-center mt-3 font-semibold ${
//                 status === "success" ? "text-green-600" : "text-red-500"
//               }`}
//             >
//               {message}
//             </p>
//           )}

//           <p className="text-center mt-4">
//             Already have an account?{" "}
//             <span
//               className="text-blue-600 cursor-pointer"
//               onClick={() => setIsLogin(true)}
//             >
//               Sign In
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

// export default Register;



import React, { useState } from "react";
import doctorImage from "../assets/doctor.jpg";

import { useDispatch, useSelector } from "react-redux";
import { register } from "../redux/authSlice";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import {
  TextField,
  Button,
  InputAdornment,
  IconButton,
  CircularProgress
} from "@mui/material";

function Register({ setIsLogin }) {
  const dispatch = useDispatch();

  // ✅ Redux state
  const { loading, error, success } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // ✅ VALIDATION (same as your code)
  const validate = () => {
    const validationErrors = {};

    if (!formData.first_name.trim()) {
      validationErrors.first_name = "First name is required";
    } else if (formData.first_name.length < 3) {
      validationErrors.first_name = "Minimum 3 characters required";
    }

    if (!formData.last_name.trim()) {
      validationErrors.last_name = "Last name is required";
    }

    if (!formData.phone_number) {
      validationErrors.phone_number = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone_number)) {
      validationErrors.phone_number =
        "Enter valid 10-digit phone number starting with 6-9";
    } 

    if (!formData.email) {
      validationErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      validationErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      validationErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      validationErrors.password = "Minimum 8 characters required";
    } else if (!/[A-Z]/.test(formData.password)) {
      validationErrors.password = "Must contain at least one uppercase letter";
    } else if (!/[0-9]/.test(formData.password)) {
      validationErrors.password = "Must contain at least one number";
    } else if (!/[!@#$%^&*]/.test(formData.password)) {

      validationErrors.password = "Must contain special character";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // ✅ UPDATED HANDLE SUBMIT (Redux)
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) return;

    await dispatch(register(formData));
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
          <h5 className="text-md mb-2">Join Us</h5>
          <h4 className="text-3xl font-bold mb-6">Create Account</h4>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="flex gap-4">
              <TextField
                label="First Name"
                name="first_name"
                size="small"
                fullWidth
                onChange={handleChange}
                error={!!errors.first_name}
                helperText={errors.first_name}
              />

              <TextField
                label="Last Name"
                name="last_name"
                size="small"
                fullWidth
                onChange={handleChange}
                error={!!errors.last_name}
                helperText={errors.last_name}
              />
            </div>

            <TextField
              label="Phone Number"
              name="phone_number"
              size="small"
              fullWidth
              onChange={handleChange}
              error={!!errors.phone_number}
              helperText={errors.phone_number}
            />

            <TextField
              label="Email"
              name="email"
              size="small"
              fullWidth
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
            />

            <TextField
              label="Password"
              name="password"
              size="small"
              fullWidth
              type={showPassword ? "text" : "password"}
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

            {/* BUTTON */}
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
                  Signing Up...
                </span>
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>

          {/* ✅ Redux Messages */}
          {success && (
            <p className="text-center mt-3 font-semibold text-green-600">
              {success}
            </p>
          )}

          {error && (
            <p className="text-center mt-3 font-semibold text-red-500">
              {typeof error === "string"
                ? error
                : "Registration failed. Please try again."}
            </p>
          )}

          <p className="text-center mt-4">
            Already have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setIsLogin(true)}
            >
              Sign In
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

export default Register;