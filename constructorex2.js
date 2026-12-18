const employee1 = {
    name: "Rahul",
    basicSalary: 30000,
    bonus: 5000
};

const employee2 = {
    name: "Priya",
    basicSalary: 40000,
    bonus: 8000
};

function calculateSalary() {
    console.log(this.basicSalary + this.bonus);
}

// Use call()
calculateSalary.call(employee1);

// Use apply()
calculateSalary.apply(employee2);

// Use bind() and execute the returned function
const calculateEmployee1Salary = calculateSalary.bind(employee1);
calculateEmployee1Salary();