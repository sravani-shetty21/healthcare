import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDoctors } from "../api/services";

// ✅ MUI Imports
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  Typography, 
  Box, 
  Chip
} from "@mui/material";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await getDoctors();
      setDoctors(res.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-pulse text-blue-600 text-lg font-medium">
          Loading Specialists...
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-6 py-16">
      
      {/* Header Section */}
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <Typography 
          variant="h4" 
          className="text-4xl font-extrabold text-slate-800 mb-3 tracking-tight"
          sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}
        >
          Our Medical Specialists
        </Typography>
        <Typography 
          variant="body1" 
          className="text-slate-500 text-lg"
        >
          Book appointments with top doctors across multiple specialties.
        </Typography>
      </div>

      {/* Grid Layout (Using Tailwind) */}
      <div className="grid gap-10 max-w-6xl mx-auto sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doc) => (
          <Card
            key={doc.id}
            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white/80 backdrop-blur shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
            sx={{ bgcolor: 'rgba(255, 255, 255, 0.8)' }}
          >
            {/* Image Section with Gradient Overlay */}
            <Box sx={{ position: 'relative', height: 260, overflow: 'hidden' }}>
              <CardMedia
                component="img"
                image={doc.image || "https://via.placeholder.com/300"}
                alt={doc.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <Box className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* Experience Badge */}
              <Box className="absolute bottom-3 right-3">
                <Chip 
                  label={`${doc.experience} Yrs Exp`}
                  className="bg-white text-blue-600 text-xs font-semibold shadow-md"
                  sx={{ 
                    bgcolor: 'white', 
                    color: '#2563eb', 
                    fontWeight: 'bold',
                    fontSize: '0.75rem',
                    borderRadius: '9999px' // pill shape
                  }} 
                />
              </Box>
            </Box>

            <CardContent className="p-6 flex flex-col gap-3">
              {/* Doctor Name & Specialty */}
              <Box>
                <Typography variant="h6" className="text-lg font-bold text-slate-800" sx={{ fontWeight: 700 }}>
                  {doc.name}
                </Typography>
                <Typography variant="body2" className="text-blue-600 text-sm font-medium">
                  {doc.specialization}
                </Typography>
              </Box>

              {/* Fees */}
              <div className="flex justify-between items-center mt-1">
                <Typography variant="h5" className="text-xl font-bold text-slate-800" sx={{ fontWeight: 800 }}>
                  ₹{doc.consultation_fee}
                </Typography>
                <Typography variant="caption" className="text-xs text-slate-400">
                  per consultation
                </Typography>
              </div>

              {/* Book Button */}
              <Button
                variant="contained"
                fullWidth
                className="mt-3 rounded-xl text-white font-semibold shadow-md transition-all duration-300 group-hover:shadow-lg"
                sx={{
                  bgcolor: '#2563eb', // blue-600
                  '&:hover': { bgcolor: '#1d4ed8' }, // blue-700
                  textTransform: 'none',
                  borderRadius: '12px',
                  padding: '10px 0',
                  fontWeight: 600,
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                onClick={() => navigate(`/doctor/${doc.id}`)}
              >
                Book Appointment
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Doctors;