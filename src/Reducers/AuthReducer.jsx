let AuthReducer = (state, action) => {
  switch (action.type) {
    case "SET_REGISTERDATA":
      return { ...state, registerationData: action.payload };
    case "LOGIN":
      return { ...state, isAuthUser: action.payload };
    case "SET_WHICH_VALIDATION":
      return { ...state, whichValidation: action.payload };
    case "SET_GENRATED_OTP":
      return { ...state, genratedOtp: action.payload };
    case "LOGOUT":
      return { ...state, isAuthUser: null };
    case "SET_ALLUSERS":
      return { ...state, allUsers: action.payload };
    case "PORTAL":
      return { ...state, isPortalVisible: !state.isPortalVisible };
    default:
      return state;
  }
};

export default AuthReducer;
