import { createNavbar } from './navbar.js';
import { serverURL, getExpensesOfAccountByMonth, getIncomesOfAccountByMonth, getCategories, getDisectionSum } from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").appendChild(createNavbar());
    document.getElementById("statistics-tab").appendChild(createStatisticTab());
    const user = JSON.parse(window.localStorage.getItem('user'));

    createTrackinGraph(12, user.accountNum);
    createDisectionGraph(user.accountNum);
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
        li.classList.add("px-3", "col", "display-6");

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

        if (currRoute.substring(0, 11) === "/statistics") {
            document.getElementById("statistics").classList.add(onRouteEffect)
        }

        li.appendChild(routeLink);
        navbarContent.appendChild(li);
    });

    container.appendChild(navbarContent);

    nav.appendChild(container);

    return nav;
};

const months = ['January', 'Febuary', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const createTransectionsArrayByMonth = async (monthsAmount, transactionType, accountNum, url) => {
    const currDate = new Date();
    let iretateDate = new Date(currDate.getFullYear() - 1, currDate.getMonth() + 1, currDate.getDate());

    const currMonthsToShow = [];

    for (let index = 0; index < monthsAmount; index++) {
        const startDate = createStartDate(iretateDate);
        const endDate = createEndDate(iretateDate);

        currMonthsToShow.push(months[iretateDate.getMonth()]);

        transactionType.push(await url(accountNum, startDate, endDate));
        iretateDate.setMonth((iretateDate.getMonth()) % 12 + 1);
    }

    return currMonthsToShow;
};

const createStartDate = (date) => {
    const startdate = `1.${date.getMonth() + 1}.${date.getFullYear()}`;

    return startdate;
};


const createEndDate = (date) => {
    const endDate = `${daysInMonth(date)}.${date.getMonth() + 1}.${date.getFullYear()}`;

    return endDate;
};

const daysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    return new Date(year, month, 0).getDate();
};

const createTrackinGraph = async (monthsAmount, accountNum) => {
    const incomeExpenceGraph = document.getElementById("tracking-graph");

    const expenses = [];
    const incomes = [];

    const currMonthsToShow = await createTransectionsArrayByMonth(monthsAmount, incomes, accountNum, getIncomesOfAccountByMonth);
    await createTransectionsArrayByMonth(monthsAmount, expenses, accountNum, getExpensesOfAccountByMonth);


    const labels = currMonthsToShow;
    const data = {
        labels: labels,
        datasets: [
            {
                label: 'הכנסות',
                data: incomes,
                borderColor: 'rgb(242, 140, 40)',
            },
            {
                label: 'הוצאות',
                data: expenses,
                borderColor: '	rgb(199,21,133)',
            }
        ]
    };

    const myChart = new Chart(incomeExpenceGraph, {
        type: "line",
        data: data,
        options: {
            scales: {
                y: {
                    min: 0,
                }
            }
        }
    });
};

const createDisectionGraph = async (accountNum) => {
    const incomeExpenceGraph = document.getElementById("disection-graph");

    const categories = [... await getCategories()].map((category) => category['categoryName']);
    var disectionSum = [... await getDisectionSum(accountNum)];
    var barColors = ['rgb(255, 99, 132)', 'rgb(255, 159, 64)', 'rgb(75, 192, 192)', 'rgb(255, 205, 86)'];


    new Chart(incomeExpenceGraph, {
        type: "pie",
        data: {
            labels: categories,
            datasets: [{
                backgroundColor: barColors,
                data: disectionSum
            }]
        },
        options: {
            title: {
                display: true,
                text: "World Wide Wine Production"
            }
        }
    });
}

export { createStatisticTab };