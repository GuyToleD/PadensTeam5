import { serverURL } from "./api.js";

const createNavbar = () => {
  const nav = document.createElement("nav");
  nav.classList.add("navbar", "navbar-expand-lg", "px-3");

  const container = document.createElement("div");
  container.classList.add("container-fluid");

  const logo = document.createElement("img");
  logo.src = "../assets/logo.png";
  logo.setAttribute("height", "80vh");

  container.appendChild(logo);

  const navbarContent = document.createElement("div");
  navbarContent.classList.add("collapse", "navbar-collapse");

  const ul = document.createElement("ul");
  ul.classList.add("navbar-nav", "mb-2", "mb-lg-0");

  const options = [
    { route: "/statistics", title: "סטטיסטיקה" },
    { route: "/branch", title: " סניפים" },
    { route: "/home", title: " חשבון" },
    { route: "/info-service", title: "מידע ושירות" },
  ];

  options.forEach((option) => {
    const navElement = document.createElement("li");
    navElement.classList.add("nav-item", "h4");

    const routelink = document.createElement("a");
    routelink.classList.add("nav-link", "px-1");
    routelink.href = option.route;
    routelink.text = option.title;
    routelink.id = option.route.substring(1);

    const fullURL = window.location.href;
    const currRoute = fullURL.substring(serverURL.length);
    const onRouteEffect = "active";

    if (currRoute === option.route) {
      routelink.classList.add(onRouteEffect);
    }

    navElement.appendChild(routelink);
    ul.appendChild(navElement);
  });

  navbarContent.appendChild(ul);
  container.appendChild(navbarContent);

  const greetingUser = document.createElement("div");
  const logout = document.createElement("a");
  logout.href = "/";
  logout.id = "logout";
  logout.text = "התנתקות";

  logout.addEventListener("click", () => {
      window.localStorage.clear();
  });

  const helloSpan = document.createElement("span");
  helloSpan.id = "hello";
  const user = JSON.parse(window.localStorage.getItem("user"));
  const userGreeting = document.createTextNode(` שלום ${user?.firstName}`);
  helloSpan.appendChild(userGreeting);

  greetingUser.appendChild(logout);
  greetingUser.appendChild(helloSpan);

  container.appendChild(greetingUser);
  nav.appendChild(container);

  return nav;
};

export { createNavbar };