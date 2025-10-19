import React from "react";

function GradingTable({ university, data }) {
  if (!university || !data) return null;

  return (
    <div className="grading-table mt-4">
      <h4>{university} – Grading System</h4>
      <table className="table table-bordered text-center mt-2">
        <thead className="table-light">
          <tr>
            <th>Grade</th>
            <th>Grade Points</th>
            <th>Percentage / Note</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(data).map(([grade, info], i) => (
            <tr key={i}>
              <td><strong>{grade}</strong></td>
              <td>{info.points !== undefined ? info.points : "-"}</td> {/* always show something */}
              <td>{info.range ? info.range : info.note ? info.note : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GradingTable;
