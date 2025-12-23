import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/expanses")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = (uid) => {
    axios
      .delete(`http://localhost:5000/expanses/${uid}`)
      .then(() =>
        axios
          .get("http://localhost:5000/expanses")
          .then((res) => setData(res.data))
      );
  };

  const totalExpense = () =>
    data.reduce((acc, item) => acc + Number(item.amount), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 p-6">
       <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
            Expense Manager
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track where your money goes
          </p>
        </div>

        <Link
          to="/create"
          className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-slate-800 transition"
        >
          + Add Expense
        </Link>
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-xl overflow-hidden">
        
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-100 border-b">
                {["Title", "Amount", "Category", "Date", "Actions"].map(
                  (head) => (
                    <th
                      key={head}
                      className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      {head}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {data.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-16 text-center text-slate-500"
                  >
                    No expenses added yet
                  </td>
                </tr>
              )}

              {data.map((d) => (
                <tr
                  key={d.id}
                  className="hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {d.title}
                  </td>

                  <td className="px-6 py-4 font-semibold text-rose-600">
                    ₹{d.amount}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-700">
                      {d.category}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {d.date}
                  </td>

                  <td className="px-6 py-4 flex gap-4">
                    <Link
                      to={`/edit/${d.id}`}
                      className="text-sm font-semibold text-amber-600 hover:text-amber-700 transition"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(d.id)}
                      className="text-sm font-semibold text-rose-600 hover:text-rose-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {/* Total */}
              {data.length > 0 && (
                <tr className="bg-slate-100 font-semibold">
                  <td className="px-6 py-4 text-slate-700">
                    Total Expense
                  </td>
                  <td className="px-6 py-4 text-xl text-rose-700">
                    ₹{totalExpense()}
                  </td>
                  <td colSpan="3"></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Home;
