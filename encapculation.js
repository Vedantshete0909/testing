class Employee{
    constructor(name,Id,salary){
        this.name=name;
        this.Id=Id;
        this.salary=salary;

    }
    displayDetails(){
        console.log(this.name,this.Id,this.salary);
    }
    calculateSalary(){
        return this.salary;
    }
}

class Manager extends Employee{
    constructor(name,id,sallary,DepartmentName){

         super(name,id,sallary);
           this.departmentName=DepartmentName;


    }
}

class developer extends Employee{
        constructor(name,id,sallary,langauge){
            super(name,id,sallary);
            this.langauge=langauge;
        }
    }



    let emp1=new Employee("vedant",1,10000,"java");
    let emM=new Manager("Shete",2,500000,"CEO");

    console.log(emp1);
    console.log(emM);


    emM.calculateSalary() 
