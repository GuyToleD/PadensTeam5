import { createNavbar } from './navbar.js';
import Chart from 'chart.js/auto';

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").appendChild(createNavbar());
    const user = JSON.parse(window.localStorage.getItem('user'));
})