const USD_TO_INR = 83;

export const formatIndianPrice = (priceInUsd) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(priceInUsd * USD_TO_INR);
