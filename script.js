//Friends
const friends = [
  { name: "Andro", age: 17, hasTicket: true },
  { name: "Beqa", age: 20, hasTicket: false },
  { name: "Nino", age: 22, hasTicket: true },
  { name: "Diana", age: 25, hasTicket: false },
  { name: "Tamar", age: 28, hasTicket: true },
];

//Snacks
const snacks1 = ["Popcorn", "Chips"];
const snacks2 = ["Candy", "Peanut"];

//18 or older, has a ticket 
const allowedFriends = friends.filter(friend => friend.age >= 18 && friend.hasTicket);
console.log("Allowed Friends:", allowedFriends);

//Map
const names = allowedFriends.map(friend => friend.name);
console.log("Names of Allowed Friends:", names);

//Reduce
const count = allowedFriends.reduce((acc, friend) => acc + 1, 0);
console.log("Number of Allowed Friends:", count);

//Concat
const allSnacks = snacks1.concat(snacks2);
console.log("All Snacks:", allSnacks);

// Final Output
if (count === 0) {
  console.log("Movie night is canceled!");
} else {
  console.log(`We have ${count} friends coming: ${names.join(", ")}`);
  console.log(`Snacks we'll have: ${allSnacks.join(", ")}`);
}