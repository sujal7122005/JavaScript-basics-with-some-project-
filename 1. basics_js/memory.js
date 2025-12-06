// there are two types of memory
// 1] stack (premitive data type) = referance will provide to another variable
// 2] heap (non premitive data type) = actual slot will provide to another variable so values will be overwrite in non premitive variable


// when we change the value of premitive datatype by another variable then no change will be happen in main variable

// here memory provide only the copy of variable not the actual refferece

let Myname = "sujalpatel";

let mylastname = Myname;

console.log(Myname);

console.log(mylastname);

mylastname = "dharmeshbhai";

console.log(Myname);

console.log(mylastname);

// but in the case of non premitive variables actual reference will be provided so any type of changes done by both the variable 

let myself = {
    name : "sujal",
    age : 15,
    add : "vastral"
}

let myself2 = myself

myself2.age= 20;

console.log(myself.age);

console.log(myself2.age);



