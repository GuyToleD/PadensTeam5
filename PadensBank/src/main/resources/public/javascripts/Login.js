import { login } from "./api.js";
import { fireErrorSwal } from "./swal.js";

document.addEventListener("DOMContentLoaded", () => {
  // If user is logged in move to next page
  if (window.localStorage.getItem("user")) {
    window.location.href = "/home";
  }
  
  document.getElementById("login").addEventListener("click", () => {
    loginUser(document.getElementById("accountNum").value, document.getElementById("password").value);
  });
});

const loginUser = async (accountNum, password) => {
  try {
    const userData = await login(accountNum, password);

    window.localStorage.setItem("user", JSON.stringify(userData));
    window.location.href = "/home";
  } catch (error) {
    fireErrorSwal("התחברות לא הצליחה");
  }
};


