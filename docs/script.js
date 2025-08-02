// This file contains JavaScript code for interactivity on the landing page.

document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('cta-button');

    ctaButton.addEventListener('click', () => {
        alert('Get ready to play the game!');
        // Here you can add more functionality, like redirecting to the game page
        // window.location.href = 'game.html'; // Uncomment to redirect to the game page
    });
});