// Write a function calculateDiscount(price, userType, isMember) that returns the final price after discount.

// DISCOUNT RULES (apply in this order):
// 1. If price is not a number or is <= 0 → return 'Invalid price'
// 2. Admin users always get 50% off
// 3. If price > 1000 → 20% off
// 4. If price > 500 → 10% off
// 5. Members (isMember === true) get an additional 5% off
// (applied AFTER the above discounts)
// 6. Final price must not go below 1 (minimum price is 1)
// 7. Return the final price rounded to 2 decimal places

// Test cases you MUST include:
// calculateDiscount(1200, 'user', false) // → 960
// calculateDiscount(1200, 'user', true) // → 912
// calculateDiscount(600, 'admin', true) // → 270
// calculateDiscount(-50, 'user', false) // → 'Invalid price'
// calculateDiscount('abc','user', false) // → 'Invalid price'

//Solution

function calculateDiscount(price, userType, isMember){
    
    if(typeof price !== "number" || price <= 0 ){
        return "Invalid Price";
    }

    if( userType === "admin"){            //Admin discount
      price = price * 0.5; 
    }

    else if(price > 1000){            // price based discount
        price = price * 0.8;
    }
    else if(price > 500){
        price = price * 0.9;
    }

     if(isMember === true){          //members discount
        price = price * 0.95
    }
    if(price <1 ){           //minimum price  
        price = 1;
    }
    return Number(price.toFixed(2));
}

console.log(calculateDiscount(1200, "user", false));

console.log(calculateDiscount(1200, "user", true));

console.log(calculateDiscount(600, "admin", true));

console.log(calculateDiscount(-50, "user", false));

console.log(calculateDiscount("abc", "user", false));