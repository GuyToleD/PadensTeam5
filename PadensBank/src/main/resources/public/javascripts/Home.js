import { createNavbar } from "./navbar.js";
import {
  lastTransactionsOfAccount,
  serverURL,
  getData,
  postData,
  patchData,
} from "./api.js";

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("navbar").appendChild(createNavbar());

  console.log(formsInputs);

  formsInputs.forEach(({ element, rules }) => {
    element.addEventListener("input", () => {
      updateClassState(element, isValueValid(rules, element.value));
    });
  });

  document.getElementById("submit").addEventListener("click", addTransaction);
  addOptions();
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

// Adding options to select bar in form
const addOptions = async () => {
  const select = document.getElementById("category");

  const optionsList = await getData(`${serverURL}/categories`);

  optionsList.forEach((option) => {
    var opt = document.createElement("option");
    opt.value = option.id;
    opt.innerHTML = option.categoryName;
    select.appendChild(opt);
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

const addTransaction = async (event) => {
  event.preventDefault();

  const user = JSON.parse(window.localStorage.getItem("user"));

  const areFieldsValid = areAllFieldsValid();

  console.log(user.accountNum);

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

    console.log(data.toAccountNum);
    try {
      console.log("aaa");
      await postData(`${serverURL}/transactions`, data);
      await patchData(`${serverURL}/accounts/${user.accountNum}/update`, user.balance - data.amount);
      await patchData(`${serverURL}/accounts/${data.toAccountNum}/add`, data.amount);
      console.log("bbb");

      await updateTransactions(user.accountNum);
      await createBalance(await getDa                                                   ta(`${serverURL}/accounts/${data.fromAccountNum}/balance`))

    //   window.location.reload();
    } catch (error) {
      console.log(error);
    }


    //   Promise.resolve({});
    //   if (error.status)
    // }
    // const updateCurAccount = await patchData(`/accounts/${user.accountNum}/update`, user.balance - data.amount);
    // const addToOtherUser = await patchData(`/accounts/${data.toAccountNum}/add`, data.amount);

    // await post.then(updateTransactions(user.accountNum)).then(window.location.reload()).catch(error => console.log(error));

    // await post.then(updateCurAccount).then(addToOtherUser).catch(error => console.log(error));
    // Promise.all([post, updateCurAccount, addToOtherUser])
    // .then((updateTransactions(user.accountNum))).catch(error => console.log(error));

    // window.location.reload();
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
