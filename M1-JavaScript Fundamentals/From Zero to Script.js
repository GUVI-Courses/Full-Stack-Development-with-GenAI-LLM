console.log("Ticket Booking Started");

let movieName = "Inception";
let ticketPrice = 250;
let numberOfTickets = 3;
let isMember = true;

console.log("Movie: ", movieName);
console.log("Price per ticket: ", ticketPrice);
console.log("Tickets booked: ", numberOfTickets);
console.log("Member: ", isMember);

let subTotal = ticketPrice * numberOfTickets;
console.log("Subtotal: ", subTotal);

let discount = isMember ? subTotal * 0.1 : 0;
console.log("Discount: ", discount);

let totalCost = subTotal - discount;
console.log("Total Cost: ", totalCost);

let budget = 800;
let withinBudget = totalCost <= budget;

console.log("Budget: ", budget);
console.log("Within Budget? ", withinBudget);

if (withinBudget) {
    console.log("Booking confirmed");
} else {
    console.log("Booking exceeds budget");
}

let availableSeats = 5;
let seatsAvailable = numberOfTickets <= availableSeats;

console.log("Available Seats: ", availableSeats);
console.log("Seats Available for all? ", seatsAvailable);

if (withinBudget && seatsAvailable) {
    console.log("Booking Confirmed");
} else if (!withinBudget) {
    console.log("Booking exceeds budget");
} else {
    console.log("Not enough seats available");
}
