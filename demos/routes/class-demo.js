class Student {
    constructor(name, dept) {
        this.name = name;
        this.dept = dept;
    }
    display() {
        console.log(`Student: ${this.name}, Dept: ${this.dept}`)
    }
}
const student1=new Student("Harsh","CIVIL");
student1.display();