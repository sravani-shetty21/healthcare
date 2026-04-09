import React, { useEffect, useState, useRef } from "react";
import {getMembers,createMember,updateMember,deleteMember,uploadFile} from "../api/services";

import {TextField,Button,Card,CardContent,Select,MenuItem,Table,TableBody,TableCell,TableHead,TableRow,Chip,IconButton,InputAdornment} from "@mui/material";
import {FaEdit,FaTrash,FaEye,FaSearch,FaUserPlus,FaTimes,FaFileMedical} from "react-icons/fa";
import backgroundImage from "../assets/background.jpg";
import { useNavigate } from "react-router-dom";

// Blood group color mapping to match image 2 (red-toned chips)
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
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    blood_group: "A+",
    nationality: "",
    files: []
  });

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
  const token = localStorage.getItem("access");

  if (!token) {
    navigate("/auth");   // redirect if not logged in
  }
}, []);

 
  const fetchMembersData = async (searchValue = "") => {
  const token = localStorage.getItem("access");

  if (!token) {
    setUsers([]);   //  no data if not logged in
    return;
  }

  setLoading(true);
  try {
    const res = await getMembers(searchValue);
    setUsers(res.data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchMembersData(search);
  }, [search]);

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
      description: ""
    }));
    setFormData((prev) => ({
      ...prev,
      files: [...prev.files, ...newFiles]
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

  const handleSubmit = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("access");

  if (!token) {
    alert("Please login first");
    navigate("/auth");
    return;
  }

  setSubmitting(true);

  try {
    let memberId;

    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("age", formData.age);
    fd.append("blood_group", formData.blood_group);
    fd.append("nationality", formData.nationality);

    if (editingId) {
      await updateMember(editingId, fd);
      memberId = editingId;
    } else {
      const res = await createMember(fd);
      memberId = res.data.id;
    }

    for (const fileObj of formData.files) {
      const fileData = new FormData();
      fileData.append("file", fileObj.file);
      fileData.append("description", fileObj.description);
      await uploadFile(memberId, fileData);
    }

    // RESET FORM
    setFormData({
      name: "",
      age: "",
      blood_group: "A+",
      nationality: "",
      files: []
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setEditingId(null);
    setSearch("");
    fetchMembersData("");

  } catch (error) {
    console.log(error);
    alert("Error saving data");
  } finally {
    setSubmitting(false);
  }};
  const handleDelete = async (id) => {
    await deleteMember(id);
    fetchMembersData();
  };

  return (
    <div className="min-h-screen bg-cover bg-center p-6 md:p-10" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="max-w-6xl mx-auto space-y-6">

        {/* FORM CARD */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          {/* Form Header */}
          <div className="flex items-center gap-2 mb-5">
            <FaUserPlus className="text-blue-500 text-sm" />
            <span className="text-blue-500 font-semibold text-xs uppercase tracking-widest"> Add New Profile </span>
          </div>

          {/* Form Row */}
          <form onSubmit={handleSubmit}>
            <div className="flex flex-wrap gap-3 items-center">
              {/* Full Name */}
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

              {/* Age */}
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

              {/* Blood Group */}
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

              {/* Nationality */}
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

              {/* File Input */}
         
              <label className="flex items-center justify-between w-[220px] border border-gray-300 rounded-lg px-3 py-[9px] text-sm text-gray-600 bg-white hover:bg-gray-50 transition">
                {/* Left side: Choose Files */}
                <span className="text-xs font-medium whitespace-nowrap">
                  Choose Files
                </span>

                <input  type="file"  multiple  onChange={handleFileChange}  ref={fileInputRef}  className="hidden"  />
                {/* Right side: File names */}
                {formData.files.length > 0 && (
                  <span className="text-xs text-gray-400 max-w-[100px] truncate text-right ml-2">
                    {formData.files.map((f) => f.file.name).join(", ")}
                  </span>
                )}
              </label>
              {/* Submit Button */}
              <Button  type="submit"  variant="contained"  disabled={submitting}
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
                {submitting ? "..." : editingId ? "Update" : "Create"}
              </Button>
            </div>

            {/* File Description Cards */}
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
                      sx={{ color: "#9ca3af", "&:hover": { color: "#ef4444" } }}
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
        <div className="max-w-sm ">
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
                  <FaSearch style={{ color: "#1f68e6", fontSize: "13px", marginLeft:"10px" }} />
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
                {["Member Name", "Age", "Blood Group", "Nationality", "Medical Files", "Actions"].map((h) => (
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
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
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
                    {/* Name */}
                    <TableCell align="center"  sx={{ fontSize: "13px", fontWeight: 600, color: "#111827", py: 2 }}  >
                      {user.name}
                    </TableCell>

                    {/* Age */}
                    <TableCell  align="center"  sx={{ fontSize: "13px", color: "#374151", py: 2 }} >
                      {user.age}
                    </TableCell>

                    {/* Blood Group */}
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

                    {/* Nationality */}
                    <TableCell align="center"  sx={{ fontSize: "13px", color: "#374151", py: 2 }} >
                      {user.nationality || "Indian"}
                    </TableCell>

                    {/* Files */}
                    <TableCell align="center" sx={{ py: 2, minWidth: 160 }}>
                      {user.files?.slice(0, 1).map((file) => (
                        <div key={file.id}
                          className="flex items-center justify-between gap-2 bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-100" >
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

                    {/* Actions */}
                    <TableCell align="center" sx={{ py: 2 }}>
                      <div className="flex items-center justify-center gap-1">
                        <IconButton  size="small"  onClick={() => navigate(`/family/${user.id}`)}
                          sx={{  color: "#9ca3af",   "&:hover": { color: "#374151", backgroundColor: "#f3f4f6" },  borderRadius: "6px", padding: "6px",  }} >
                          <FaEdit style={{ fontSize: "18px" }} />
                        </IconButton>

                        <IconButton  size="small"  onClick={() => handleDelete(user.id)}
                          sx={{  color: "#f87171",  "&:hover": { color: "#dc2626", backgroundColor: "#fef2f2" }, borderRadius: "6px", padding: "6px", }} >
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