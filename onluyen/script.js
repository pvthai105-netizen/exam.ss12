let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];

const femaleTop = (students) =>
  students.filter((s) => s.gender === "Nữ").sort((a, b) => b.score - a.score);

const passedNames = (students) =>
  students.filter((s) => s.score >= 5).map((s) => s.name);

const avgMale = (students) => {
  const males = students.filter((s) => s.gender === "Nam");
  const total = males.reduce((sum, s) => sum + s.score, 0);
  return (total / males.length).toFixed(1);
};
console.log(femaleTop(students));
console.log(passedNames(students));
console.log(avgMale(students));
