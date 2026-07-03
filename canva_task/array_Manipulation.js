//array with multiple elements
let king = ['naga','king','Alex']
console.log(king)

let n = [7,1,2003]

//concatation of two strings
console.log(king+n)

//join
//console.log(king.join('-'))

//toString
//console.log(king.toString())

//push & pop
king.push('71')
console.log(king)

king.pop()
console.log(king)

//shift() This method removes the first item of an array and returns it.
king.shift()
console.log(king)


//unshift() This method adds an item(s) to the beginning of an array and changes the original array.
king.unshift('king')
console.log(king)

//splice() This method changes an array, by adding, removing and inserting elements.
king.splice(0,1)
console.log(king)

//splice add values
king.splice(0,0,'naga','71','03','2003')
console.log(king)


//reverse the array
king.reverse()
console.log(king)

king.indexOf('naga')

//for each
king.forEach((index, value) => console.log(index, value))

