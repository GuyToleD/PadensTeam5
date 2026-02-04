const serverURL = "http://localhost:9090";

const getData = async (url) => {
  const res = await fetch(url);
  console.log(res);

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }

  return res.json();
};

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

  return await res.json();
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

  return await res.json();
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
  const res = await fetch(`${serverURL}/inquiriy`, {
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
    console.log(data);

    return {
      USD: data.rates.GBP,
      EUR: data.rates.GBP,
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

export { serverURL, login, addRating, addInquiry, getExchangeRates, lastTransactionsOfAccount, getData, postData, patchData };