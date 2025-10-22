const max = prompt("Enter the max number");

const random = Math.floor(Math.random() * 10 ) + 1;

let guess = prompt("guess the number");

   while(true)
{
    if(guess == "quit"){
        console.log("user quit");
        break;
    }
    if(guess == random){
        console.log("you are right! congrats!!,random number was", random);
        break;
    }
    else if(guess < random){
        guess = prompt("hint :your number was too small. please try again");
    }
    else if(guess > random){
        guess = prompt("hint :your number was too large. please try again");
    }
}