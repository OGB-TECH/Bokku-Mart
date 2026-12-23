// ========================================
// HELPER IMPORT
// ========================================

import {
    isStoreOpen
} from "../../js/shared/helpers.js";


// ========================================
// INITIALIZE STORE MAP
// ========================================

import L from "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/+esm";

// Find the map container
const mapContainer = document.getElementById("store-map");

if (mapContainer) {

    // Create the map and set its initial position
    const map = L.map("store-map").setView(
        [6.5244, 3.3792],
        11
    );

    // Add open StreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenstreeMap</a> contributors',
        maxZoom: 19
    }).addTo(map)

    // ========================================
    // SAMPLE STORE LOCATIONS
    // ========================================

    const store = [
        {
            name: "Bokku! Mart Ikeja",
            address: "Ikeja, Lagos",
            coordinates: [6.6018, 3.33515]
        },
        {
            name: "Bokku! Mart Surulere",
            address: "Surulere, Lagos",
            coordinates: [6.6018, 3.33515]
        },
        {
            name: "Bokku! Mart Lekki",
            address: "Lekki, Lagos",
            coordinates: [6.7260528, 3.3422986]
        },
        {
            name: "Bokku! Mart Ikorodu",
            address: "Ikorodu, Lagos",
            coordinates: [6.6018, 3.33515]
        },
    ];

    // ========================================
    // STORE OPENING AND CLOSING HOURS
    // ========================================

    const storeHours = {
        open: "09:00",
        close: "21:00"
    }

    // ========================================
    // UPDATE STORE STATUS
    // ========================================

    function updateStoreStatus() {

        document.querySelectorAll(".store-card").forEach(card => {

            const isOpen = isStoreOpen(
                storeHours.open,
                storeHours.close
            )

            const status = card.querySelector(".store-status");

            if (!status) return;

            status.textContent = isOpen ? "Open now" : "Closed";

            status.classList.toggle("open", isOpen);
            status.classList.toggle("closed", !isOpen);

            const hours = card.querySelector(".store-hours");

            if (hours) {
                hours.textContent = "Hours: 9:00 AM - 9:00 PM"
            }
        });

    }

    // ========================================
    // ADD STORE MARKERS
    // ========================================

    store.forEach((store) => {
        const marker = L.marker(store.coordinates);

        marker.addTo(map);

        marker.bindPopup(`
            <div class="map-popup">
                <h3>${store.name}</h3>
                <p>${store.address}</p>
            </div>
        `);
    });

    updateStoreStatus();

    // Refresh store status every minute
    setInterval(updateStoreStatus, 60000);
}

