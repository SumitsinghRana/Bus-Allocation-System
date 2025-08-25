document.querySelector('.search-button').addEventListener('click', async function (e) {
    e.preventDefault(); // Prevent default form submission
    
    // Get form input values
    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const day = document.getElementById('day').value;
    const time = document.getElementById('time').value;

    // Validate fields
    if (!from || !to || !day || !time) {
        alert("Please fill all fields.");
        return;
    }

    // Display loading indicator
    const resultsContainer = document.getElementById('results');
   

    try {
        // Fetch results from backend
        const response = await fetch('http://localhost:5000/search/place', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ from, to, day, time }),
        });

        if (!response.ok) {
            throw new Error("Failed 1to fetch bus data");
        }

        const buses = await response.json();
        console.log('this is res',buses);
        // Display results
        displayResults(buses);
        const resultSection = document.getElementById('resultSection');
        if (resultSection) {
            resultSection.scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        resultsContainer.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
});

function displayResults(busDetails) {
    const resultSection = document.getElementById('resultSection');
    const resultText = document.getElementById('resultText');
    resultSection.style.display = 'block';

    if (busDetails.error) {
        resultText.innerText = `Error: ${busDetails.error}`;
    } else {
        resultText.innerHTML = ''; // Clearprevious result

        busDetails.forEach(bus => {
            const busCard = `
                <div class="bus-details">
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
                </div>
            `;
            resultText.innerHTML += busCard;
        });
    }
}

