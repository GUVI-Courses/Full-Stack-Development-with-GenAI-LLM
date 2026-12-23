// Employee Attendance Summary

const employees = [
    { name: "John", present: true },
    { name: "Alice", present: false },
    { name: "David", present: true },
    { name: "Emma", present: true }
];

const presentCount = employees.filter(employee => employee.present).length;

const absentCount = employees.length - presentCount;

console.log(presentCount);
console.log(absentCount);