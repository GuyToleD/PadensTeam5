import { createNavbar } from './navbar.js';
import { lastTransactionsOfAccount } from './api.js';

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").appendChild(createNavbar());
    const user = JSON.parse(window.localStorage.getItem('user'));

    createBalance(user.balance);
    updateTransactions(user.accountNum);
});

const updateTransactions = async (accountNum) => {
    const transactions = await lastTransactionsOfAccount(accountNum);

    const transactionContainers = document.getElementsByClassName("transition");
    const transactionAmounts = document.getElementsByClassName("amount");
    const transactionDescriptions = document.getElementsByClassName("description");

    [...transactions].forEach((transaction, index) => {
        addTransactionType(transaction, accountNum, transactionContainers[index]);
        createTransactionInfo(transactionAmounts[index], `₪${transaction.amount}`);
        createTransactionInfo(transactionDescriptions[index], transaction.description);
        transactionContainers[index].setAttribute("data-bs-toggle", "modal");
        transactionContainers[index].setAttribute("data-bs-target", "#transition-modal");
        transactionContainers[index].addEventListener("click", () => {
            document.getElementById("modal-description").innerText = transaction.description;

            if (transactionContainers[index].classList.contains("down")) {
                document.getElementById("modal-account-number").innerText = transaction.toAccountNum;
            } else {
                document.getElementById("modal-account-number").innerText = transaction.fromAccountNum;
            }

            document.getElementById("modal-amount").innerText = transaction.amount;
            document.getElementById("modal-date").innerText = transaction.date;
        })
    });
};

const addTransactionType = (transaction, accountNum, transactionContainer) => {
    if (transaction.fromAccountNum === accountNum) {
        transactionContainer.classList.add("down");
    } else {
        transactionContainer.classList.add("up");
    }
};

const createTransactionInfo = (transactionInfo, text) => {
    transactionInfo.innerText = text;
};

const createBalance = (balance) => {
    document.getElementById("account-currency").innerText = `₪${balance}`;
};

