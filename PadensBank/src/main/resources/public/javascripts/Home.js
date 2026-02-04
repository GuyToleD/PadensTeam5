import { createNavbar } from "./navbar.js";
import { lastTransactionsOfAccount } from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").appendChild(createNavbar());

  console.log(formsInputs);

  formsInputs.forEach(({ element, rules }) => {
    element.addEventListener("input", () => {
      updateClassState(element, isValueValid(rules, element.value));
    });
  });

  document.getElementById("submit").addEventListener("click", addTransaction);

  const user = JSON.parse(window.localStorage.getItem("user"));

  createBalance(user.balance);
  updateTransactions(user.accountNum);
});

const formsInputs = [
  {
    id: "acount-num",
    element: document.getElementById("acount-num"),
    rules: [
      (acountNum) => !isNaN(acountNum),
      (acountNum) => acountNum.length >= 5,
    ],
  },
  {
    id: "sum",
    element: document.getElementById("sum"),
    rules: [(sum) => sum > 0],
  },
  {
    id: "category",
    element: document.getElementById("category"),
    rules: [(category) => category !== ""],
  },
  {
    id: "description",
    element: document.getElementById("description"),
    rules: [
      (descriptionLength) => descriptionLength.length > 0,
      (descriptionLength) => descriptionLength.length <= 50,
    ],
  },
];

const addToDb = (data) => {
  // add a fetch to post the data
  console.log(data);
  console.log((new Date()).toString)
};

const isValueValid = (rules, value) => rules.every((rule) => rule(value));

const updateClassState = (element, isValid) => {
  element.classList.toggle("is-valid", isValid);
  element.classList.toggle("is-invalid", !isValid);
};

const areAllFieldsValid = () =>
  formsInputs.reduce((isAllValid, { element, rules }) => {
    const isFieldValid = isValueValid(rules, element.value);

    updateClassState(element, isFieldValid);

    return isAllValid && isFieldValid;
  });

const addTransaction = (event) => {
  event.preventDefault();

  const areFieldsValid = areAllFieldsValid();

  if (areFieldsValid) {
    const data = {
      // user: JSON.parse(window.localStorage.getItem("user"));,
      ...Object.fromEntries(
        formsInputs.map(({ name, element }) => [name, element.value ?? ""]),
      ),
    };

    addToDb(data);

    window.location.reload();    
    // document.getElementById("submit").setAttribute = "modal";
  } else {
    formsInputs.forEach((element) => {
      if (
        !element.element.classList.contains("is-valid") &&
        !element.element.classList.contains("is-invalid")
      ) {
        element.element.classList.add("is-invalid");
      }
    });
  }
};

// or code

const updateTransactions = async (accountNum) => {
  const container = document.getElementById("transaction-container");

  const transactions = await lastTransactionsOfAccount(accountNum);

  const transactionContainers = document.getElementsByClassName("transition");
  const transactionAmounts = document.getElementsByClassName("amount");
  const transactionDescriptions =
    document.getElementsByClassName("description");

  [...transactions].forEach((transaction, index) => {
    addTransactionType(transaction, accountNum, transactionContainers[index]);
    createTransactionInfo(transactionAmounts[index], `₪${transaction.amount}`);
    createTransactionInfo(
      transactionDescriptions[index],
      transaction.description,
    );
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
