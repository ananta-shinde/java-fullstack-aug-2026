var prompt = require('prompt-sync')();

rounds = prompt("enter no of rounds")
for (i = 0; i < rounds; i++) {
    num = prompt("enter start")
    end = prompt("enter end")
    while (num < end) {
        console.log(num)
        num++
    }
}


console.log("******************************************")

while(true){
    num = prompt("enter start")
    end = prompt("enter end")
    while (num < end) {
        console.log(num)
        num++
    }

    choice = prompt("enter 9 to exit, any number to repeat:")

    if(choice == 9)
        break;
}