// --- Live Time and Date Logic ---
function updateTime() {
    const now = new Date();
    
    // Time Components
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    // Date Components
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    const dayName = days[now.getDay()];
    const date = String(now.getDate()).padStart(2, '0');
    const monthName = months[now.getMonth()];
    const year = now.getFullYear();

    // Format: 00:00:00 day-dd-mmmm-yyyy
    const timeString = `${hours}:${minutes}:${seconds}`;
    const dateString = `${dayName}-${date}-${monthName}-${year}`;

    // Update HTML
    document.getElementById("live-time").innerText = timeString;
    document.getElementById("live-date").innerText = " " + dateString;
}

// Run immediately and then every second
setInterval(updateTime, 1000);
updateTime();


// --- Active Menu Logic (Optional if handling manually) ---
// This highlights the menu item based on the current URL
const currentLocation = location.href;
const menuItem = document.querySelectorAll('.nav-links a');
const menuLength = menuItem.length;

for (let i = 0; i < menuLength; i++) {
    if (menuItem[i].href === currentLocation) {
        // Remove active class from others
        menuItem.forEach(c => c.classList.remove("active"));
        // Add active class to current
        menuItem[i].className = "active";
    }
}



// --- Mobile Menu Toggle Script ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    // 1. Menu par 'active' class lagao (Slide in/out)
    navMenu.classList.toggle("active");
    
    // 2. Icon par 'active' class lagao (3 Lines <-> X)
    hamburger.classList.toggle("active");
});

// Link par click hone ke baad menu apne aap band ho jaye
document.querySelectorAll(".nav-links li a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});



// =========================================
//  ANIMATED FAVICON (Tab Icon) SCRIPT
// =========================================

const faviconTag = document.getElementById("dynamic-favicon");
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

// Icon size (Standard Favicon size)
canvas.width = 32;
canvas.height = 32;

let angle = 0; // Rotation angle start

function animateFavicon() {
    // 1. Clear previous frame
    ctx.clearRect(0, 0, 32, 32);

    // 2. Background (Black Circle)
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.arc(16, 16, 16, 0, 2 * Math.PI);
    ctx.fill();

    // 3. Draw Golden "J" in Center
    ctx.fillStyle = "#FFD700"; // Gold Color
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("J", 16, 17);

    // 4. Draw Rotating Snake Border
    ctx.save();
    ctx.translate(16, 16); // Center point set karein
    ctx.rotate(angle); // Rotate karein
    
    // Snake Arc (3 Colors)
    ctx.lineWidth = 3;
    ctx.lineCap = "round";

    // Red Part
    ctx.beginPath();
    ctx.strokeStyle = "red";
    ctx.arc(0, 0, 14, 0, Math.PI / 2); // Quarter circle
    ctx.stroke();

    // Green Part
    ctx.beginPath();
    ctx.strokeStyle = "lime";
    ctx.arc(0, 0, 14, Math.PI, Math.PI * 1.5); // Another part
    ctx.stroke();

    ctx.restore();

    // 5. Update Favicon Link
    faviconTag.href = canvas.toDataURL("image/png");

    // 6. Increase Angle (Speed of rotation)
    angle += 0.2; 

    // Loop animation
    setTimeout(animateFavicon, 50);
}

// Check if favicon element exists, then run
if (faviconTag) {
    animateFavicon();
}




