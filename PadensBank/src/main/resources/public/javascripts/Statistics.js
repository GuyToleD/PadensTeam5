import { createNavbar } from './navbar.js';
import { serverURL } from "./api.js";
import Chart from 'chart.js';

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").appendChild(createNavbar());
    document.getElementById("statistics-tab").appendChild(createStatisticTab());
    const user = JSON.parse(window.localStorage.getItem('user'));

    createTrackinGraph();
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

const createTrackinGraph = () => {
    const incomeExpenceGraph = document.getElementById("tracking_graph");

    const DATA_COUNT = 12;
    const NUMBER_CFG = {count: DATA_COUNT, min: 0, max: 100};

    const labels = Utils.months({count: 12});
    const data = {
    labels: labels,
    datasets: [
        {
        label: 'Dataset 1',
        data: Utils.numbers(NUMBER_CFG),
        borderColor: Utils.CHART_COLORS.red,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.red, 0.5),
        },
        {
        label: 'Dataset 2',
        data: Utils.numbers(NUMBER_CFG),
        borderColor: Utils.CHART_COLORS.blue,
        backgroundColor: Utils.transparentize(Utils.CHART_COLORS.blue, 0.5),
        }
    ]
    };

    const myChart = new Chart(incomeExpenceGraph, {
        type: "line",
        data: data,
        options: {}
    });
}

export { createStatisticTab };