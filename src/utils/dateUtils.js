export function formatDate(date) {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
    ].join('-');
}

export function getTodayDate() {
    return formatDate(new Date());
}

export function changeDate(date, days) {
    const currentDate = new Date(`${date}T12:00:00`);

    currentDate.setDate(currentDate.getDate() + days);

    return formatDate(currentDate);
}