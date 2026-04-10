import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getDoctorById, bookAppointment } from "../api/services";

// ✅ MUI Imports
import { 
  Card, 
  CardContent, 
  Button, 
  TextField, 
  Typography, 
  Box, 
  Select, 
  MenuItem, 
  FormControl,
  InputLabel 
} from "@mui/material";

function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [payment, setPayment] = useState("Cash");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    age: "",
    phone: "",
    gender: "",
    email: ""
  });

  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 5; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        fullDate: d.toISOString().split("T")[0],
        displayDay: d.toLocaleDateString("en-US", { weekday: "short" }),
        displayDate: d.getDate(),
        displayMonth: d.toLocaleDateString("en-US", { month: "short" })
      });
    }
    return dates;
  };

  const dates = generateDates();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await getDoctorById(id);
        setDoctor(res.data);
        setSelectedDate(res.data.available_dates?.[0] || dates[0].fullDate);
        setSelectedTime(res.data.available_times?.[0] || null);
      } catch (error) {
        console.error(error);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) {
      setMessage({ type: "error", text: "Select date & time" });
      return;
    }

    if (!form.full_name || !form.age || !form.phone || !form.gender) {
      setMessage({ type: "error", text: "Fill required fields" });
      return;
    }

    setLoading(true);
    try {
      await bookAppointment({
        doctor: id,
        date: selectedDate,
        time: selectedTime,
        payment,
        ...form
      });
      setMessage({ type: "success", text: "Appointment booked!" });
    } catch (error) {
      setMessage({ type: "error", text: "Booking failed" });
    } finally {
      setLoading(false);
    }
  };

  if (!doctor)
    return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-6 px-4 pb-0">

      {/* Header Card */}
      <Card className="max-w-7xl mx-auto mb-6 rounded-3xl shadow-xl border bg-white/80 backdrop-blur" sx={{ bgcolor: 'rgba(255, 255, 255, 0.8)' }}>
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row gap-8">

          <div className="flex justify-center md:justify-start">
            <div className="w-40 h-40 rounded-full overflow-hidden border-8 border-emerald-100 shadow">
              <img
                src={doctor.image}
                alt="doctor"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1">
            <Typography variant="h4" className="text-2xl font-bold text-slate-800">
              {doctor.name}
            </Typography>

            <span className="inline-block mt-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
              {doctor.specialization}
            </span>

            <div className="grid md:grid-cols-2 gap-4 mt-6">

              {[
                ["🎓", "Qualifications", doctor.qualification],
                ["📍", "Location", doctor.location],
                ["💰", "Fee", `₹${doctor.consultation_fee}`],
                ["🛡️", "Availability", doctor.available ? "Available" : "Unavailable"]
              ].map(([icon, label, value], i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-xl border shadow-sm">
                  <span className="text-xl">{icon}</span>
                  <div>
                    <Typography variant="caption" className="text-xs text-slate-500" display="block">{label}</Typography>
                    <Typography variant="body1" className="font-semibold text-sm">{value}</Typography>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </CardContent>
      </Card>


      {/* Booking Card */}
      <Card className="max-w-7xl mx-auto rounded-3xl shadow-xl border bg-white/80 backdrop-blur" sx={{ bgcolor: 'rgba(255, 255, 255, 0.8)' }}>
        <CardContent className="p-6 md:p-8">

          <div className="flex items-center justify-between mb-6">
            <Typography variant="h5" className="text-xl font-bold text-slate-800 flex items-center gap-2">
              🗓️ Book Appointment
            </Typography>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Left Column */}
            <div className="space-y-6">

              {/* Date Selection */}
              <div>
                <Typography variant="subtitle1" className="text-sm font-semibold mb-3 text-slate-700">
                  Select Date
                </Typography>

                <div className="flex gap-3 flex-wrap">
                  {dates.map(d => (
                    <div
                      key={d.fullDate}
                      onClick={() => setSelectedDate(d.fullDate)}
                      className={`cursor-pointer px-4 py-3 rounded-xl border text-center transition-all duration-200
                        ${selectedDate === d.fullDate
                          ? "bg-emerald-500 text-white shadow-md scale-105"
                          : "bg-white hover:bg-emerald-50 hover:shadow-sm"}
                      `}
                    >
                      <p className="text-xs">{d.displayDay}</p>
                      <p className="font-bold">{d.displayDate}</p>
                      <p className="text-xs">{d.displayMonth}</p>
                    </div>
                  ))}
                </div>
              </div>

        
              {/* Patient Details */}
              <div>
                <Typography variant="subtitle1" className="text-sm font-semibold mb-3 text-slate-700">
                  Patient Details
                </Typography>

                <div className="grid gap-3">
                  <TextField 
                    placeholder="Full Name" 
                    name="full_name" 
                    onChange={handleChange} 
                    variant="outlined" 
                    size="small" 
                    fullWidth 
                    sx={{ borderRadius: '8px' }}
                  />
                  
                  <div className="grid grid-cols-2 gap-3">
                    <TextField 
                      type="number" 
                      placeholder="Age" 
                      name="age" 
                      onChange={handleChange} 
                      variant="outlined" 
                      size="small" 
                      fullWidth
                    />
                    <TextField 
                      placeholder="Phone" 
                      name="phone" 
                      onChange={handleChange} 
                      variant="outlined" 
                      size="small" 
                      fullWidth
                    />
                  </div>

                  {/* Replaced native select with MUI Select */}
                  <FormControl fullWidth size="small" sx={{ minWidth: 120 }}>
                    <Select
                      name="gender"
                      onChange={handleChange}
                      displayEmpty
                      value={form.gender}
                      sx={{ bgcolor: '#fff' }}
                    >
                      <MenuItem value="" disabled>Select Gender</MenuItem>
                      <MenuItem value="Male">Male</MenuItem>
                      <MenuItem value="Female">Female</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField 
                    placeholder="Email (optional)" 
                    name="email" 
                    onChange={handleChange} 
                    variant="outlined" 
                    size="small" 
                    fullWidth 
                  />
                </div>
              </div>
            </div>


            {/* Right Column */}
            <div className="space-y-6">

              {/* Time Slots */}
              <div>
                <Typography variant="subtitle1" className="text-sm font-semibold mb-3 text-slate-700">
                  Available Time Slots
                </Typography>

                <div className="flex gap-2 flex-wrap">
                  {doctor.available_times?.length ? (
                    doctor.available_times.map(t => (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`px-4 py-2 rounded-full text-sm border transition
                          ${selectedTime === t
                            ? "bg-emerald-600 text-white shadow"
                            : "bg-white hover:bg-slate-100"}
                        `}
                      >
                         {t}
                      </button>
                    ))
                  ) : (
                    <Typography variant="body2" className="text-sm text-slate-400">No slots available</Typography>
                  )}
                </div>
              </div>


              {/* Summary & Payment */}
              <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-2xl border shadow-sm">

                <Typography variant="h6" className="font-semibold mb-4 text-slate-700">
                  Appointment Summary
                </Typography>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Doctor</span>
                    <span className="font-semibold">{doctor.name}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">Date</span>
                    <span>
                      {selectedDate
                        ? new Date(selectedDate).toLocaleDateString()
                        : "-"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">Time</span>
                    <span>{selectedTime || "-"}</span>
                  </div>
                </div>

          
                <div className="mt-5">
                  <Typography variant="body2" className="text-sm font-medium mb-2 text-slate-600">
                    Payment Method
                  </Typography>

                  <div className="flex gap-2 mb-6 mt-2">
                    <button
                      onClick={() => setPayment("Cash")}
                      className={`flex-1 py-2 rounded-lg border text-sm font-medium
                        ${payment === "Cash"
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white hover:bg-slate-100"}
                      `}
                    >
                       Cash
                    </button>

                    <button
                      onClick={() => setPayment("Online")}
                      className={`flex-1 py-2 rounded-lg border text-sm font-medium
                        ${payment === "Online"
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white hover:bg-slate-100"}
                      `}
                    >
                       Online
                    </button>
                  </div>
                </div>

          
                <Button
                  variant="contained"
                  fullWidth
                  className="mt-5 shadow-md font-semibold"
                  onClick={handleBooking}
                  disabled={loading}
                  sx={{
                    background: "linear-gradient(to right, #10b981, #059669)", // Tailwind emerald-500 to emerald-600
                    '&:hover': {
                      background: "linear-gradient(to right, #059669, #047857)", // Tailwind hover colors
                    },
                    textTransform: "none",
                    padding: "7px 0",
                    fontSize: "1rem",
                    borderRadius: "12px",
                    color: "white"
                  }}
                >
                  {loading ? "Booking..." : "Confirm Booking"}
                </Button>

            
                {message && (
                  <Typography 
                    variant="body2" 
                    className={`mt-3 text-sm ${
                      message.type === "error" ? "text-red-500" : "text-green-600"
                    }`}
                  >
                    {message.text}
                  </Typography>
                )}

              </div>

            </div>

          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default DoctorProfile;