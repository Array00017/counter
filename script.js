let count = 0; // Single shared counter

// display element
const countDisplay = document.getElementById("count");

// Increment button
document.getElementById("incrementBtn").addEventListener("click", function() {
    count++;
    countDisplay.textContent = count; // display update
    console.log(count);
});

// Decrement button
document.getElementById("decrementBtn").addEventListener("click", function() {
    count--;
    countDisplay.textContent = count; // display update
    console.log(count);
});