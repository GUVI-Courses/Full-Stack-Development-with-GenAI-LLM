const express = require("express");
const router = express.Router();

let employees = [
  {
    id: 1,
    name: "John",
    department: "HR",
    salary: 45000,
  },
  {
    id: 2,
    name: "Lisa",
    department: "HR",
    salary: 60000,
  },
  {
    id: 3,
    name: "Alice",
    department: "Finance",
    salary: 55000,
  },
];

// Error Route
router.get("/error", (req, res, next) => {
  const error = new Error("Unable to retrieve employee information");
  error.status = 500;

  next(error);
});

router.post("/" , (req , res) => {
  const newEmp = req.body;

  employees.push(newEmp)

  res.status(201).json({
    message : "Employee added successfully",
    employee : newEmp
  })
})

router.get("/", (req, res) => {
  res.json(employees)
});

router.get("/:id", (req, res) => {
  const employee = employees.find((emp) => emp.id === parseInt(req.params.id));

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  res.json(employee);
});

router.put("/:id" , (req , res) => {
  const id = parseInt(req.params.id);

  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  employee.name = req.body.name
  employee.department = req.body.department
  employee.salary = req.body.salary

  res.json({
    message : "Employee added successfully",
    employee
  })
  
})

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id)

  const index = employees.findIndex((emp) => emp.id === id)

  if(index === -1)
  {
    return res.status(404).json({
      message: "Employee not found"
    })
  }

  const deleteEmp = employees.splice(index, 1);

  res.json({
    message : "Employee deleted successfully",
    employee : deleteEmp[0]
  })
})

module.exports = router;
