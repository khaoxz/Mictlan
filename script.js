document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to Mictlán");

    // Función para obtener la fecha del evento (2 de Noviembre a las 19:00 hrs)
    const getNextEventDate = () => {
        const now = new Date();
        const currentYear = now.getFullYear();
        // Meses en JavaScript son 0-indexados, 10 es Noviembre
        let eventDate = new Date(currentYear, 10, 2, 19, 0, 0);
        
        // Si la fecha ya pasó este año, configurarlo para el próximo año
        if (now.getTime() > eventDate.getTime()) {
            eventDate.setFullYear(currentYear + 1);
        }
        
        return eventDate.getTime();
    };

    const countDownDate = getNextEventDate();

    // Actualizar el contador cada segundo
    const timerInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        // Cálculos de tiempo para días, horas y minutos
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        // Mostrar los resultados en los elementos HTML
        const daysElement = document.getElementById("countdown-days");
        const hoursElement = document.getElementById("countdown-hours");
        const minutesElement = document.getElementById("countdown-minutes");

        if (daysElement) daysElement.innerHTML = days.toString().padStart(2, '0');
        if (hoursElement) hoursElement.innerHTML = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.innerHTML = minutes.toString().padStart(2, '0');

        // Si la cuenta regresiva termina, detener el timer
        if (distance < 0) {
            clearInterval(timerInterval);
            if (daysElement) daysElement.innerHTML = "00";
            if (hoursElement) hoursElement.innerHTML = "00";
            if (minutesElement) minutesElement.innerHTML = "00";
        }
    }, 1000);
});
