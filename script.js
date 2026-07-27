// Initialization of Bus Data Objects
const buses = [
    { id: 101, route: "Nairobi - Thika", seats: 40, maxSeats: 40, price: 150.00, time: "07:00 AM" },
    { id: 102, route: "Nairobi - Kitengela", seats: 30, maxSeats: 30, price: 200.00, time: "10:30 AM" },
    { id: 103, route: "Nairobi - Nakuru", seats: 45, maxSeats: 45, price: 800.00, time: "01:00 PM" },
    { id: 104, route: "Thika - Nakuru", seats: 35, maxSeats: 35, price: 750.00, time: "04:15 PM" }
];

let ticketNumber = 5001;

// Function to render layout views dynamically
function renderBuses() {
    const tableBody = document.getElementById("busRouteBody");
    const selectDropdown = document.getElementById("busSelect");
    
    tableBody.innerHTML = "";
    selectDropdown.innerHTML = "";

    buses.forEach(bus => {
        // Update Table List
        tableBody.innerHTML += `
            <tr>
                <td>${bus.id}</td>
                <td>${bus.route}</td>
                <td>${bus.time}</td>
                <td><strong>${bus.seats}</strong> / ${bus.maxSeats}</td>
                <td>KSh ${bus.price.toFixed(2)}</td>
            </tr>
        `;
        
        // Update Select Option Menu elements
        selectDropdown.innerHTML += `
            <option value="${bus.id}">${bus.route} (${bus.time})</option>
        `;
    });
}

// Function to handle booking transactions safely
function bookTicket() {
    const nameInput = document.getElementById("passengerName").value.trim();
    const selectedId = parseInt(document.getElementById("busSelect").value);
    const ticketDisplay = document.getElementById("ticketContainer");

    if (!nameInput) {
        alert("Please enter a passenger name.");
        return;
    }

    const bus = buses.find(b => b.id === selectedId);

    if (bus && bus.seats > 0) {
        bus.seats--; // Decrement available database capacities
        renderBuses(); // Rerender screen tables instantly

        // Generate printable receipt display node
        ticketDisplay.innerHTML = `
            <h3 style="text-align:center; margin-top:0;">🎫 OFFICIAL BUS TICKET</h3>
            <p><strong>Ticket No:</strong> ${ticketNumber}</p>
            <p><strong>Passenger:</strong> ${nameInput}</p>
            <p><strong>Route:</strong> ${bus.route}</p>
            <p><strong>Departure Time:</strong> ${bus.time}</p>
            <p><strong>Total Fare:</strong> KSh ${bus.price.toFixed(2)}</p>
            <p style="text-align:center; font-size:12px; margin-bottom:0; color:#555;">Have a safe journey!</p>
        `;
        ticketDisplay.classList.remove("hidden");
        ticketNumber++;
        document.getElementById("passengerName").value = ""; // Clear Input field
    } else {
        alert("Transaction Cancelled: Selected bus path is full.");
    }
}

// Kickstart script execution tracking models immediately on load
window.onload = renderBuses;
