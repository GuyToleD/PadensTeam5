import { createNavbar } from './navbar.js';
import Chart from 'chart.js/auto';
import { serverURL } from "./api.js";


document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").appendChild(createNavbar());
    document.getElementById("statistics-tab").appendChild(createStatisticTab());
    const user = JSON.parse(window.localStorage.getItem('user'));
})

const createStatisticTab = () => {
  const nav = document.createElement("nav");
  nav.classList.add("navbar", "navbar-expand-lg", "px-4");

  const container = document.createElement("div");
  container.classList.add("d-flex", "justify-content-center");

  const navbarContent = document.createElement("div");
  navbarContent.classList.add("row");

  const options = [
    { route: "/statistics-disection", title: "ניתוח קטגוריות" },
    { route: "/statistics-follow", title: "מעקב" },
  ];

  options.forEach((option) => {
    const li = document.createElement("p");
    li.classList.add( "px-3","col", "display-6");
    
    const routeLink = document.createElement("a");
    routeLink.classList.add("nav-link", "text-nowrap", "text-center");
    routeLink.href = option.route;
    routeLink.text = option.title;

    const fullURL = window.location.href;
    const currRoute = fullURL.substring(serverURL.length);
    const onRouteEffect = "active";

    console.log(currRoute)

    if (currRoute === option.route) {
      routeLink.classList.add("text-decoration-underline", onRouteEffect);
    }

    if (currRoute.substring(0,11) === "/statistics") {
      document.getElementById("statistics").classList.add(onRouteEffect)
    }

    li.appendChild(routeLink);
    navbarContent.appendChild(li);
  });

  container.appendChild(navbarContent);

  nav.appendChild(container);

  return nav;
};
export { createStatisticTab };