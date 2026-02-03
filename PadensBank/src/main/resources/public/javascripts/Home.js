import { createNavbar } from "./navbar.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").appendChild(createNavbar());

  formsInputs.forEach(({ element, rules }) => {
    element.addEventListener("input", () => {
      updateClassState(element, isValueValid(rules, element.value));
    });
  });

  document.getElementById("submit").addEventListener("click", addTransaction);

  const user = JSON.parse(window.localStorage.getItem("user"));
});

const formsInputs = [
  {
    id: "acount-num",
    element: document.getElementById("acount-num"),
    rules: [(acountNum) => !isNaN(acountNum), (acountNum) => acountNum >= 5],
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
  console.log(areFieldsValid + " are fields valid")

  if (areFieldsValid) {
    const data = {
        // user: JSON.parse(window.localStorage.getItem("user"));,
      ...Object.fromEntries(
        formsInputs.map(({ name, element }) => [name, element.value ?? ""]),
      ),
    };

    addToDb(data);

    // document.getElementById("submit").setAttribute(dis) data-bs-dismiss="modal"
// AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA COME BACK TO HERE
}
};
