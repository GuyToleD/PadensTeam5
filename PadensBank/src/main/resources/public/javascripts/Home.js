import { createNavbar } from './navbar.js';
import { lastTransactionsOfAccount } from './api.js';

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").appendChild(createNavbar());
    const user = JSON.parse(window.localStorage.getItem('user'));

    createBalance(user.balance);
    createTransactions(user);
});

const createTransactions = async (user) => {
    const container = document.getElementById("transaction-container");

    console.log(user);    
    console.log(user.accountNum);
    console.log(await lastTransactionsOfAccount(user.accountNum));
    

    const transactions = await lastTransactionsOfAccount(user.accountNum);
    console.log(transactions);
    
    [...transactions].forEach(transaction => {
        container.appendChild(createTransaction(transaction, user.accountNum));
    });
};

const createTransaction = (transaction, accountNum) => {
    const transactionInfoContainer = document.createElement("div");
    transactionInfoContainer.classList.add("my-1");
    transactionInfoContainer.classList.add("py-3");
    transactionInfoContainer.classList.add("px-3");
    transactionInfoContainer.classList.add("transition");

    if (transaction.fromAccountNum === accountNum) {
        transactionInfoContainer.classList.add("down");
    } else {
        transactionInfoContainer.classList.add("up");
    }

    const transactionAmount = document.createElement("span");
    transactionAmount.classList.add("text-muted");
    transactionAmount.classList.add("h5");
    transactionAmount.innerText = `₪${transaction.amount}`;

    const transactionDescription = document.createElement("span");
    transactionDescription.classList.add("h5");
    transactionDescription.innerText = transaction.description;

    transactionInfoContainer.appendChild(transactionAmount);
    transactionInfoContainer.appendChild(transactionDescription);

    return transactionInfoContainer;
};

const createBalance = (balance) => {
    document.getElementById("account-currency").innerText = balance;
};

