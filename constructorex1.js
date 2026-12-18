const employee1 = {
    name: "Aman",
    department: "Frontend",
    monthlySalary: 35000,
    experience: 2
};

const employee2 = {
    name: "Riya",
    department: "Backend",
    monthlySalary: 50000,
    experience: 5
};

const employee3 = {
    name: "Karan",
    department: "Testing",
    monthlySalary: 30000,
    experience: 1
};

function displayEmployee() {
    console.log(this.name, this.department, this.monthlySalary, this.experience);
}

function checkExperience() {
    console.log(this.name, this.experience >= 3 ? "Experienced" : "Not experienced");
}

// Execute both functions for all employees using call()
displayEmployee.call(employee1);
checkExperience.call(employee1);
displayEmployee.call(employee2);
checkExperience.call(employee2);
displayEmployee.call(employee3);
checkExperience.call(employee3);