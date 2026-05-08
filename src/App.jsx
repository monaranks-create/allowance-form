import React, { useState } from 'react';

export default function AllowanceForm() {
  const allowanceData = [
    { category: 'Clothing Allowance', item: 'Managerial Staff', previous: 336500, existing: 356690 },
    { category: 'Clothing Allowance', item: 'Relationship Managers (MS)', previous: 336500, existing: 356690 },
    { category: 'Clothing Allowance', item: 'Service Quality Managers (MS1)', previous: 336500, existing: 356690 },
    { category: 'Clothing Allowance', item: 'Customer Care (MS1)', previous: 336500, existing: 356690 },
    { category: 'Clothing Allowance', item: 'Male Clerical', previous: 230550, existing: 217500 },
    { category: 'Clothing Allowance', item: 'Male Clerical Additional - Internal Auditors', previous: 68000, existing: 72080 },
    { category: 'Clothing Allowance', item: 'Shoes and Stocking Allowance', previous: 135000, existing: 143100 },
    { category: 'Clothing Allowance', item: 'Special Clothing Allowance', previous: 154000, existing: 163240 },
    { category: 'Clothing Allowance', item: 'Sweater Allowance', previous: 12750, existing: 15000 },
    { category: 'Clothing Allowance', item: 'Laundry Allowance', previous: 82500, existing: 88000 },

    { category: 'Duty Allowance', item: 'IT Managers', previous: 605000, existing: 641300 },
    { category: 'Duty Allowance', item: 'Project Managers', previous: 605000, existing: 641300 },
    { category: 'Duty Allowance', item: 'Reliability Engineer', previous: 605000, existing: 641300 },
    { category: 'Duty Allowance', item: 'Mechanical & Electrical Engineers', previous: 383000, existing: 405980 },
    { category: 'Duty Allowance', item: 'Call Centre Manager', previous: 175000, existing: 185500 },

    { category: 'Daily Allowance', item: 'Managers', previous: 3200, existing: 3400 },
    { category: 'Daily Allowance', item: 'Audit Officers', previous: 3200, existing: 3400 },
    { category: 'Daily Allowance', item: 'Other Staff', previous: 3200, existing: 3400 },

    { category: 'Call Out Allowance', item: 'Librarians', previous: 2750, existing: 3000 },
    { category: 'Call Out Allowance', item: 'Controllers', previous: 2750, existing: 3000 },
    { category: 'Call Out Allowance', item: 'Analysts', previous: 2750, existing: 3000 },

    { category: 'Nursery Allowance', item: 'Weekly', previous: 5000, existing: 6000 },
    { category: 'Nursery Allowance', item: 'Weekends', previous: 1200, existing: 2500 },

    { category: 'Meal Allowance', item: 'Special Lunch Allowance', previous: 2200, existing: 2500 },
    { category: 'Meal Allowance', item: 'Breakfast Allowance', previous: 1600, existing: 1800 },
    { category: 'Meal Allowance', item: 'Supper Allowance', previous: 2200, existing: 2500 },

    { category: 'Displacement Allowance', item: 'With Mess facilities', previous: 360000, existing: 417500 },
    { category: 'Displacement Allowance', item: 'Without Mess facilities', previous: 1200000, existing: 1750000 },

    { category: 'Passage Grant - Per Annum', item: 'Managers', previous: 820000, existing: 869200 },
    { category: 'Passage Grant - Per Annum', item: 'OM1-OM4', previous: 820000, existing: 869200 },

    { category: 'Gas Card', item: 'Sales Officers', previous: 31000, existing: 40000 },
    { category: 'Gas Card', item: 'Branch Collectors', previous: 31000, existing: 40000 },

    { category: 'Telecommuting', item: 'Office Setup - (One Time Payment)', previous: 52000, existing: 60000 },
    { category: 'Telecommuting', item: 'Electricity & Water (per day)', previous: 750, existing: 825 },

    { category: 'Scholarship', item: 'High School', previous: 64200, existing: 90000 },
    { category: 'Scholarship', item: 'Sixth Form', previous: 81500, existing: 114000 },
    { category: 'Scholarship', item: 'Tertiary', previous: 263000, existing: 390000 },
  ];

  const currencyFormat = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'JMD',
      minimumFractionDigits: 2,
    }).format(value || 0);
  };

  const calculateAverage = (previous, existing) => {
    return ((Number(previous) + Number(existing)) / 2).toFixed(2);
  };

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const groupedData = allowanceData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      <header className="bg-gray-900 text-white py-6 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div>
        
            <p className="text-gray-300 mt-1 text-sm">
              Staff Compensation & Benefits Review Submission Form
            </p>
          </div>

          <button className="mt-4 md:mt-0 bg-white text-gray-900 px-6 py-2 rounded-xl font-semibold hover:bg-gray-100 transition">
            Employee Access
          </button>
        </div>
      </header>

      <div className="p-8">
      <form onSubmit={handleSubmit} className="max-w-7xl mx-auto bg-white shadow-2xl rounded-3xl p-8 border border-gray-200">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 text-gray-900">
            Allowances Clerical Recommendation Form
          </h1>
          <p className="text-gray-500 text-lg">
            Complete the form below to submit recommendations and feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Department</label>
            <input
              type="text"
              placeholder="Enter department"
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>
        </div>
        <p className="text-center text-gray-500 mb-8">
          Fill in recommendations and comments. Recommendation values are automatically averaged.
        </p>

        {Object.entries(groupedData).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h2 className="text-2xl font-semibold bg-gray-200 rounded-xl p-3 mb-4">
              {category}
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-gray-800 text-white">
                    <th className="border p-3 text-left">Allowance</th>
                    <th className="border p-3">Previous Period</th>
                    <th className="border p-3">Existing</th>
                    <th className="border p-3">Recommendation (Average)</th>
                    <th className="border p-3">Comments</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border p-3 font-medium">{row.item}</td>
                      <td className="border p-3 text-center">
                        {currencyFormat(row.previous)}
                      </td>
                      <td className="border p-3 text-center">
                        {currencyFormat(row.existing)}
                      </td>
                      <td className="border p-3 text-center font-semibold text-green-700">
                        {currencyFormat(calculateAverage(row.previous, row.existing))}
                      </td>
                      <td className="border p-3">
                        <input
                          type="text"
                          placeholder="Enter comments"
                          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Salary Recommendation</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border rounded-2xl p-6 shadow-sm">
              <label className="block text-lg font-medium mb-2">Year One</label>
              <div className="flex gap-4">
                <input
                  type="number"
                  placeholder="Previous"
                  defaultValue="9"
                  className="w-full border rounded-lg px-3 py-2"
                />
                <input
                  type="number"
                  placeholder="Existing"
                  defaultValue="6"
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
            </div>

            <div className="border rounded-2xl p-6 shadow-sm">
              <label className="block text-lg font-medium mb-2">Year Two</label>
              <div className="flex gap-4">
                <input
                  type="number"
                  placeholder="Previous"
                  defaultValue="10"
                  className="w-full border rounded-lg px-3 py-2"
                />
                <input
                  type="number"
                  placeholder="Existing"
                  defaultValue="6"
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">
            Suggestions for a New Claim or General Comments
          </h2>
          <textarea
            rows="6"
            placeholder="Enter your suggestions or comments here..."
            className="w-full border rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-gray-400"
          ></textarea>
        </div>

        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          {submitted && (
            <div className="bg-green-100 border border-green-300 text-green-800 px-6 py-3 rounded-xl">
              Form submitted successfully.
            </div>
          )}

          <button
            type="submit"
            className="bg-gray-900 text-white px-10 py-4 rounded-2xl shadow-lg hover:opacity-90 transition font-semibold text-lg"
          >
            Submit Recommendation
          </button>
        </div>
      </form>

        <footer className="text-center text-gray-500 mt-10 text-sm">
          © 2026 Staff Compensation & Benefits Committee. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
