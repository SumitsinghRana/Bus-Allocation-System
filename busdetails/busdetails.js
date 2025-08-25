document.addEventListener("DOMContentLoaded", () => {
    
    fetchAllBuses();

    
    document.getElementById('filterButton').addEventListener('click', applyFilters);
});

// Function to fetch all buses
async function fetchAllBuses() {
    try {
        const response = await fetch('http://localhost:5000/buses');  
        const buses = await response.json();
        displayBuses(buses);
    } catch (error) {
        console.error('Error fetching buses:', error);
    }
}

// Function to apply filters
async function applyFilters() {
    const route = document.getElementById('route').value.trim();
    const day = document.getElementById('day').value;

    console.log('Selected Route:', route); 
    console.log('Selected Day:', day); 

   
    if (!route && !day) {
        fetchAllBuses();  
    } else {
        try {
            const response = await fetch('http://localhost:5000/buses/filter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ route, day }),
            });

            const buses = await response.json();
            displayBuses(buses);
        } catch (error) {
            console.error('Error filtering buses:', error);
        }
    }
}

// Function to display buses in the grid
function displayBuses(buses) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = '';

    if (buses.length === 0) {
        resultsContainer.innerHTML = '<p>No buses found for the selected criteria.</p>';
        return;
    }

    buses.forEach(bus => {
        const busCard = document.createElement('div');
        busCard.classList.add('bus-details');
        busCard.innerHTML = `
            <p><strong>Bus Number:</strong> ${bus['Bus-No']}</p>
            <p><strong>Route:</strong> ${bus.Route}</p>
            <p><strong>Number Plate:</strong> ${bus['Number-plate']}</p>
            <p><strong>Driver Name:</strong> ${bus['Driver-Name']}</p>
            <p><strong>Driver Number:</strong> ${bus['Driver-Number']}</p>
            <p><strong>Conductor Name:</strong> ${bus['Conductor-Name']}</p>
            <p><strong>Conductor Number:</strong> ${bus['Conductor-Number']}</p>
            <p><strong>Start Point:</strong> ${bus['Start-Point']}</p>
            <p><strong>End Point:</strong> ${bus['End-Point']}</p>
            <p><strong>Time:</strong> ${bus.Time}</p>
            <p><strong>Day:</strong> ${bus.Day}</p>
        `;

        resultsContainer.appendChild(busCard);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const routeInput = document.getElementById("route");
    const routeDropdown = document.getElementById("routeDropdown");
    const dropdownOptions = routeDropdown.querySelectorAll(".dropdown-option");

    // Show dropdown when input is clicked
    routeInput.addEventListener("click", () => {
        routeDropdown.style.display = "block"; 
    });

    // Hide dropdown if clicked outside
    document.addEventListener("click", (e) => {
        if (!routeInput.contains(e.target) && !routeDropdown.contains(e.target)) {
            routeDropdown.style.display = "none"; 
        }
    });

    // fill input when an option is clicked
    dropdownOptions.forEach(option => {
        option.addEventListener("click", () => {
            routeInput.value = option.textContent; 
            routeDropdown.style.display = "none"; 
        });
    });
});
