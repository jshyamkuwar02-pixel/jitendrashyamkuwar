// Function to Open Modal
function openModal(id) {
    document.getElementById('modal-' + id).style.display = 'flex';
}

// Function to Close Modal
function closeModal(id) {
    document.getElementById('modal-' + id).style.display = 'none';
}

// Close Modal if clicked outside box
window.onclick = function(event) {
    if (event.target.classList.contains('modal-overlay')) {
        event.target.style.display = 'none';
    }
}

/* =========================================
   SIMULATED API LOGIC (Free API Trick)
   ========================================= */
function fakeApiSearch(resultId, loadingText) {
    const resultBox = document.getElementById(resultId);
    
    // 1. Show Loading
    resultBox.style.color = "#FFD700";
    resultBox.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${loadingText}`;
    
    // 2. Wait 2 seconds (Simulation)
    setTimeout(() => {
        // 3. Show Result based on ID
        resultBox.style.color = "#00ff00"; // Green for success
        
        if (resultId === 'rail-result') {
            resultBox.innerHTML = "? PNR: 240***891 - <strong>CONFIRMED (S5, 42)</strong>";
        } 
        else if (resultId === 'bus-result') {
            resultBox.innerHTML = "?? 5 Buses Found. Starting from ?550.";
        }
        else if (resultId === 'movie-result') {
            resultBox.innerHTML = "?? Tickets Available! (Screen 2, 7:00 PM)";
        }
        else if (resultId === 'flight-result') {
            resultBox.innerHTML = "?? Indigo: ?4,200 | Air India: ?5,100";
        }
        
    }, 2000); // 2 second delay
}