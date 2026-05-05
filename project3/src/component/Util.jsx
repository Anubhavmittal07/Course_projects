// Util.js
export const sum = (transactions, type) => {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((acc, curr) => acc + parseFloat(curr.amount || 0), 0);
};