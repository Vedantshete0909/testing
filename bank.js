
// class Student{
//     constructor(sName,sRoll,sMarks){
//         this.sName=sName;
//         this.sRoll=sRoll;
//         this.sMarks=sMarks;

//     }

//     displayDetails(){
//         console.log(this.sName);
        
//     }
     

//     getResult(){
//         if(this.sMarks>=40){
//             console.log("pass")
//         }
//         else
//             console.log("fail");
//     }

    
// }

// const student1=new Student("riya",21,[40,20,90,2]);
// const student2=new Student("tiya",22,[60,22,80,5]);
// const student3=new Student("miya",23,[50,30,70,7]);



// student1.displayDetails();


// student1.getResult();

// // //////////////////////////////////////////////////////////////////////////////////////////////////////



// class bankAccount{
//     #balance;


//     constructor(name,initialAmount){
//         this.name=name;
//         this.#balance=initialAmount;

//     }
//     get balance(){
//         return this.#balance;

//     }

//      set balance(amount) {
//         if (amount >= 0) {
//             this.#balance = amount;
//         } else {
//             console.log("cannot be negative");
//         }
//     }


//     deposit(amount){
//         if(amount>0){
//             this.#balance+=amount;
            
//         }
//         else{
//             console.log("invalis");

//         }
//     }
//     withdraw(amount){
//         if(amount<=0 || amount>this.#balance){
//             console.log("invalid amount");
//             return;
//         }
        
        
//     }

// }







//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



class Employee {

    constructor(name, salary) {
        this.name=name;
        this.salary=salary;

    }
    displayDetails() {
        console.log(this.eName,this.eSalary)
    }
    static calculateAverageSalary(emparr){
        let totalsalary=0;
        for(let x of emparr){
            totalsalary+=x.eSalary;
        }
        if(emparr.length<1)return -1;
        return totalsalary/(emparr.length);

    }
    


    // Create displayDetails() method


    // Create static calculateAverageSalary() method

}


// Create employee instances


// Store them inside an array


// Display employee details


// Calculate and display average salary