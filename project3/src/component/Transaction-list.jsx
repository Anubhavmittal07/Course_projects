
import React from 'react';
import TransactionItem from './Transaction-item';

const TransactionList = ({ transactions, deleteTransaction }) => {
  return (
    <ul>
      {transactions.map((transaction) => (
        <TransactionItem 
          key={transaction.id} 
          transaction={transaction} 
          deleteTransaction={deleteTransaction} 
        />
      ))}
    </ul>
  );
};

export default TransactionList;