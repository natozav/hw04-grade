//grade.js- grade for a score from 0 to 100

 const score = 91;

if (score >=90) {
    console.log("A");
} else if (score >=70) {
    console.log("B");
} else if (score <=50) {
   console.log("F");
} else {
    console.log("Not passed")
}
    
let result = score >=51 ? "Passed" : "Not passed";
console.log(result)

switch (true) {
    case score >=92 < 100:
        console.log("შენ მიიღე A");
        break;
    case score >=91:
        console.log("შენ მიიღე B");
        break;
    case score >=51:
        console.log("შენ მიიღე C");
        break;
    case score >=50:
        console.log("შენ მიირე F");
        break;
    default:
        console.log("შენ ვერ ჩააბარე");
}

