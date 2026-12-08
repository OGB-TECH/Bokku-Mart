/* ========================================
   TIME HELPERS
======================================== */

// Get current time in Lagos
export function getLagosTime() {
    
    return new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).format(new Date());
}

// Convert HH:MM into minutes
export function convertTimeToMinutes(time) {

    const [hours, minutes] = time.split(":").map(Number);

    return hours * 60 + minutes;
}

/* ========================================
   STORE STATUS HELPER
======================================== */

export function isStoreOpen(openingTime, closingTime) {

    const currentTime = convertTimeToMinutes(getLagosTime());

    const opening = convertTimeToMinutes(openingTime);
    const closing = convertTimeToMinutes(closingTime);

    // Handles stores that close after midnight
    if (closing < opening) {
        return currentTime >= opening || currentTime < closing;
    }

    return currentTime >= opening && currentTime < closing; 
}