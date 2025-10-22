
// Original code (kept for reference):
// const favorite = "kalki";
// let guess = prompt("guess my fav movie");
//
//    while((guess != favorite) && (guess != 'quit')){
//       console.log("wrong");
//       guess=prompt("please try again");
//    }
//
//    if( guess == favorite){
//     console.log("congrajulation");
//    }
//    else{
//     console.log("you quit");
//    }

// Improved beginner-friendly version (uses alerts so output is visible):
const favorite = 'kalki';
let guess = prompt("Guess my favorite movie (type 'quit' to exit):");

while (guess !== null) { // prompt returns null if the user cancels
   const normalized = guess.trim().toLowerCase();
   if (normalized === 'quit') {
      alert('You exited the game.');
      break;
   }
   if (normalized === favorite.toLowerCase()) {
      alert('Correct — nice!');
      break;
   }
   alert('Wrong, please try again.');
   guess = prompt("Guess my favorite movie (type 'quit' to exit):");
}