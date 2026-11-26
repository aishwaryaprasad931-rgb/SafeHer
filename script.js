
function showMessage(message) {
    alert(message);
}

function scrollToFeatures() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}

// Emergency SOS
function triggerSOS() {
    const confirmSOS = confirm(
        "Do you need emergency assistance? Press OK to open the emergency call option."
    );

    if (confirmSOS) {
        window.location.href = "tel:112";
    }
}

// Emergency contacts
function manageContacts() {
    const contact = prompt(
        "Enter a trusted contact's phone number:"
    );

    if (contact && /^[0-9]{10}$/.test(contact)) {
        localStorage.setItem("trustedContact", contact);
        alert("Trusted contact saved successfully!");
    } else if (contact !== null) {
        alert("Please enter a valid 10-digit number.");
    }
}

// Safety timer
function startTimer() {
    let minutes = prompt("Set safety timer (minutes):");

    if (!minutes || !Number.isInteger(Number(minutes)) ||
        Number(minutes) <= 0) {
        alert("Please enter a valid number of minutes.");
        return;
    }

    alert("Your safety timer has started!");

    setTimeout(() => {
        const checked = confirm(
            "Safety check-in! Are you safe?"
        );

        if (!checked) {
            alert("Please contact someone you trust or call 112 if in danger.");
        }
    }, Number(minutes) * 60 * 1000);
}

// Location sharing
function shareLocation() {
    if (!navigator.geolocation) {
        alert("Location is not supported by this browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const link = `https://www.google.com/maps?q=${lat},${lon}`;

            navigator.clipboard.writeText(link)
                .then(() => alert("Location link copied! Share it with someone you trust."))
                .catch(() => prompt("Copy your location link:", link));
        },
        () => alert("Location permission denied or unavailable.")
    );
}

// Nearby help
function findHelp() {
    window.open(
        "https://www.google.com/maps/search/police+station+hospital+near+me/",
        "_blank"
    );
}

// Safety tips
function showTips() {
    document.getElementById("tips").scrollIntoView({
        behavior: "smooth"
    });
}
