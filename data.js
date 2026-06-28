// data.js - Единый модуль работы с заявками

const TICKETS_KEY = 'hospital_it_tickets';

// Получить все заявки
function getTickets() {
    const data = localStorage.getItem(TICKETS_KEY);
    return data ? JSON.parse(data) : [];
}

// Сохранить новую заявку
function addTicket(ticket) {
    const tickets = getTickets();
    ticket.id = Date.now(); // Уникальный ID
    ticket.status = 'new';  // Статус по умолчанию
    ticket.date = new Date().toLocaleString('ru-RU');
    tickets.unshift(ticket); // Добавляем в начало
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    return ticket;
}

// Обновить статус заявки (для доски)
function updateTicketStatus(id, newStatus) {
    const tickets = getTickets();
    const ticket = tickets.find(t => t.id === id);
    if (ticket) {
        ticket.status = newStatus;
        localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    }
}

// Удалить заявку
function deleteTicket(id) {
    let tickets = getTickets();
    tickets = tickets.filter(t => t.id !== id);
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}