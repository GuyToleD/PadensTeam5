import { createNavbar } from './navbar.js';
import { fireErrorSwal } from './swal.js';

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").appendChild(createNavbar());
  const user = JSON.parse(window.localStorage.getItem('user'));

  loadBranches();
});

const getData = async (url) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`)
  }

  return res
};

const loadBranches = async () => {
  try {
    const branchesData = [... await (await getData('http://localhost:9090/branches')).json()];
    const branches = document.getElementById("branches");

    branchesData.forEach(branchData => {
      const branch = createBranch(branchData);

      branches.appendChild(branch);
    });
  } catch (error) {
    fireErrorSwal('שגיאה בקבלת הסניפים');
  }
}

const createBranch = (branchData) => {
  const details = document.createElement("div");
  details.id = 'details';

  const openStatus = document.createElement("span");

  if (isOpen(branchData)) {
    openStatus.innerText = 'פתוח כעת';
    openStatus.classList.add("open-branch");
  } else {
    openStatus.innerText = 'סגור כעת';
    openStatus.classList.add("close-branch");

  }

  details.appendChild(openStatus);

  if (branchData.hasAccessibility) {
    const hasAccessibility = document.createElement("i");
    hasAccessibility.classList.add("fa", "fa-wheelchair");
    hasAccessibility.ariaHidden = "true";

    details.appendChild(hasAccessibility);
  }

  if (branchData.hasATM) {
    const hasATM = document.createElement("i");
    hasATM.classList.add("fa", "fa-money");
    hasATM.ariaHidden = "true";

    details.appendChild(hasATM);
  }

  const titles = document.createElement("div");
  titles.id = 'titles';
  titles.classList = "d-flex flex-column";


  const name = document.createElement("span");
  name.innerText = branchData.name;
  titles.appendChild(name);

  const address = document.createElement("span");
  address.innerText = branchData.address;
  titles.appendChild(address);

  const branch = document.createElement("li");
  branch.classList.add("list-group-item", "d-flex", "justify-content-between")
  branch.appendChild(details);
  branch.appendChild(address);

  return branch;
}

const isOpen = (branch) => {
  const currentTime = formatToSeconds(getCurrentFormatedTime());

  return formatToSeconds(branch.opensAt) <= currentTime && currentTime < formatToSeconds(branch.closesAt);
}

const formatToSeconds = (formatedTime) => {
  const formatedTimeSplited = formatedTime.split(':');

  return (+formatedTimeSplited[0]) * 60 * 60 + (+formatedTimeSplited[1]) * 60 + (+formatedTimeSplited[2]);
}

const getCurrentFormatedTime = () => {
  const time = new Date();
  const hours = fixTime(time.getHours());
  const minutes = fixTime(time.getMinutes());
  const seconds = fixTime(time.getSeconds());

  return `${hours}:${minutes}:${seconds}`;
}

const fixTime = (time) => {
  if (time < 10) {
    time = "0" + time;
  }

  return time;
}