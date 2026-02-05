const serverURL = "http://localhost:9090";

const getData = async (url) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }

  return res.json();
};

const getExpensesOfAccountByMonth = async (accountNum, startDate, endDate) => {
  return await getData(`${serverURL}/transactions/${accountNum}/expenses/${startDate}/${endDate}`);
};

const getIncomesOfAccountByMonth = async (accountNum, startDate, endDate) => {
  return await getData(`${serverURL}/transactions/${accountNum}/incomes/${startDate}/${endDate}`);
}

const postData = async (url, requestData) => {
  const res = await fetch(url, {
    method: "POST",
    body: JSON.stringify(requestData),
    headers: { "content-type": "application/json" },
  });

  console.log(res);

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }

  return res;
};

const patchData = async (url, data = {}) => {
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }

  return res;
};

const lastTransactionsOfAccount = async (accountNum) => {
  return await getData(`${serverURL}/transactions/${accountNum}`);
};

const login = async (accountNum, password) => {
  return await getData(`${serverURL}/accounts/login/${accountNum}/${password}`);
};

const addRating = async (rating) => {
  const res = await fetch(`${serverURL}/ratings`, {
    method: "POST",
    body: JSON.stringify(rating),
    headers: { "content-type": "application/json" },
  });

  return res.json();
};

const addInquiry = async (inquiry) => {
  const res = await fetch(`${serverURL}/inquiries`, {
    method: "POST",
    body: JSON.stringify(inquiry),
    headers: { "content-type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }

  return res.text();
};

const getExchangeRates = async () => {
  try {
    const res = await fetch("https://api.frankfurter.app/latest?from=ILS&to=USD,EUR,GBP");

    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    return {
      USD: data.rates.USD,
      EUR: data.rates.EUR,
      GBP: data.rates.GBP,
    };
  } catch (error) {
    console.error("Failed to fetch exchange rates:", error);

    return {
      USD: 0.27,
      EUR: 0.25,
      GBP: 0.21,
    };
  }
};

const getBranchesData = async () => {
  return await getData(`${serverURL}/branches`);
}

const getCategories = async () => {
  return await getData(`${serverURL}/categories`);
}

const getDisectionSum = async (accountNum) => {
  return await getData(`${serverURL}/transactions/${accountNum}/disection`)
}

export { serverURL, login, addRating, addInquiry, getExchangeRates, lastTransactionsOfAccount, getBranchesData, getExpensesOfAccountByMonth, getIncomesOfAccountByMonth, getCategories, getDisectionSum, getData, patchData, postData };
