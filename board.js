// board.js - Логика доски заявок

document.addEventListener('DOMContentLoaded', function() {
    renderBoard();
});

function renderBoard() {
    const tickets = getTickets();
    
    // Очищаем колонки перед перерисовкой
    document.getElementById('list-new').innerHTML = '';       // УБРАЛ ЛИШНЮЮ "Ф"
    document.getElementById('list-progress').innerHTML = '';
    document.getElementById('list-done').innerHTML = '';

    let counts = { new: 0, progress: 0, done: 0 };

    tickets.forEach(ticket => {
        const card = createTicketCard(ticket);
        const listId = `list-${ticket.status}`;
        const listEl = document.getElementById(listId);
        
        if (listEl) {
            listEl.appendChild(card);
            counts[ticket.status]++;
        }
    });

    // Обновляем счетчики
    document.getElementById('count-new').textContent = counts.new;
    document.getElementById('count-progress').textContent = counts.progress;
    document.getElementById('count-done').textContent = counts.done;

    // Показываем заглушку, если колонка пуста
    ['new', 'progress', 'done'].forEach(status => {
        const list = document.getElementById(`list-${status}`);
        if (list.children.length === 0) {
            list.innerHTML = '<div class="empty-state">Нет заявок</div>';
        }
    });
}

function createTicketCard(ticket) {
    const div = document.createElement('div');
    div.className = `ticket-card status-${ticket.status}`;
    
    // Добавил эмодзи для лучшей читаемости сотрудниками
    div.innerHTML = `
        <div class="ticket-room">🏢 Кабинет ${escapeHtml(ticket.room)}</div>
        <div class="ticket-name">👤 ${escapeHtml(ticket.name)}</div>
        <div class="ticket-problem">${escapeHtml(ticket.problem)}</div>
        <div class="ticket-date">📅 ${ticket.date}</div>
        <div class="ticket-actions">
            ${getActionButtons(ticket)}
        </div>
    `;
    return div;
}

function getActionButtons(ticket) {
    let buttons = '';
    
    if (ticket.status === 'new') {
        buttons += `<button class="btn-action btn-progress" onclick="changeStatus(${ticket.id}, 'progress')">🔧 В работу</button>`;
    }
    if (ticket.status === 'progress') {
        buttons += `<button class="btn-action btn-done" onclick="changeStatus(${ticket.id}, 'done')">✅ Выполнено</button>`;
    }
    
    buttons += `<button class="btn-action btn-delete" onclick="removeTicket(${ticket.id})">🗑️ Удалить</button>`;
    return buttons;
}

// Глобальные функции для динамических кнопок
window.changeStatus = function(id, status) {
    updateTicketStatus(id, status);
    renderBoard();
};

window.removeTicket = function(id) {
    if (confirm('Вы уверены, что хотите удалить эту заявку?')) {
        deleteTicket(id);
        renderBoard();
    }
};

// Защита от XSS-инъекций
function escapeHtml(text) {
    if (!text) return '';
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, m => map[m]);
}