import React, { useState } from 'react';
import Form from './component/Form'
import TransactionList from './component/Transaction-list'
import { sum } from './component/Util'
export default function App() {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalIncome = sum(transactions, 'income');
  const totalExpense = sum(transactions, 'expense');

  return (
    <div style={{ padding: '20px' }}>
      <h1>Transaction Tracker</h1>
     
      <div>
        <h3>Total Income: ${totalIncome}</h3>
        <h3>Total Expenses: ${totalExpense}</h3>
      </div>

      <Form addTransaction={addTransaction} />
      
      <h3>History</h3>
      <TransactionList 
        transactions={transactions} 
        deleteTransaction={deleteTransaction} 
      />
      </div>
  );
  
}


