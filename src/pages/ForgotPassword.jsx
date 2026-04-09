import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import doctorImage from "../assets/doctor.jpg";

import { forgotPassword, resetPassword } from "../api/services";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {TextField,Button,InputAdornment,IconButton} from "@mui/material";

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // HANDLE INPUT CHANGE

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // STEP 1 VALIDATION (EMAIL)

  const validateEmail = () => {
    const validationErrors = {};

    if (!formData.email) {
      validationErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      validationErrors.email = "Invalid email format";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  // STEP 2 VALIDATION (PASSWORD)

  const validatePassword = () => {
    const validationErrors = {};

    if (!formData.password) {
      validationErrors.password = "Password is required";
    } else if (
      !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
        formData.password
      )
    ) {
      validationErrors.password = "Password must be strong";
    }

    if (!formData.confirmPassword) {
      validationErrors.confirmPassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmPassword) {
      validationErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  // STEP 1 API CALL

  const handleEmailSubmit = async () => {
    if (!validateEmail()) return;

    try {
      const response = await forgotPassword({
        email: formData.email
      });

      setUserId(response.data.user_id);
      setStep(2);
      setErrors({});

    } catch (error) {
      setErrors({ email: "Email not registered" });
    }
  };

  // STEP 2 API CALL

  const handlePasswordReset = async () => {
    if (!validatePassword()) return;

    try {
      await resetPassword({
      user_id: userId,
      password: formData.password,
      confirm_password: formData.confirmPassword
    });
      alert("Password updated successfully");
      navigate("/auth");

    } catch (error) {
      setErrors({ general: "Something went wrong. Please try again." });
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{backgroundImage:"linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/src/assets/background.jpg')"}}>
      <div className="w-full max-w-3xl bg-white/95 rounded-3xl shadow-2xl flex overflow-hidden">

        {/* LEFT SIDE */}
        <div className="w-1/2 p-6 pt-16">
          <IconButton onClick={() => navigate("/auth")} sx={{ color: "#051330", marginBottom: "10px" }}>
            <ArrowBackIcon />
          </IconButton>
          <h6 className="text-gray-500">
            {step === 1 ? "Account Recovery" : "Set New Password"}
          </h6>
          <h4 className="text-3xl font-bold">
            {step === 1 ? "Forgot Password" : "Reset Password"}
          </h4>

          <div className="space-y-4 pt-10">
            {/* STEP 1 - EMAIL */}
            {step === 1 && (
              <>
                <TextField label="Email" name="email" type="email"
                  size="small" fullWidth
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                />

                <Button variant="contained" fullWidth onClick={handleEmailSubmit} sx={{padding: "10px",borderRadius: "12px",textTransform: "none"}}>
                  Reset Password
                </Button>
              </>
            )}

            {/* STEP 2 - PASSWORD */}
            {step === 2 && (
              <>
                <TextField label="New Password" name="password" type={showPassword ? "text" : "password"}
                  size="small"
                  fullWidth
                  value={formData.password}
                  onChange={handleChange}
                  error={!!errors.password}
                  helperText={errors.password}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => setShowPassword((prev) => !prev)}>
                          {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />

                <TextField label="Confirm Password" name="confirmPassword" type={showPassword ? "text" : "password"}
                  size="small"
                  fullWidth
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                />
                {errors.general && (
                  <p className="text-red-500 text-sm">
                    {errors.general}
                  </p>
                )}

                <Button variant="contained" fullWidth onClick={handlePasswordReset} sx={{padding: "10px",borderRadius: "12px",textTransform: "none"}}>
                  Submit
                </Button>
              </>
            )}
          </div>
        </div>
        {/* RIGHT SIDE IMAGE */}
        <div className="w-1/2">
          <img src={doctorImage} alt="Doctor" className="w-full h-full object-cover"/>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;