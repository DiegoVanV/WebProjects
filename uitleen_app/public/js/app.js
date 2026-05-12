// Navigate between screens
function showScreen(e, screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));

    // Remove active state from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    // Show the selected screen
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');

    // Mark the clicked button as active (if event provided)
    if (e && e.target) e.target.classList.add('active');
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Bedankt voor je aanbod! We nemen zo snel mogelijk contact met je op.');
            this.reset();
        });
    }
});