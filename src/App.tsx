import React, { useState } from "react";

type Sale = {
  id: number;
  date: string;
  shoeCount: number;
  value: number;
  total: number;
};

type Expense = {
  id: number;
  date: string;
  description: string;
  amount: number;
};

const Dashboard: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // Add dummy entry
  const addSale = () => {
    const newSale: Sale = {
      id: sales.length + 1,
      date: new Date().toISOString().split("T")[0],
      shoeCount: 5,
      value: 50,
      total: 5 * 50,
    };
    setSales([...sales, newSale]);
  };

  const addExpense = () => {
    const newExpense: Expense = {
      id: expenses.length + 1,
      date: new Date().toISOString().split("T")[0],
      description: "Sample Expense",
      amount: 100,
    };
    setExpenses([...expenses, newExpense]);
  };
  // Delete functions with confirmation
const deleteSale = (id: number) => {
  if (window.confirm("Are you sure you want to delete this sale?")) {
    setSales(sales.filter((s) => s.id !== id));
  }
};

const deleteExpense = (id: number) => {
  if (window.confirm("Are you sure you want to delete this expense?")) {
    setExpenses(expenses.filter((e) => e.id !== id));
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-10">
      <h1 className="text-3xl font-bold">Business Dashboard</h1>

      {/* Sales Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Sales</h2>
          <button
            onClick={addSale}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            Add Sale
          </button>
        </div>
        <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Shoe Count</th>
              <th className="p-2 border">Value</th>
              <th className="p-2 border">Total</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => (
              <tr key={s.id} className="text-center odd:bg-gray-50 even:bg-white hover:bg-blue-50 transition">
                <td className="p-2 border">{s.date}</td>
                <td className="p-2 border">{s.shoeCount}</td>
                <td className="p-2 border">${s.value.toFixed(2)}</td>
                <td className="p-2 border font-semibold">
                  ${s.total.toFixed(2)}
                </td>
                <td className="p-2 border">
                  <button
                    onClick={() => deleteSale(s.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Expenses Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Expenses</h2>
          <button
            onClick={addExpense}
            className="px-4 py-2 rounded-xl text-white font-medium shadow-md transition 
           hover:scale-105 hover:shadow-lg active:scale-95
           bg-blue-500 hover:bg-blue-600"
          >
            Add Expense
          </button>
        </div>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e) => (
              <tr key={e.id} className="text-center odd:bg-gray-50 even:bg-white hover:bg-red-50 transition">
                <td className="p-2 border">{e.date}</td>
                <td className="p-2 border">{e.description}</td>
                <td className="p-2 border font-semibold">
                  ${e.amount.toFixed(2)}
                </td>
                <td className="p-2 border">
                  <button
                    onClick={() => deleteExpense(e.id)}
                    className="px-3 py-1 rounded-xl text-white bg-red-500 shadow-md 
           hover:bg-red-600 hover:scale-105 active:scale-95 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
