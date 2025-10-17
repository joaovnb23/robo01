document.addEventListener('DOMContentLoaded', () => {
    const reservationForm = document.getElementById('new-reservation');
    const reservationsTableBody = document.getElementById('reservations-table').getElementsByTagName('tbody')[0];

    const getReservations = () => {
        const reservations = localStorage.getItem('reservations');
        return reservations ? JSON.parse(reservations) : [];
    };

    const saveReservations = (reservations) => {
        localStorage.setItem('reservations', JSON.stringify(reservations));
    };

    const addReservationToTable = (reservation) => {
        const newRow = reservationsTableBody.insertRow();

        const guestNameCell = newRow.insertCell();
        guestNameCell.textContent = reservation.guestName;

        const checkInCell = newRow.insertCell();
        checkInCell.textContent = reservation.checkIn;

        const checkOutCell = newRow.insertCell();
        checkOutCell.textContent = reservation.checkOut;

        const accommodationCell = newRow.insertCell();
        accommodationCell.textContent = reservation.accommodationType;
    };

    const loadReservations = () => {
        const reservations = getReservations();
        reservations.forEach(addReservationToTable);
    };

    reservationForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const newReservation = {
            guestName: document.getElementById('guest-name').value,
            checkIn: document.getElementById('check-in').value,
            checkOut: document.getElementById('check-out').value,
            accommodationType: document.getElementById('accommodation-type').value,
        };

        addReservationToTable(newReservation);

        const reservations = getReservations();
        reservations.push(newReservation);
        saveReservations(reservations);

        reservationForm.reset();
    });

    loadReservations();
});