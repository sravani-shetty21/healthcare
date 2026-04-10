import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getServices } from "../api/services";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CircularProgress
} from "@mui/material";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);


const fetchServices = async () => {
  try {
    const res = await getServices();
    setServices(res.data);
  } catch (err) {
    console.error("Failed to fetch services:", err);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="container mx-auto my-10 px-4">
      <Typography
        variant="h4"
        className="text-center font-semibold mb-16"
         sx={{ mb: 6 }}
      >
        Our Services
      </Typography>
      {loading ? (
        <div className="flex justify-center">
          <CircularProgress />
        </div>
      ) : services.length === 0 ? (
        <Typography className="text-center">
          No services available.
        </Typography>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.id}
              className="shadow-md flex flex-col justify-between h-full"
            >
              <CardMedia
                component="img"
                image={service.image}
                alt={service.name}
                className="h-[300px] object-cover"
              />
              <CardContent className="flex flex-col justify-end flex-grow">
                <Typography variant="h6">
                  {service.name}
                </Typography>
                <Typography variant="subtitle1" className="mt-1">
                  ₹{service.price}
                </Typography>
                <Link to={`/book/${service.id}`}>
                  <Button
                    variant="contained"
                    fullWidth
                    className="mt-4"
                  >
                    Book Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
export default Services;