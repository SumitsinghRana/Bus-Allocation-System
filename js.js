// app.js
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.style.display = 'none');

    // Show the selected section
    const selectedSection = document.getElementById(sectionId);
    selectedSection.style.display = 'block';
}
// Function to navigate to a specific page
function navigateToPage(url) {
    window.location.href = url;
}


function showHelp() {
    const helpDropdown = document.getElementById('helpDropdown');
    helpDropdown.style.display = helpDropdown.style.display === 'none' ? 'block' : 'none';
}

function showHelpdesk() {
    // Navigate to Helpdesk section or display details dynamically
    showSection('helpdesk');
}

