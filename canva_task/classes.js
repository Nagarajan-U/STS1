class languages{
    constructor(l1,l2){
        this.l1=l1
        this.l2=l2
    }

    displayInfo(){
        return 'These are the programming languages ${this.l1} ${this.l2}'
    }
}

const programming = new Object("Java","Python")
console.log(programming())