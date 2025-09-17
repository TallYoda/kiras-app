import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Types
type RecordType = {
  desc: string;
  amount: number;
};

type FormType = "Sale" | "Expense" | "Production" | null;

// Utility: Save/Load from localStorage
function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(storedValue));
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default function App() {
  const [sales, setSales] = useLocalStorage<RecordType[]>("sales", []);
  const [expenses, setExpenses] = useLocalStorage<RecordType[]>("expenses", []);
  const [production, setProduction] = useLocalStorage<RecordType[]>("production", []);

  const [formType, setFormType] = useState<FormType>(null);
  const [formData, setFormData] = useState<RecordType>({ desc: "", amount: 0 });

  const addRecord = () => {
    if (formType === "Sale") setSales([...sales, formData]);
    if (formType === "Expense") setExpenses([...expenses, formData]);
    if (formType === "Production") setProduction([...production, formData]);
    setFormData({ desc: "", amount: 0 });
    setFormType(null);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-48 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">Inventory</h2>
        <nav className="space-y-2">
          <Button variant="outline" className="w-full">Dashboard</Button>
          <Button variant="outline" className="w-full">Sales</Button>
          <Button variant="outline" className="w-full">Production</Button>
          <Button variant="outline" className="w-full">Expenses</Button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 space-y-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent>
              <p className="text-gray-500">Total Sales</p>
              <p className="text-xl font-bold">{sales.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <p className="text-gray-500">Expenses</p>
              <p className="text-xl font-bold">{expenses.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <p className="text-gray-500">Production</p>
              <p className="text-xl font-bold">{production.length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Add New Entry */}
        <Dialog open={!!formType} onOpenChange={() => setFormType(null)}>
          <div className="flex gap-2 mb-4">
            <DialogTrigger asChild>
              <Button onClick={() => setFormType("Sale")} className="bg-blue-600">+ Add Sale</Button>
            </DialogTrigger>
            <DialogTrigger asChild>
              <Button onClick={() => setFormType("Expense")} className="bg-red-600">+ Add Expense</Button>
            </DialogTrigger>
            <DialogTrigger asChild>
              <Button onClick={() => setFormType("Production")} className="bg-green-600">+ Add Production</Button>
            </DialogTrigger>
          </div>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add {formType}</DialogTitle>
            </DialogHeader>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                addRecord();
              }}
            >
              <input
                className="w-full p-2 border rounded"
                placeholder="Description"
                value={formData.desc}
                onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
              />
              <input
                className="w-full p-2 border rounded"
                placeholder="Amount"
                type="number"
                value={formData.amount === 0 ? "" : formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
              />
              <Button type="submit" className="w-full">Save</Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* Tables */}
        <section>
          <h2 className="text-xl font-bold mb-2">Sales</h2>
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Description</th>
                <th className="p-2 border">Amount</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s, i) => (
                <tr key={i}>
                  <td className="p-2 border">{s.desc}</td>
                  <td className="p-2 border">{s.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}