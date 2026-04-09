import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getFamilyMemberById, updateMember, uploadFile, deleteFile} from "../api/services";


import {Box,Button,Card,CardContent,Divider,IconButton,InputLabel,MenuItem,Select,TextField,Tooltip,Typography,CircularProgress,Chip} from "@mui/material";

import {Visibility,Download,Delete,Close,AddAPhoto, InsertDriveFile,} from "@mui/icons-material";


function FamilyMemberProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [member, setMember]     = useState(null);
  const [formData, setFormData] = useState({});
  const [files, setFiles]       = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [saving, setSaving]     = useState(false);



  useEffect(() => { fetchMember(); }, [id]);

  const fetchMember = async () => {
    const res = await getFamilyMemberById(id);
    setMember(res.data);
    setFormData(res.data);
    setFiles(res.data.files || []);
  };


  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSelect = (name, value) =>
    setFormData((prev) => ({ ...prev, [name]: value }));

  const handleImageChange = (e) => {
    if (e.target.files?.[0])
      setFormData((prev) => ({ ...prev, profile_photo: e.target.files[0] }));
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files).map((file) => ({ file, description: "" }));
    setNewFiles((prev) => [...prev, ...selected]);
  };

  const handleDescChange = (i, val) => {
    const updated = [...newFiles];
    updated[i].description = val;
    setNewFiles(updated);
  };

  const removeNewFile = (index) => setNewFiles(newFiles.filter((_, i) => i !== index));

  const handleUpdate = async () => {
    try {
      setSaving(true);
      const fd = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key !== "files" && key !== "profile_photo") fd.append(key, formData[key]);
      });
      if (formData.profile_photo instanceof File)
        fd.append("profile_photo", formData.profile_photo);

      await updateMember(id, fd);

      for (let f of newFiles) {
        const fileData = new FormData();
        fileData.append("file", f.file);
        fileData.append("description", f.description);
        await uploadFile(id, fileData);
      }

      alert("Profile updated successfully");
      setNewFiles([]);
      fetchMember();
    } catch {
      alert("Update failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async (url) => {
    try {
      const res  = await fetch(url);
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href     = window.URL.createObjectURL(blob);
      link.download = url.split("/").pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  const handleSummarize    = (fileUrl) => navigate("/summary", { state: { fileUrl } });
  const handleSummarizeAll = () => navigate("/summary", { state: { files } });

  const handleDeleteFile = async (fileId) => {
    if (window.confirm("Delete this file?")) {
      await deleteFile(id, fileId);
      fetchMember();
    }
  };

  if (!member)
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <CircularProgress />
      </div>
    );

  const avatarSrc = formData.profile_photo instanceof File ? URL.createObjectURL(formData.profile_photo) : member.profile_photo;
  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      backgroundColor: "#fff",
      "&:hover fieldset": { borderColor: "#3b82f6" },
      "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 md:px-20">
      <Card elevation={18} sx={{ borderRadius: "16px", border: "none", overflow: "hidden", maxWidth: "100%" }}>
        <CardContent sx={{ p: 0 }}>

          {/* HEADER  */}
          <div className="bg-slate-800 mx-3 mt-3 rounded-xl p-2 text-white flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative group">
              <img src={avatarSrc} alt="profile" className="w-32 h-32 rounded-full object-cover border-4 border-slate-700 shadow-lg transition-opacity group-hover:opacity-75" />
              <Tooltip title="Change photo">
                <label className="absolute bottom-1 right-1 bg-blue-600 hover:bg-blue-500 text-white rounded-full p-2 cursor-pointer shadow-lg transition-transform hover:scale-110 flex items-center justify-center">
                  <AddAPhoto sx={{ fontSize: 16 }} />
                  <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                </label>
              </Tooltip>
            </div>
            
            {/* Title */}
            <div className="text-center md:text-left">
              <Typography variant="h4" fontWeight={700} letterSpacing="-0.5px"> {formData.name || "Member Profile"} </Typography>
              <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.5 }}> Personal Health Record &amp; Identity Details </Typography>
            </div>
          </div>

          {/*  BODY  */}
          <div className="p-2 md:p-4 space-y-6">

            {/*  GENERAL INFORMATION  */}
            <section className="space-y-4">
              <Typography variant="overline" sx={{ color: "#3b434e", fontWeight: 700, letterSpacing: "0.1em", fontSize: 18 }} > General Information </Typography>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

                {/* Full Name */}
                <div className="min-w-[180px] space-y-1">
                  <InputLabel sx={{ fontSize: 15, fontWeight: 600, color: "#475569", mb: 0.5 }}> Full Name </InputLabel>
                  <TextField size="small" fullWidth name="name" value={formData.name || ""} onChange={handleChange} sx={inputSx}/>
                </div>

                {/* Age */}
                <div className="min-w-[100px] space-y-1">
                  <InputLabel sx={{ fontSize: 15, fontWeight: 600, color: "#475569", mb: 0.5 }}> Age </InputLabel>
                  <TextField size="small"  fullWidth name="age" value={formData.age || ""} onChange={handleChange} sx={inputSx} />
                </div>

                {/* Gender */}
                <div className="min-w-[140px] space-y-1">
                  <InputLabel sx={{ fontSize: 15, fontWeight: 600, color: "#475569", mb: 0.5 }}> Gender </InputLabel>
                  <Select size="small" fullWidth value={formData.gender || ""} onChange={(e) => handleSelect("gender", e.target.value)} sx={{ borderRadius: "8px", backgroundColor: "#fff" }} >
                    {["Male", "Female", "Other"].map((g) => ( <MenuItem key={g} value={g}>{g}</MenuItem> ))}
                  </Select>
                </div>

                {/* Relation */}
                <div className="min-w-[150px] space-y-1">
                  <InputLabel sx={{ fontSize: 15, fontWeight: 600, color: "#475569", mb: 0.5 }}> Relation </InputLabel>
                  <TextField size="small" fullWidth name="relation" value={formData.relation || ""} onChange={handleChange} sx={inputSx} />
                </div>

                {/* Nationality */}
                <div className="min-w-[150px] space-y-1">
                  <InputLabel sx={{ fontSize: 15, fontWeight: 600, color: "#475569", mb: 0.5 }}> Nationality </InputLabel>
                  <TextField size="small" fullWidth name="nationality" value={formData.nationality || ""} onChange={handleChange} sx={inputSx} />
                </div>

                {/* Blood Group */}
                <div className="min-w-[130px] space-y-1">
                  <InputLabel sx={{ fontSize: 15, fontWeight: 600, color: "#475569", mb: 0.5 }}> Blood Group </InputLabel>
                  <Select size="small" fullWidth value={formData.blood_group || ""} onChange={(e) => handleSelect("blood_group", e.target.value)} sx={{ borderRadius: "8px", backgroundColor: "#fff" }}>
                    {bloodGroups.map((bg) => (<MenuItem key={bg} value={bg}>{bg}</MenuItem>))}
                  </Select>
                </div>
              </div>
            </section>

            <Divider sx={{ borderColor: "#f1f5f9" }} />

            {/* MEDICAL RECORDS  */}
            <section className="space-y-4">
              <div className="flex flex-wrap justify-between items-end gap-3">
                <div>
                  <Typography variant="overline" sx={{ color: "#64748b", fontWeight: 700, letterSpacing: "0.1em" }} > Medical Records </Typography>
                  <Typography variant="caption" sx={{ display: "block", color: "#94a3b8" }}> View or upload lab reports and prescriptions </Typography>
                </div>

                <div className="flex gap-4 flex-wrap">
                  <Button  variant="contained" onClick={handleSummarizeAll}
                    sx={{ backgroundColor: "#2563eb", borderRadius: "8px", textTransform: "none", fontWeight: 600, "&:hover": { backgroundColor: "#1d4ed8" }, }} >
                    Summarize All Files
                  </Button>

                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors">
                    + Add New Files
                    <input type="file" multiple className="hidden" onChange={handleFileChange} />
                  </label>
                </div>
              </div>

              {/*  FILES TABLE */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl ">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      {["S.No", "Medical Files", "Date", "Summary", "Actions"].map((h) => (
                        <th key={h} className="text-left p-3 text-sm  font-bold text-slate-550 uppercase tracking-wider "> {h} </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {files.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-10 text-slate-400 text-sm">  No medical records found. Upload files above. </td>
                      </tr>
                    )}
                    {files.map((f, index) => (
                      <tr key={f.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">

                        {/* S.No */}
                        <td className="p-5  text-slate-500 font-medium">{index + 1}</td>

                        {/* File + Description */}
                        <td className="p-2">
                          <div className="flex items-center gap-3">
                            {/* <div className="p-2 bg-blue-0 text-blue-600 rounded-lg flex-shrink-0">
                              <MedicalServices sx={{ fontSize: 14 }} />
                            </div> */}
                            <div className="p-  text-blue-600 ">
                              <InsertDriveFile sx={{ fontSize: 18 }} />
                            </div>


                            <div className="flex flex-col">
                              <span className="font-semibold text-slate-700 text-sm"> {f.description || "Untitled"} </span>
                              <span className="text-xs text-slate-400 truncate max-w-[200px]"> {f.file.split("/").pop()} </span>
                            </div>
                          </div>
                        </td>

                        {/* Date */}
                        <td className="p-1 text-slate-500 text-sm whitespace-nowrap">
                          {f.uploaded_at ? new Date(f.uploaded_at).toLocaleString() : "—"}
                        </td>

                        {/* Summary */}
                        <td className="p-1">
                          <Button size="small" onClick={() => handleSummarize(f.file)}
                            sx={{ color:"#16a34a",textTransform:"none",fontWeight: 700,fontSize: "0.8rem", "&:hover": { backgroundColor: "#f0fdf4" }, borderRadius: "6px", }}>
                            Summarize
                          </Button>
                        </td>

                        {/* Actions */}
                        <td className="p-3">
                          <div className="flex gap-1 items-center">
                            <Tooltip title="View">
                              <IconButton component="a" href={f.file} target="_blank"  rel="noreferrer" size="small"
                                sx={{ color: "#3b82f6", "&:hover": { color: "#3b82f6" } }} >
                                <Visibility sx={{ fontSize: 22 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Download">
                              <IconButton size="small" onClick={() => handleDownload(f.file)} sx={{ color: "#3b82f6", "&:hover": { color: "#3b82f6" } }}>
                                <Download sx={{ fontSize: 23 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton size="small" onClick={() => handleDeleteFile(f.id)} sx={{ color: "#ef4444", "&:hover": { color: "#ef4444" } }}>
                                <Delete sx={{ fontSize: 22 }} />
                              </IconButton>
                            </Tooltip>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ── PENDING UPLOADS ──────────────────────────────── */}
              {newFiles.length > 0 && (
                <div className="mt-6 pt-6 border-t border-dashed border-slate-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Typography variant="caption" sx={{ color: "#2563eb", fontWeight: 700, letterSpacing: "0.08em" }}> PENDING UPLOADS </Typography>
                    <Chip label={newFiles.length} size="small" sx={{ backgroundColor: "#dbeafe", color: "#2563eb", fontWeight: 700, height: 20, fontSize: 11 }}/>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {newFiles.map((f, i) => (
                      <div
                        key={i}
                        className="relative border-2 border-blue-100 hover:border-blue-300 rounded-xl p-4 bg-blue-50/30 flex flex-col gap-3 transition-all"
                      >
                        {/* Remove button */}
                        <Tooltip title="Remove">
                          <IconButton size="small" onClick={() => removeNewFile(i)}
                            sx={{position: "absolute", top: -10, right: -10,backgroundColor: "#fff",border: "1px solid #fecaca", color: "#ef4444",  width: 24, height: 24, "&:hover": { backgroundColor: "#fef2f2" }, }} >
                            <Close sx={{ fontSize: 12 }} />
                          </IconButton>
                        </Tooltip>

                        <div className="flex flex-col">
                          <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 700, fontSize: 10, letterSpacing: "0.08em" }}>  FILE NAME </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 500, color: "#334155", fontSize: 12 }} className="truncate"> {f.file.name}  </Typography>
                        </div>

                        <div className="flex flex-col gap-1">
                          <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 700, fontSize: 10, letterSpacing: "0.08em" }}>  ADD DESCRIPTION </Typography>
                          <TextField size="small"  fullWidth  value={f.description}
                            onChange={(e) => handleDescChange(i, e.target.value)}
                            placeholder="e.g. Blood report, Prescription..."
                            sx={{"& .MuiOutlinedInput-root": { borderRadius: "8px",
                                backgroundColor: "#fff",fontSize: 12,
                                "&:hover fieldset": { borderColor: "#93c5fd" },
                                "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
                              },
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
            {/*  ACTION BUTTONS  */}
            <div className="flex justify-end items-center gap-4 pt-4">
              <Button variant="text" onClick={() => navigate(-1)} sx={{ color: "#64748b", textTransform: "none", fontWeight: 600 }}> Discard Changes </Button>
              <Button variant="contained"
                onClick={handleUpdate} disabled={saving}
                sx={{ backgroundColor: "#2563eb",borderRadius: "8px", textTransform: "none", fontWeight: 700, px: 4,height: 44,boxShadow: "0 4px 14px rgba(37,99,235,0.35)",
                  "&:hover": { backgroundColor: "#1d4ed8" },
                }} >
                {saving ? <CircularProgress size={18} sx={{ color: "#fff" }} /> : "Save & Update Profile"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default FamilyMemberProfile;