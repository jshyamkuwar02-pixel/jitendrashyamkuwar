/* =========================================
   CONTACT FORM TO GOOGLE SHEET
   ========================================= */

// 1. Apna NAYA Web App URL yahan paste karein
const scriptURL = 'https://script.google.com/macros/s/AKfycbwE0a8FKzM1W9x2NW1Np1eSpLFwN9GoXt057oSQe7UsTw5K5E7jK20ohYBg8IJj4fTm/exec'; 

const form = document.forms['submit-to-google-sheet'];
const btn = document.querySelector('.btn-submit');

if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();
        
        // Button loading state
        const originalText = btn.innerText;
        btn.innerText = "Sending...";
        btn.style.opacity = "0.7";
        btn.disabled = true; // Button disable taki double click na ho

        fetch(scriptURL, { method: 'POST', body: new FormData(form)})
            .then(response => {
                // Check if response is ok
                if (response.ok) {
                    alert("Thank you! Your message has been sent successfully.");
                    form.reset(); // Form clear karein
                } else {
                    throw new Error('Network response was not ok');
                }
                
                // Reset Button
                btn.innerText = originalText;
                btn.style.opacity = "1";
                btn.disabled = false;
            })
            .catch(error => {
                console.error('Error!', error.message);
                alert("Something went wrong. Please check your internet or URL.");
                
                // Reset Button
                btn.innerText = originalText;
                btn.style.opacity = "1";
                btn.disabled = false;
            });
    });
}