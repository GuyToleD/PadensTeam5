import { createNavbar } from "./navbar.js";
import {
  lastTransactionsOfAccount,
  serverURL,
  getData,
  postData,
  patchData,
  login,
} from "./api.js";
import { fireErrorSwal } from "./swal.js";

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("navbar").appendChild(createNavbar());
  
  formsInputs.forEach(({ element, rules }) => {
    element.addEventListener("input", () => {
      updateClassState(element, isValueValid(rules, element.value));
    });
  });

  document.getElementById("submit").addEventListener("click", addTransaction);
  await addOptions();
  const user = JSON.parse(window.localStorage.getItem("user"));

  createBalance(user.balance);

  await updateTransactions(user.accountNum);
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


const addTransaction = async (event) => {
  event.preventDefault();

  const user = JSON.parse(window.localStorage.getItem("user"));

  const areFieldsValid = areAllFieldsValid();

  if (areFieldsValid) {
    const data = {
      id: 1,
      amount: document.getElementById("sum").value,
      date: new Date(),
      description: document.getElementById("description").value,
      categoryId: document.getElementById("category").value,
      fromAccountNum: user.accountNum,
      toAccountNum: document.getElementById("acount-num").value,
    };

    try {
      await postData(`${serverURL}/transactions`, data);
      await patchData(
        `${serverURL}/accounts/${user.accountNum}/update`,
        user.balance - data.amount,
      );
      await patchData(
        `${serverURL}/accounts/${data.toAccountNum}/add`,
        data.amount,
      );
      
      console.log(localStorage.user);

      const userData = await login(user.accountNum, user.password);

        window.localStorage.setItem("user", JSON.stringify(userData));

      console.log(localStorage.user);
      createBalance((
        await getData(`${serverURL}/accounts/${data.fromAccountNum}/balance`))
      );
      await updateTransactions(user.accountNum);
      

    document.getElementById("submit").setAttribute("data-bs-dismiss","modal");
      refresh();

    } catch (error) {
      fireErrorSwal("מספר חשבון לא קיים במערכת");
    }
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


// Adding options to select bar in form
const addOptions = async () => {
  const select = document.getElementById("category");
  const categories = await getData(`${serverURL}/categories`)
  categories.forEach((option) => {

    const opt = document.createElement("option");
    opt.value = option.id;
    opt.innerHTML = option.categoryName;
    select.appendChild(opt);
  });
};


const updateTransactions = async (accountNum) => {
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
    transactionContainers[index].setAttribute("data-bs-toggle", "modal");
    transactionContainers[index].setAttribute(
      "data-bs-target",
      "#transition-modal",
    );
    transactionContainers[index].addEventListener("click", () => {
      document.getElementById("modal-description").innerText =
        transaction.description;

      if (transactionContainers[index].classList.contains("down")) {
        document.getElementById("modal-account-number").innerText =
          transaction.toAccountNum;
      } else {
        document.getElementById("modal-account-number").innerText =
          transaction.fromAccountNum;
      }

      document.getElementById("modal-amount").innerText = transaction.amount;
      document.getElementById("modal-date").innerText = transaction.date;
    });
  });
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

const refresh = () => {
  formsInputs.forEach((form) => {
    form.element.value = "";
    form.element.classList.remove("is-valid");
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
  document.getElementById("account-currency").innerText = `₪${balance.toFixed(2)}`;
};
