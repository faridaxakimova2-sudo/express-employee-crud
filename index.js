//5- variant
const express = require("express");
const app = express();

app.use(express.json());

let employees = [];
let nextId = 1;
//POST -yangi  xodim qo'shish
app.post("/employees", (req, res) => {
    const { name, position, salary } = req.body;
  
    const newEmployee = {
      id: nextId++,
      name,
      position,
      salary
    };
  
    employees.push(newEmployee);
    res.status(201).json(newEmployee);
  });
  let xodim =[
  {
    "name": "Ali",
    "position": "Developer",
    "salary": 5000
  }
  ]
  //Get -barcha xodimlarni olish
  app.get("/employees", (req, res) => {
    res.json(employees);
  });
   [
    {
      "id": 1,
      "name": "Ali",
      "position": "Developer",
      "salary": 5000
    }
  ]
  //Get -bitta xodimni olish
  
  app.get("/employees/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const employee = employees.find(e => e.id === id);
  
    if (!employee) {
      return res.status(404).json({ message: "Xodim topilmadi" });
    }
  
    res.json(employee);
  });
  //PUT - xodimni yangilash
  app.put("/employees/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const employee = employees.find(e => e.id === id);
  
    if (!employee) {
      return res.status(404).json({ message: "Xodim topilmadi" });
    }
  
    const { name, position, salary } = req.body;
  
    employee.name = name ?? employee.name;
    employee.position = position ?? employee.position;
    employee.salary = salary ?? employee.salary;
  
    res.json(employee);
  });
  //DELETE - xodimni o'chirisah
  app.delete("/employees/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = employees.findIndex(e => e.id === id);
  
    if (index === -1) {
      return res.status(404).json({ message: "Xodim topilmadi" });
    }
  
    employees.splice(index, 1);
    res.json({ message: "Xodim muvaffaqiyatli o‘chirildi" });
  });


  app.listen(3000, () => {
    console.log("Server 3000-portda ishga tushdi");
  });
  