import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loginUser: false,
  userDetails: [],
  tokenId: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoginUser: state => {
      state.loginUser = true;
    },
    setUserDetails: (state, action) => {
      state.userDetails = action.payload;
    },
    setTokenId: (state, action) => {
      state.tokenId = action.payload;
    },
    logOut: state => {
      (state.loginUser = false),
        (state.userDetails = []),
        (state.tokenId = null);
    },
  },
});

export const { setLoginUser, setUserDetails, setTokenId, logOut } =
  authSlice.actions;

export default authSlice.reducer;