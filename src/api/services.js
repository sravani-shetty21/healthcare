import API from "./axios";

// AUTH
export const loginUser = (data) => API.post("login/", data);
export const registerUser = (data) => API.post("register/", data);

export const forgotPassword = (data) =>
  API.post("forgot-password/", data);

export const resetPassword = (data) =>
  API.post("reset-password/", data);

// FAMILY MEMBERS
export const getMembers = (search) =>
  API.get(`users/?search=${search}`);

export const createMember = (data) =>
  API.post("users/", data);

// FIXED (PATCH instead of PUT)
export const updateMember = (id, data) =>
  API.patch(`users/${id}/`, data);

export const deleteMember = (id) =>
  API.delete(`users/${id}/`);

export const uploadFile = (id, formData) =>
  API.post(`users/${id}/add_file/`, formData);

export const deleteFile = (memberId, fileId) =>
  API.delete(`users/${memberId}/delete-file/${fileId}/`);
// GET SINGLE MEMBER
export const getFamilyMemberById = (id) =>
  API.get(`users/${id}/`);

export const updateFile = (memberId, fileId, data) => {
  return API.patch(
    `users/${memberId}/edit-file/${fileId}/`,
    data
  );
};

export const summarizeFile = (fileUrl) => {
  const formData = new FormData();

  return fetch(fileUrl)
    .then(res => res.blob())
    .then(blob => {
      const nameFromUrl = fileUrl.split("/").pop() || "report";

      formData.append("file", blob, nameFromUrl);

      return API.post("summarize-report/", formData);
    });
};

// DOCTORS
export const getDoctors = () => API.get("doctors/");
export const getDoctorById = (id) => API.get(`doctors/${id}/`);

export const bookAppointment = (data) =>
  API.post("appointments/", data);

export const getSlots = (doctorId, date) =>
  API.get(`doctors/${doctorId}/slots/?date=${date}`);




//Services


// SERVICES
export const getServices = () => API.get("services/");

export const getServiceById = (id) =>
  API.get(`services/${id}/`);

export const bookService = (data) =>
  API.post("bookings/", data);