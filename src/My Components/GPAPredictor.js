import React, { useState } from "react";
import {
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

export default function GPAPredictor({ selectedUniversity }) {
  const [semesters, setSemesters] = useState([{ gpa: "", credits: "", fails: "" }]);
  const [prediction, setPrediction] = useState(null);

  const addSemester = () =>
    setSemesters([...semesters, { gpa: "", credits: "", fails: "" }]);

  const handleChange = (index, field, value) => {
    const updated = [...semesters];
    updated[index][field] = value;
    setSemesters(updated);
  };

  const getPredictedGrade = (gpa) => {
    if (!selectedUniversity?.gradingScale) return "";
    const scale = selectedUniversity.gradingScale;
    // Find the grade where gpa >= points (descending order)
    const grades = Object.entries(scale)
      .filter(([key, val]) => typeof val.points === "number")
      .sort((a, b) => b[1].points - a[1].points);

    for (let [grade, info] of grades) {
      if (gpa >= info.points) return grade;
    }
    return "F";
  };

  const handlePredict = (e) => {
    e.preventDefault();

    const validData = semesters.filter(
      (s) => s.gpa && s.credits && !isNaN(parseFloat(s.gpa))
    );
    if (validData.length < 2)
      return alert("Please enter at least 2 semesters of data.");

    let totalCredits = 0,
      weightedSum = 0,
      totalFails = 0;
    validData.forEach((s) => {
      const gpa = parseFloat(s.gpa);
      const credits = parseFloat(s.credits);
      const fails = parseInt(s.fails || 0);
      totalCredits += credits;
      weightedSum += gpa * credits;
      totalFails += fails;
    });

    const avgGPA = weightedSum / totalCredits;
    const failPenalty = Math.min(0.2 * totalFails, 0.6);
    const lastGPA = parseFloat(validData[validData.length - 1].gpa);
    const prevGPA = parseFloat(validData[validData.length - 2].gpa);
    const trend = lastGPA - prevGPA;

    let predictedNextGPA = 0.65 * lastGPA + 0.25 * avgGPA + 0.15 * trend - failPenalty;
    predictedNextGPA = Math.min(4.0, Math.max(0, predictedNextGPA));

    const data = validData.map((s, i) => ({
      sem: `Sem ${i + 1}`,
      gpa: parseFloat(s.gpa),
    }));
    data.push({ sem: "Predicted", gpa: predictedNextGPA });

    const predictedGrade = getPredictedGrade(predictedNextGPA);

    setPrediction({ nextGPA: predictedNextGPA.toFixed(2), data, grade: predictedGrade });
  };

  return (
    <div
      className="card shadow-sm p-4 mx-auto"
      style={{ maxWidth: "700px", width: "100%" }}
    >
      <div className="logo-container">
  <img src="/Predictor.png" alt="Logo" className="calc-logo" />
</div>

      <p className="text-center text-secondary">
        University: <strong>{selectedUniversity?.name || "Not selected"}</strong>
      </p>

      <form onSubmit={handlePredict}>
        {semesters.map((sem, i) => (
          <div className="row mb-3" key={i}>
            <div className="col-md-4">
              <input
                type="number"
                className="form-control"
                placeholder={`Sem ${i + 1} GPA`}
                step="0.01"
                min="0"
                max="4"
                value={sem.gpa}
                onChange={(e) => handleChange(i, "gpa", e.target.value)}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="number"
                className="form-control"
                placeholder="Credits"
                value={sem.credits}
                onChange={(e) => handleChange(i, "credits", e.target.value)}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="number"
                className="form-control"
                placeholder="Failed/Reattempted"
                value={sem.fails}
                onChange={(e) => handleChange(i, "fails", e.target.value)}
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addSemester}
          className="btn btn-outline-secondary w-100 mb-3"
        >
          + Add Semester
        </button>
        <button type="submit" className="btn btn-primary w-100">
          Predict Next GPA
        </button>
      </form>

      {prediction && (
        <div className="mt-4">
          <div className="alert alert-success text-center">
            <h5>
              Predicted Next Semester GPA: <strong>{prediction.nextGPA}</strong> <br />
              Predicted Grade: <strong>{prediction.grade}</strong>
            </h5>
          </div>

          <div
            style={{
              width: "100%",
              height: 360,
              background: "linear-gradient(180deg, #f0f9ff 0%, #e0f2ff 100%)",
              borderRadius: "16px",
              boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
              padding: "1rem",
            }}
          >
            <ResponsiveContainer>
              <BarChart
                data={prediction.data}
                margin={{ top: 30, right: 20, left: 0, bottom: 10 }}
              >
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#007bff" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#007bff" stopOpacity={0.2} />
                  </linearGradient>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff3d00" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#ff3d00" stopOpacity={0.3} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#d0d0d0" />
                <XAxis
                  dataKey="sem"
                  tick={{ fill: "#333", fontSize: 13, fontWeight: 500 }}
                />
                <YAxis domain={[0, 4]} tick={{ fill: "#333", fontSize: 13 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    border: "none",
                  }}
                  labelStyle={{ color: "#007bff", fontWeight: "bold" }}
                />

                <Bar
                  dataKey="gpa"
                  fill="url(#barGrad)"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={60}
                >
                  <LabelList
                    dataKey="sem"
                    position="insideTop"
                    content={({ x, y, width, height, value }) => (
                      <text
                        x={x + width / 2}
                        y={y + height / 2}
                        fill="#fff"
                        fontSize={12}
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(-90, ${x + width / 2}, ${y + height / 2})`}
                      >
                        {value}
                      </text>
                    )}
                  />
                </Bar>

                <Line
                  type="monotone"
                  dataKey="gpa"
                  stroke="url(#lineGrad)"
                  strokeWidth={3}
                  dot={({ cx, cy, index }) => {
                    const isLast = index === prediction.data.length - 1;
                    if (isLast) {
                      return (
                        <g transform={`translate(${cx},${cy})`}>
                          <polygon points="0,-6 12,0 0,6" fill="#ff3d00" />
                        </g>
                      );
                    }
                    return (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={5}
                        fill="#ff3d00"
                        stroke="#fff"
                        strokeWidth={2}
                      />
                    );
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
