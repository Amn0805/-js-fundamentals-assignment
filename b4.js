//Identify the bugs caused by pass-by-reference and shallow copy — then fix each one correctly.

// Bug 1: Cart duplication bug
// const cart1 = { items: ['JS Book', 'React Book'], total: 150 };
// const cart2 = { ...cart1 };
// cart2.items.push('Node Book');
// console.log(cart1.items);        

// // 0utput - [ 'JS Book', 'React Book', 'Node Book' ]'? not correct here shallow copy used (A shallow copy creates a new object , but does not create copies, change in inner object affect both copies )

//Fix 1

// USe Deep copy - A copy creates new object abd recursively copies all nested objects . Chnage in one doesn't effect original 

// const cart1 = {
//     items : ['JS Book','React Book' ],
//     total: 150
// };
// const cart2 = {
//     ...cart1, 
//     items:[...cart1.items]       //deep copy of array
// };
// cart2.items.push('Node Book');

// console.log(cart1.items);


// Bug 2: Function mutating original 

//reason : because objects are passed as reference by value 

// function applyTax(order) {
//  order.total = order.total * 1.17;   // 17% tax
//  return order;
// }
// const myOrder = { id: 1, total: 100 };
// const taxedOrder = applyTax(myOrder);
// console.log(myOrder.total);      // What prints? Should it change?

//output : 117 - no , it should not change becz beacuse when objects are passed  as reference by value  changing in one effects original one .

// Fix 2

// fix uses a shallow copy with spread opertaor to create a new object instead of modifying the original one. Since the object contains only primitive properties, a shallow copy is sufficient and deep copy is not required.

// function applyTax(order){
//     return{
//         ...order,
//         total: order.total*1.17
//     };
// }
// const myOrder ={
//     id : 1 ,
//     total: 100
// };
// console.log(myOrder.total);


 // Bug 3: Config reset that doesn't work

 //Reassigning the parameter does not affect the original object.

// const defaultConfig = 
// { theme: 'dark', 
// lang: 'en', 
// nested: { fontSize: 14 } 
// };
// function resetConfig(config) {
//  config = { ...defaultConfig }; // intended to reset
//  config.nested.fontSize = 14; // intended to reset nested
// }
// const appConfig = 
// { theme: 'light', 
// lang: 'ur',
//  nested: { fontSize: 20 } 
// };
// resetConfig(appConfig);
// console.log(appConfig.theme); // 'light'?
// console.log(appConfig.nested.fontSize); // 20 or 14?

//output : light , 20 beacause Reassigning config inside the function does not change the original appConfig.

// Fix 3:

//Reassigning config creates a new local object and does not affect appConfig. To reset the original object, its properties must be updated directly. 

const defaultConfig = {
    theme: 'dark',
    lang: 'en',
    nested: { fontSize: 16 }
};

function resetConfig(config) {
    config.theme = defaultConfig.theme;
    config.lang = defaultConfig.lang;
    config.nested = { ...defaultConfig.nested };
}

const appConfig = {
    theme: 'light',
    lang: 'ur',
    nested: { fontSize: 20 }
};

resetConfig(appConfig);

console.log(appConfig.theme);           
console.log(appConfig.nested.fontSize); 