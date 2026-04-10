import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux"; //  Redux Hooks
import { useNavigate } from "react-router-dom";
import { fetchMembers, saveMember, removeMember } from "../redux/membersSlice"; //  Redux Actions

import {
  TextField,
  Button,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  InputAdornment,
} from "@mui/material";
import {
  FaEdit,
  FaTrash,
  FaEye,
  FaSearch,
  FaUserPlus,
  FaTimes,
  FaFileMedical,
} from "react-icons/fa";
import backgroundImage from "../assets/background.jpg";

// Blood group color mapping
const bloodGroupColor = (bg) => {
  const map = {
    "A+": "#d32f2f",
    "A-": "#d32f2f",
    "B+": "#d32f2f",
    "B-": "#d32f2f",
    "AB+": "#d32f2f",
    "AB-": "#d32f2f",
    "O+": "#d32f2f",
    "O-": "#d32f2f",
  };
  return map[bg] || "#e53935";
};

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Redux State
  const { items: users, loading, submitting, error } = useSelector(
    (state) => state.members
  );

  // ✅ Local State (Form specific)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    blood_group: "A+",
    nationality: "",
    files: [],
  });

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({}); // For form validation

  const fileInputRef = useRef(null);

  // 🔹 AUTH CHECK
  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      navigate("/auth");
    }
  }, [navigate]);

  // 🔹 FETCH MEMBERS
  useEffect(() => {
    // Debounce could be added here for performance in production
    dispatch(fetchMembers(search));
  }, [search, dispatch]);

  // 🔹 HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (value) => {
    setFormData({ ...formData, blood_group: value });
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const newFiles = selectedFiles.map((file) => ({
      file,
      description: "",
    }));
    setFormData((prev) => ({
      ...prev,
      files: [...prev.files, ...newFiles],
    }));
  };

  const handleFileDescriptionChange = (index, value) => {
    const updated = [...formData.files];
    updated[index].description = value;
    setFormData({ ...formData, files: updated });
  };

  const removeFile = (index) => {
    const updated = formData.files.filter((_, i) => i !== index);
    setFormData({ ...formData, files: updated });
  };

  // 🔹 HANDLE SUBMIT (Dispatches Redux Action)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple client-side validation
    if (!formData.name || !formData.age) {
      alert("Name and Age are required");
      return;
    }

    // Dispatch the complex saveMember logic (Create/Update + File Uploads)
    await dispatch(
      saveMember({
        formData: {
          name: formData.name,
          age: formData.age,
          blood_group: formData.blood_group,
          nationality: formData.nationality,
        },
        files: formData.files,
        editingId: editingId,
      })
    );

    // Reset Form if successful (we assume success if no error thrown, or you can check result)
    // In a real app, you might want to unwrap the result to check for success before resetting.
    setFormData({
      name: "",
      age: "",
      blood_group: "A+",
      nationality: "",
      files: [],
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setEditingId(null);
  };

  // 🔹 HANDLE DELETE (Dispatches Redux Action)
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      await dispatch(removeMember(id));
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6 md:p-10"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* ✅ ERROR ALERT */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline"> {typeof error === 'string' ? error : "An error occurred"}</span>
          </div>
        )}

        {/* FORM CARD */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center gap-2 mb-5">
            <FaUserPlus className="text-blue-500 text-sm" />
            <span className="text-blue-500 font-semibold text-xs uppercase tracking-widest">
              {" "}
              {editingId ? "Edit Profile" : "Add New Profile"}{" "}
            </span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="flex flex-wrap gap-3 items-center">
              <TextField
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                size="small"
                required
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "13px",
                    backgroundColor: "#fff",
                  },
                  "& .MuiInputBase-input::placeholder": { color: "#aaa", opacity: 1 },
                  width: 250,
                }}
              />

              <TextField
                name="age"
                placeholder="Age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                size="small"
                required
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "13px",
                  },
                  "& .MuiInputBase-input::placeholder": { color: "#aaa", opacity: 1 },
                  width: 120,
                }}
              />

              <Select
                value={formData.blood_group}
                onChange={(e) => handleSelectChange(e.target.value)}
                size="small"
                variant="outlined"
                sx={{
                  borderRadius: "8px",
                  fontSize: "13px",
                  width: 120,
                  "& .MuiSelect-select": { padding: "8px 12px" },
                }}
              >
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                  <MenuItem key={bg} value={bg} sx={{ fontSize: "13px" }}>
                    {bg}
                  </MenuItem>
                ))}
              </Select>

              <TextField
                name="nationality"
                placeholder="Nationality"
                value={formData.nationality}
                onChange={handleChange}
                size="small"
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    fontSize: "13px",
                  },
                  "& .MuiInputBase-input::placeholder": { color: "#aaa", opacity: 1 },
                  width: 200,
                }}
              />

              <label className="flex items-center justify-between w-[220px] border border-gray-300 rounded-lg px-3 py-[9px] text-sm text-gray-600 bg-white hover:bg-gray-50 transition">
                <span className="text-xs font-medium whitespace-nowrap">
                  Choose Files
                </span>
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  className="hidden"
                />
                {formData.files.length > 0 && (
                  <span className="text-xs text-gray-400 max-w-[100px] truncate text-right ml-2">
                    {formData.files.map((f) => f.file.name).join(", ")}
                  </span>
                )}
              </label>

              <Button
                type="submit"
                variant="contained"
                disabled={submitting} // ✅ Redux loading state
                sx={{
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "13px",
                  paddingX: "40px",
                  paddingY: "6px",
                  backgroundColor: "#1976d2",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "#1565c0",
                    boxShadow: "none",
                  },
                }}
              >
                {submitting ? "Saving..." : editingId ? "Update" : "Create"}
              </Button>
            </div>

            {formData.files.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {formData.files.map((fileObj, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 bg-gray-50"
                  >
                    <FaFileMedical className="text-blue-400 text-sm flex-shrink-0" />
                    <TextField
                      size="small"
                      placeholder="Enter file description..."
                      value={fileObj.description}
                      onChange={(e) =>
                        handleFileDescriptionChange(index, e.target.value)
                      }
                      variant="outlined"
                      fullWidth
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          fontSize: "13px",
                          borderRadius: "8px",
                        },
                      }}
                    />
                    <IconButton
                      size="small"
                      onClick={() => removeFile(index)}
                      sx={{
                        color: "#9ca3af",
                        "&:hover": { color: "#ef4444" },
                      }}
                    >
                      <FaTimes style={{ fontSize: "12px" }} />
                    </IconButton>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>

        {/* SEARCH BAR */}
        <div className="max-w-sm">
          <TextField
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            fullWidth
            size="small"
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FaSearch
                    style={{ color: "#1f68e6", fontSize: "13px", marginLeft: "10px" }}
                  />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                backgroundColor: "#fff",
                fontSize: "13px",
                padding: "6px",
              },
              "& .MuiInputBase-input::placeholder": { color: "#9ca3af", opacity: 1 },
            }}
          />
        </div>

        {/* TABLE CARD */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#fff" }}>
                {["Member Name", "Age", "Blood Group", "Nationality", "Medical Files", "Actions"].map(
                  (h) => (
                    <TableCell
                      key={h}
                      align="center"
                      sx={{
                        fontWeight: 800,
                        fontSize: "12px",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#374151",
                        borderBottom: "1px solid #f3f4f6",
                        padding: "14px 16px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? ( // ✅ Redux loading state
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ color: "#6b7280", fontSize: "13px", py: 4 }}>
                    Loading...
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ color: "#6b7280", fontSize: "13px", py: 4 }}>
                    No records found
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow
                    key={user.id}
                    sx={{
                      "&:hover": { backgroundColor: "#f9fafb" },
                      borderBottom: "1px solid #f3f4f6",
                    }}
                  >
                    <TableCell align="center" sx={{ fontSize: "13px", fontWeight: 600, color: "#111827", py: 2 }}>
                      {user.name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", color: "#374151", py: 2 }}>
                      {user.age}
                    </TableCell>
                    <TableCell align="center" sx={{ py: 2 }}>
                      <span
                        style={{
                          display: "inline-block",
                          backgroundColor: bloodGroupColor(user.blood_group),
                          color: "#fff",
                          fontWeight: 700,
                          fontSize: "12px",
                          borderRadius: "6px",
                          padding: "3px 10px",
                          minWidth: "36px",
                          textAlign: "center",
                        }}
                      >
                        {user.blood_group}
                      </span>
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", color: "#374151", py: 2 }}>
                      {user.nationality || "Indian"}
                    </TableCell>
                    <TableCell align="center" sx={{ py: 2, minWidth: 160 }}>
                      {user.files?.slice(0, 1).map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center justify-between gap-2 bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-100"
                        >
                          <span className="text-xs text-gray-600 truncate max-w-[100px]">
                            {file.description || "Medical Report"}
                          </span>
                          <a href={file.file} target="_blank" rel="noreferrer">
                            <FaEye style={{ color: "#60a5fa", fontSize: "14px" }} />
                          </a>
                        </div>
                      ))}
                      {user.files?.length > 1 && (
                        <span className="text-[12px] text-blue-500 font-medium mt-1 block flex justify-end">
                          +{user.files.length - 1} more
                        </span>
                      )}
                    </TableCell>
                    <TableCell align="center" sx={{ py: 2 }}>
                      <div className="flex items-center justify-center gap-1">
                        <IconButton
                          size="small"
                          // Optional: Implement Edit logic if you want to populate the form
                          onClick={() => {
                             // For now this navigates, but you could also setEditingId(user.id) and fill formData
                             navigate(`/family/${user.id}`) 
                          }}
                          sx={{
                            color: "#9ca3af",
                            "&:hover": { color: "#374151", backgroundColor: "#f3f4f6" },
                            borderRadius: "6px",
                            padding: "6px",
                          }}
                        >
                          <FaEdit style={{ fontSize: "18px" }} />
                        </IconButton>

                        <IconButton
                          size="small"
                          onClick={() => handleDelete(user.id)} // ✅ Redux Delete
                          sx={{
                            color: "#f87171",
                            "&:hover": { color: "#dc2626", backgroundColor: "#fef2f2" },
                            borderRadius: "6px",
                            padding: "6px",
                          }}
                        >
                          <FaTrash style={{ fontSize: "18px" }} />
                        </IconButton>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;