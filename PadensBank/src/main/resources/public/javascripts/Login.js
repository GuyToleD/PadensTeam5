import { login } from "./api.js";
import { fireErrorSwal } from "./swal.js";

document.addEventListener("DOMContentLoaded", () => {
  checkIfUserIsLoggedIn();
  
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

const checkIfUserIsLoggedIn = () => {
  if (window.localStorage.getItem("user")) {
    window.location.href = "/home";
  } 
};
