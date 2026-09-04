import React from 'react'; // needed for JSX

// Small reusable "number + label" tile used inside the LeetCode/CodeChef cards.
// accent lets a caller color a specific stat (e.g. green for "Easy", red for "Hard").
const Stat = ({ label, value, accent }) => (
  <div>
    <p className={`text-lg font-semibold ${accent || ''}`}>{value ?? '—'}</p> {/* the number itself, em-dash if missing */}
    <p className="text-xs text-muted-foreground">{label}</p> {/* what the number means */}
  </div>
);

export default Stat;
