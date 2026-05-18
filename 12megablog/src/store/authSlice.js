import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status: false,
    userData: null
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            state.status = true;

            // 🔥 SAFE: ensure only plain object goes into Redux
            state.userData = action.payload
                ? JSON.parse(JSON.stringify(action.payload))
                : null;
        },

   login: (state, action) => {
    state.status = true;
    state.userData = action.payload; // ✔️ correct
},
    }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;