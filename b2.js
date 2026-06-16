// Write a function typeAnalyser(value) that accepts any value and returns a detailed report.

// Write the function typeAnalyser(value) that returns:
// {
// input: the original value,
// typeofResult: what typeof returns,
// isArray: true/false,
// isNull: true/false,
// toNumber: Number(value),
// toBoolean: Boolean(value),
// toString: String(value)
// }

// Test it with ALL of these values:
// typeAnalyser(42)
// typeAnalyser('hello')
// typeAnalyser(null)
// typeAnalyser([])
// typeAnalyser(undefined)
// typeAnalyser(true)
// typeAnalyser(0)
// typeAnalyser('')


// Solution:

function typeAnalyser(value){
    return {
        input : value,                            //show input that user's enter

        typeofResult : typeof value,             //chk type of the value 

        isArray : Array.isArray(value),         //chk if the given value is array or not 

        isNull : value === null,               // chk if the value is null or not 

        toNumber : Number(value),             // covert into number

        toBoolean : Boolean(value),          // convert to boolean 

        toString : String(value),
    }
}
// Testing

console.log(typeAnalyser(42));
console.log(typeAnalyser('hello'));
console.log(typeAnalyser(null));
console.log(typeAnalyser([]));
console.log(typeAnalyser(undefined));
console.log(typeAnalyser(true));
console.log(typeAnalyser(0));
console.log(typeAnalyser(''));

