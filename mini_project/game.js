let random_number = Math.floor(Math.random() * 10 + 1);
let user_guess = Number(prompt("Enter any number between 1 to 10"));
if (random_number === user_guess) {
  console.log("congratulation!you won");
} else {
  console.log("OOPS!try again");
}
