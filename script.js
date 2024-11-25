
// JavaScript for image slider
const images = ["all items.jpg", "frater.jpg", "frater2.jpg" , "frater3.jpg" , "hgd.jpg", "angle and pillars.jpg"];
let currentIndex = 0;
const slider = document.getElementById("slider");

function changeImage() {
    currentIndex = (currentIndex + 1) % images.length;
    slider.src = images[currentIndex];
}

// Change image every 2 seconds
setInterval(changeImage, 2000);

// JavaScript for modal
const modal = document.getElementById("buyNowModal");

// Function to open modal
function openModal() {
    modal.style.display = "block";
}
// Function to close modal
function closeModal() {
    modal.style.display = "none";
}

// Handle form submission
document.getElementById("paymentForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const receipt = document.getElementById("receipt").files[0];
    if (receipt) {
        alert("Thank you, we shall deliver to you within 24 hours.");
        closeModal(); // Close modal after successful submission
    } else {
        alert("Please upload the payment receipt.");
    }
});

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}