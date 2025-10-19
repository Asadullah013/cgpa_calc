export default function calculateCGPA(semesters, gradingScale) {
  if (!Array.isArray(semesters) || semesters.length === 0 || !gradingScale) {
    return { cgpa: 0, letter: "N/A" };
  }

  let totalPoints = 0;
  let totalCredits = 0;

  semesters.forEach(({ gpa, credit }) => {
    const g = parseFloat(gpa);
    const c = parseFloat(credit);
    if (!isNaN(g) && !isNaN(c) && c > 0) {
      totalPoints += g * c;
      totalCredits += c;
    }
  });

  if (totalCredits === 0) return { cgpa: 0, letter: "N/A" };

  const cgpa = parseFloat((totalPoints / totalCredits).toFixed(2));

  // ✅ Convert gradingScale to comparable numeric ranges
  let letterGrade = "N/A";

  for (const [grade, info] of Object.entries(gradingScale)) {
    const points = parseFloat(info.points);
    const rangeStr = info.range || "";

    // Try to extract numeric min/max from "85 - 89.99" or "<50"
    let min = 0, max = 0;

    if (rangeStr.includes("-")) {
      const [minStr, maxStr] = rangeStr.split("-").map((v) => v.trim());
      min = parseFloat(minStr);
      max = parseFloat(maxStr);
    } else if (rangeStr.startsWith("<")) {
      max = parseFloat(rangeStr.replace("<", "").trim());
      min = 0;
    } else if (rangeStr.startsWith(">")) {
      min = parseFloat(rangeStr.replace(">", "").trim());
      max = 100;
    }

    // ✅ Convert to GPA scale if needed (universities usually have up to 4.0)
    // If the grading scale uses points like 3.0, 3.5, etc., compare directly
    // Otherwise, assume the range is in percentage (>=50 etc.)
    if (points <= 4.0) {
      // Compare CGPA to GPA points
      if (cgpa >= points - 0.25 && cgpa <= points + 0.25) {
        letterGrade = grade;
        break;
      }
    } else {
      // Compare CGPA% with percentage range (less common)
      if (cgpa * 25 >= min && cgpa * 25 <= max) {
        letterGrade = grade;
        break;
      }
    }
  }

  return { cgpa: cgpa.toFixed(2), letter: letterGrade };
}
