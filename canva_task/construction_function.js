class programming{
    constructor(l1,l2){
        this.l1=l1
        this.l2=l2
    }

    displayInfo(){
        return `${this.l1} ${this.l2}`
    }
}

const program= prompt("Enter your first language")
const program1= prompt("Enter your second language")

const prog = new programming(program,program1)

console.log(prog.displayInfo())
console.log("The first one is",prog.l1)
console.log("The second one is",prog.l2)
