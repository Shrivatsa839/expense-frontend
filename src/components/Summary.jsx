// src/components/Summary.jsx
export default function Summary({ expenses }) {
  const total = expenses.reduce((acc, exp) => acc + Number(exp.amount), 0);

  const categorySummary = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount);
    return acc;
  }, {});

  return (
    <div>
      <h2>Summary</h2>
      <p>Total Spent: ₹{total}</p>
      <ul>
        {Object.entries(categorySummary).map(([cat, amt]) => (
          <li key={cat}>
            {cat}: ₹{amt}
          </li>
        ))}
      </ul>
    </div>
  );
}
