// This function runs when the page is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // Get references to the HTML elements we need to work with
    const form = document.getElementById('form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    // Add an 'event listener' to the form. It waits for the user to click the 'submit' button.
    form.addEventListener('submit', (event) => {
        // This line PREVENTS the form from actually submitting and reloading the page.
        // This gives us a chance to check the inputs first.
        event.preventDefault();

        // --- VALIDATION LOGIC ---

        // 1. Check if the Name field is empty
        if (nameInput.value.trim() === '') {
            alert('Please enter your name.');
            return; // Stop the function here
        }

        // 2. Check if the Email field is empty
        if (emailInput.value.trim() === '') {
            alert('Please enter your email.');
            return; // Stop the function here
        }

        // If both checks pass, we can show a success message
        alert('Thank you! Your form has been submitted successfully.');

        // Optionally, you can clear the form after successful submission
        form.reset();
    });

});