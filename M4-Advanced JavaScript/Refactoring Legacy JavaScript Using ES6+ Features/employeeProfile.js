// Refactoring an Employee Profile Generator Using ES6+ Features

const employee = {
    firstName: "John",
    lastName: "Doe",
    experience: 5
};

function generateProfile({
    firstName,
    lastName,
    department = "General",
    experience
}) {
    return `Employee: ${firstName} ${lastName}
Department: ${department}
Experience: ${experience} years`;
}

console.log(generateProfile(employee));