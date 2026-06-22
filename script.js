function updateClock() {
            const now = new Date();
            // Formats to locale time (e.g., 10:51:00 AM)
            document.getElementById('live-clock').textContent = now.toLocaleTimeString();
        }

        // Update every 1000ms (1 second)
        setInterval(updateClock, 1000);
        
        // Call immediately so the time appears instantly on page load
        updateClock();