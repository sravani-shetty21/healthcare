import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
  uploadFile,
} from "../api/services";

// 🔹 FETCH MEMBERS
export const fetchMembers = createAsyncThunk(
  "members/fetchMembers",
  async (search = "", { rejectWithValue }) => {
    try {
      const res = await getMembers(search);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch members");
    }
  }
);

// 🔹 SAVE MEMBER (Create or Update + File Uploads)
// We handle the sequential logic (Create -> Upload Files) here in Redux
export const saveMember = createAsyncThunk(
  "members/saveMember",
  async ({ formData, files, editingId }, { rejectWithValue, dispatch }) => {
    try {
      let memberId;

      // 1. Create or Update the Member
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

      // 2. Upload Files if any exist
      if (files && files.length > 0) {
        for (const fileObj of files) {
          const fileData = new FormData();
          fileData.append("file", fileObj.file);
          fileData.append("description", fileObj.description);
          await uploadFile(memberId, fileData);
        }
      }

      // 3. Refetch members to update the list
      // We dispatch fetchMembers here to ensure the list is fresh after upload
      dispatch(fetchMembers()); 

      return { success: true, memberId };
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response?.data || "Failed to save member");
    }
  }
);

// 🔹 DELETE MEMBER
export const removeMember = createAsyncThunk(
  "members/removeMember",
  async (id, { rejectWithValue }) => {
    try {
      await deleteMember(id);
      return id; // Return ID to remove it from the array locally
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to delete member");
    }
  }
);

const membersSlice = createSlice({
  name: "members",
  initialState: {
    items: [],
    loading: false,
    submitting: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // --- FETCH ---
      .addCase(fetchMembers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- SAVE (Create/Update) ---
      .addCase(saveMember.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(saveMember.fulfilled, (state) => {
        state.submitting = false;
      })
      .addCase(saveMember.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })

      // --- DELETE ---
      .addCase(removeMember.pending, (state) => {
        state.loading = true; // You can use a separate deleting flag if preferred
      })
      .addCase(removeMember.fulfilled, (state, action) => {
        state.loading = false;
        // Optimistic removal or filter by ID
        state.items = state.items.filter((user) => user.id !== action.payload);
      })
      .addCase(removeMember.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = membersSlice.actions;
export default membersSlice.reducer;