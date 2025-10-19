// ✅ calculateGPA.js
export default function calculateGPA(subjects, gradingScale) {
  if (!subjects.length || !gradingScale) return { gpa: 0, letter: "N/A" };

  let totalPoints = 0;
  let totalCredits = 0;

  subjects.forEach(({ grade, credit }) => {
    const gradeInfo = gradingScale[grade];
    const gradeValue =
      gradeInfo && typeof gradeInfo === "object" ? gradeInfo.points : gradeInfo;

    if (!isNaN(gradeValue) && credit > 0) {
      totalPoints += gradeValue * credit;
      totalCredits += credit;
    }
  });

  if (totalCredits === 0) return { gpa: 0, letter: "N/A" };

  const gpa = totalPoints / totalCredits;

  // ✅ Find the closest letter grade for the GPA value
  let closestGrade = "N/A";
  let minDiff = Infinity;

  Object.entries(gradingScale).forEach(([letter, info]) => {
    const points = info.points ?? info;
    const diff = Math.abs(points - gpa);
    if (diff < minDiff) {
      minDiff = diff;
      closestGrade = letter;
    }
  });

  return { gpa: gpa.toFixed(2), letter: closestGrade };
}
