const roomSelect = document.getElementById("roomType");
const nightsInput = document.getElementById("nights");
const totalPriceDisplay = document.getElementById("totalPrice");
const selectRoomButtons = document.querySelectorAll(".select-room-btn");
const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

// १. एकूण किंमत मोजणे
function updateTotal() {
  const pricePerNight = parseInt(roomSelect.value);
  const nights = parseInt(nightsInput.value) || 1;
  const total = pricePerNight * nights;
  totalPriceDisplay.textContent = "₹" + total.toLocaleString("en-IN");
}

roomSelect.addEventListener("change", updateTotal);
nightsInput.addEventListener("input", updateTotal);

// २. रूम निवडल्यावर बुकिंग फॉर्मपर्यंत स्क्रोल करणे
selectRoomButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPrice = button.getAttribute("data-price");
    roomSelect.value = selectedPrice;
    updateTotal();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});

// ३. बुकिंग कन्फर्मेशन मेसेज दाखवणे
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const guestName = document.getElementById("guestName").value;
  const roomText = roomSelect.options[roomSelect.selectedIndex].text;
  const nights = nightsInput.value;
  const total = totalPriceDisplay.textContent;

  bookingMessage.style.display = "block";
  bookingMessage.innerHTML = `🎉 Thank you, <strong>${guestName}</strong>! Your booking for <strong>${roomText}</strong> (${nights} nights) is confirmed. Total Payable: <strong>${total}</strong>.`;

  bookingForm.reset();
  updateTotal();
});
