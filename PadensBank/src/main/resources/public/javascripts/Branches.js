import { getBranchesData } from './api.js';
import { createNavbar } from './navbar.js';
import { fireErrorSwal } from './swal.js';

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").appendChild(createNavbar());
  const user = JSON.parse(window.localStorage.getItem('user'));

  loadBranches();
});

const loadBranches = async () => {
  try {
    const branchesData = [... await getBranchesData()];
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
  details.classList.add("d-flex", "align-items-center")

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
    hasAccessibility.title = "הסניף נגיש";
    hasAccessibility.ariaHidden = "true";

    details.appendChild(hasAccessibility);
  }

  if (branchData.hasATM) {
    const hasATM = document.createElement("i");
    hasATM.classList.add("fa", "fa-money");
    hasATM.title = "בסניף יש כספומט";
    hasATM.ariaHidden = "true";

    details.appendChild(hasATM);
  }

  const titles = document.createElement("div");
  titles.id = 'titles';
  titles.classList = "d-flex flex-column";


  const name = document.createElement("span");
  name.innerText = branchData.name;
  name.classList.add("h3", "text-end", "branch-name");
  titles.appendChild(name);

  const address = document.createElement("span");
  address.innerText = branchData.address;
  address.classList.add("text-end", "branch-address");
  titles.appendChild(address);

  const branch = document.createElement("li");
  branch.classList.add("list-group-item", "d-flex", "justify-content-between")
  branch.appendChild(details);
  branch.appendChild(titles);

  return branch;
}

const isOpen = (branch) => {
  const currentTime = getCurrentFormatedTime();

  return branch.opensAt <= currentTime && currentTime < branch.closesAt;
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