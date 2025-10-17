const AUTH_BASE_URL = `${import.meta.env.VITE_API_URL}/auth`;
const TODO_BASE_URL = `${import.meta.env.VITE_API_URL}/todo`

const Api = {
  SIGN_UP_URL: `${AUTH_BASE_URL}/register`,
  LOGIN_URL: `${AUTH_BASE_URL}/login`,
  ADMIN_USERS: `${TODO_BASE_URL}/admin-user`,
  GET_PROFILE:`${TODO_BASE_URL}/user-profile`,
  ADD_TODO: `${TODO_BASE_URL}/add-todo`,
  GET_TODO: `${TODO_BASE_URL}/get-todo`,
  DELETE_TODO: `${TODO_BASE_URL}`,
  UPDATE_TODO: `${TODO_BASE_URL}/update-todo`,
  ADD_CART: `${TODO_BASE_URL}/todo-cart`,
  GET_CART:`${TODO_BASE_URL}/get-cart`
};

export default Api;
