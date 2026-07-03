let data=[]
let number = parseInt(prompt("Enter the number"))

for (let i = 0; i < number ; i++) {
    let item = prompt(`Enter item ${i + 1}:`);
    data.push(item); // Adds the input to the end of the array
}
console.log(data)

for(n of data){
    if(n%3==0 && n%5==0){
        console.log("FizzBuzz")
    }else if(n%3==0){
        console.log("Fizz")
    }else if(n%5==0){
        console.log("Buzz")
    }else{
        console.log(n)
    }
}