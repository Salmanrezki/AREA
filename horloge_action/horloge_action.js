// Fonction pour déclencher tous les jours à une heure spécifique
function triggerAtSpecificTime(hour, minute) {
    setInterval(() => {
        const now = new Date();
        if (now.getHours() === hour && now.getMinutes() === minute) {
            console.log("Déclenchement de l'événement à", hour + "h" + minute);
        }
    }, 60000); // Vérifie toutes les minutes (60000 ms)
}

function triggerEveryXMinutes(intervalMinutes, durationMinutes) {
    let count = 0;
    const maxCount = durationMinutes / intervalMinutes;

    const interval = setInterval(() => {
        console.log("Déclenchement de l'événement toutes les " + intervalMinutes + " minutes");
        count++;

        if (count >= maxCount) {
            clearInterval(interval); // Arrête le déclencheur après la durée spécifiée
            console.log("Fin de l'événement après", durationMinutes, "minutes");
        }
    }, intervalMinutes * 60000);
}

// Fonction pour déclencher à une date et heure spécifiques
function triggerAtSpecificDate(year, month, day, hour, minute, second) {
    const now = new Date();
    const targetDate = new Date(year, month - 1, day, hour, minute, second);
    const timeUntilEvent = targetDate - now;

    if (timeUntilEvent > 0) {
        setTimeout(() => {
            console.log("Déclenchement de l'événement le", targetDate.toString());
        }, timeUntilEvent);
    } else {
        console.log("La date spécifiée est déjà passée.");
    }
}

// Utilisation des fonctions
triggerAtSpecificTime(11, 42); // Exécute tous les jours à 18h00
triggerEveryXMinutes(1, 10);
triggerAtSpecificDate(2024, 10, 25, 11, 31, 32); // Exécute le 24/10/2024 à 16h32m32s
