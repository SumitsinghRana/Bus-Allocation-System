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
        const resultSection = document.getElementById('resultSection');
        if (resultSection) {
            resultSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Handle manual search
async function searchManual() {
    
    const plate = document.getElementById('manualPlateInput').value.trim();
    if (!plate) {
        alert("Please enter a number plate.");
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/search/plate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ plate }),
        });
        

        if (!response.ok) {
            throw new Error("Failed to fetch bus details.");
        }

        const busDetails = await response.json();
        displayResults(busDetails);
    } catch (error) {
        displayResults({ error: `Error: ${error.message}` });
    }
}

// Handle file upload
function uploadFile() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = async () => {
        const file = fileInput.files[0];
        if (!file) {
            alert("No file selected.");
            return;
        }

        try {
            const result = await Tesseract.recognize(file, 'eng', {
                logger: (m) => console.log(m),
            });

            let plate = result.data.text.trim();
            function correctPlateNumber(plate) {
                return plate.replace(/O/g, '0'); 
            }
            plate = correctPlateNumber(plate);            
            if (!plate) {
                alert("No plate number detected in the image.");
                return;
            }

            const response = await fetch('http://localhost:5000/search/plate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ plate }),
            });

            if (!response.ok) {
                throw new Error("Failed to fetch bus details.");
            }

            const busDetails = await response.json();
            displayResults(busDetails);

        } catch (error) {
            displayResults({ error: `Error: ${error.message}` });
        }
    };
    fileInput.click();
}

// Open camera for scanning
function openCamera() {
    const video = document.getElementById('cameraInput');
    const captureBtn = document.getElementById('captureButton');
    video.style.display = 'block';
    captureBtn.style.display = 'inline-block';

    navigator.mediaDevices.getUserMedia({ video: true })
        .then((stream) => {
            video.srcObject = stream;
            video.play();
        })
        .catch((err) => alert("Error accessing camera: " + err.message));
}

// Capture image from the video feed
function captureImage() {
    const video = document.getElementById('cameraInput');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    video.srcObject.getTracks().forEach((track) => track.stop()); // Stop camera
    video.style.display = 'none';
    document.getElementById('captureButton').style.display = 'none';

    // Process the captured image with Tesseract.js
    Tesseract.recognize(canvas.toDataURL(), 'eng', {
        logger: (m) => console.log(m), // Log OCR process
    }).then(({ data: { text } }) => {
        const plate = text.trim();
        if (!plate) {
            alert("No plate number detected.");
            return;
        }

        // Fetch bus details from the backend
        fetch('http://localhost:5000/search/plate', {//search/plate
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ plate }),
        })
        .then(response => response.json())
        .then(busDetails => displayResults(busDetails))
        .catch(error => displayResults({ error: `Error: ${error.message}` }));
    });
}
