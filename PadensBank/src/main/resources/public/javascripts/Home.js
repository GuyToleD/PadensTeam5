import { createNavbar } from './navbar.js';

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").appendChild(createNavbar());
    document.getElementById("new-transact-btn").addEventListener("click",modelPopUp);
    const user = JSON.parse(window.localStorage.getItem('user'));
});

const modelPopUp = (event) => {
    console.log("model");

    const modal = document.createElement("div");
    modal.classList.add("modal");
    modal.tabIndex =  "-1";

    return modal;
};
