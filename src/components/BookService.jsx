import React, { useEffect, useState } from "react";
import { getServiceById, bookService } from "../api/services";

import { useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem
} from "@mui/material";

function BookService() {

  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    age: "",
    gender: "",
    email: "",
    booking_date: "",
    booking_time: "",
    payment_method: "online",
  });

  useEffect(() => {
    fetchService();
  }, []);

  const fetchService = async () => {

    try {
  
    const res = await getServiceById(id);
      setService(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load service");
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async () => {

    if (
      !form.name ||
      !form.mobile ||
      !form.age ||
      !form.gender ||
      !form.booking_date ||
      !form.booking_time
    ) {
      alert("Please fill all required fields");
      return;
    }
    try {
  
    await bookService({ ...form, service: id });
      alert("Booking Successful ✅");
      setForm({
        name: "",
        mobile: "",
        age: "",
        gender: "",
        email: "",
        booking_date: "",
        booking_time: "",
        payment_method: "online",
      });
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(JSON.stringify(err.response?.data || err.message));
    }
  };
  if (loading) {
    return (
      <h4 className="text-center mt-10">
        Loading...
      </h4>
    );
  }
  if (!service) {
    return (
      <h4 className="text-center mt-10">
        Service not found
      </h4>
    );
  }
  return (
    <div className="max-w-6xl mx-auto my-10 px-4">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img
            src={service.image}
            alt={service.name}
            className="w-full mb-4"
            style={{
              height: "300px",
              objectFit: "contain"
            }}
          />
          <Card className="shadow-md p-4">
            <CardContent className="">
              <Typography className=" font-medium" sx={{mb:2}}>
                Your Details
              </Typography>
              <TextField
                name="name"
                placeholder="Full Name *"
                fullWidth
                size="small"
                value={form.name}
                onChange={handleChange}
             
                sx={{mb:2}}
              />
              <TextField
                name="mobile"
                placeholder="Mobile *"
                fullWidth
                size="small"
                value={form.mobile}
                onChange={handleChange}
               sx={{mb:2}}
              />
              <TextField
                name="age"
                type="number"
                placeholder="Age *"
                fullWidth
                size="small"
                value={form.age}
                onChange={handleChange}
                sx={{mb:2}}
              />
                  <TextField
                  select
                  name="gender"
                  fullWidth
                  size="small"
                  value={form.gender}
                  onChange={handleChange}
                  className="mb-2"
                  SelectProps={{
                    displayEmpty: true
                  }}
                  sx={ { mb:2,
                    "& .MuiSelect-select": {
                      color: form.gender ? "inherit" : "#9ca3af"  , 
                    }
                  }}
                  
                >
                  <MenuItem value="" disabled>
                    Select Gender *
                  </MenuItem>
                  <MenuItem value="male">
                    Male
                  </MenuItem>
                  <MenuItem value="female">
                    Female
                  </MenuItem>
                  <MenuItem value="other">
                    Other
                  </MenuItem>
                </TextField>
              <TextField
                name="email"
                type="email"
                placeholder="Email"
                fullWidth
                size="small"
                value={form.email}
                onChange={handleChange}
                sx={{mb:2}}
              />
              <TextField
                type="date"
                name="booking_date"
                fullWidth
                size="small"
                value={form.booking_date}
                onChange={handleChange}
                className="mb-2"
                InputLabelProps={{ shrink: true }}
                          sx={{ mb:2,
              "& input": {
                color: form.booking_date ? "inherit" : "#9ca3af"
              }
            }}
              />
              <TextField
                type="time"
                name="booking_time"
                fullWidth
                size="small"
                value={form.booking_time}
                onChange={handleChange}
                className="mb-2"
                InputLabelProps={{ shrink: true }}
                sx={{ mb:2,
                "& input": {
                  color: form.booking_date ? "inherit" : "#9ca3af"
                }
              }}
              />
              <Typography className="mt-3">
                Payment Method
              </Typography>
              <TextField
                select
                name="payment_method"
                fullWidth
                size="small"
                value={form.payment_method}
                onChange={handleChange}
                sx={{mb:2}}
              >
                <MenuItem value="online">
                  Online
                </MenuItem>
                <MenuItem value="cash">
                  Cash
                </MenuItem>
              </TextField>
              <Button
                variant="contained"
                fullWidth
                onClick={handleSubmit}
              >
                Confirm Booking ₹{service.price}
              </Button>
            </CardContent>
          </Card>
        </div>
        <div>
          <h3 className="mb-3 ">
            {service.name}
          </h3>
          <Card className="shadow-md p-3 mb-3">
            <Typography variant="h6" sx={{mb:2}}>
              About This Service
            </Typography>
            <Typography>
              {service.description}
            </Typography>
          </Card>
          <Typography sx={{mb:2, fontWeight:700, fontSize:24}}  >
            ₹ {service.price}
          </Typography>
          <Card sx={{mb:2, p:2}}
          >
            <Typography className="font-medium">
              Pre-Test Instructions
            </Typography>
            <Typography>
              {service.instructions || "No instructions available"}
            </Typography>
          </Card>
          <Card sx={{p:2}}>
            <Typography sx={{mb:1, fontWeight:500 }}>
              Booking Summary
            </Typography>
            <p>Name: {form.name || "-"}</p>
            <p>Mobile: {form.mobile || "-"}</p>
            <p>Age: {form.age || "-"}</p>
            <p>Gender: {form.gender || "-"}</p>
            <p>Date: {form.booking_date || "-"}</p>
            <p>Time: {form.booking_time || "-"}</p>
            <p>Payment: {form.payment_method}</p>
            <p>Price: ₹{service.price}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
export default BookService;