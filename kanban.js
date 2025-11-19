// Claude Code Kanban Board - JavaScript

class KanbanBoard {
    constructor() {
        this.boards = [];
        this.currentBoardId = null;
        this.editingColumnId = null;
        this.editingCardId = null;
        this.editingCardColumnId = null;
        this.init();
    }

    // Initialize the application
    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.renderBoardSelector();

        if (this.boards.length === 0) {
            this.showEmptyState();
        } else {
            // Load the last active board or the first one
            const lastBoardId = localStorage.getItem('lastActiveBoardId');
            const boardToLoad = lastBoardId && this.boards.find(b => b.id === lastBoardId)
                ? lastBoardId
                : this.boards[0].id;
            this.switchBoard(boardToLoad);
        }
    }

    // Generate UUID
    generateId() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    // Get current timestamp
    getTimestamp() {
        return new Date().toISOString();
    }

    // Load data from localStorage
    loadFromStorage() {
        const stored = localStorage.getItem('kanbanBoards');
        if (stored) {
            try {
                this.boards = JSON.parse(stored);
            } catch (e) {
                console.error('Error loading boards from storage:', e);
                this.boards = [];
            }
        }
    }

    // Save data to localStorage
    saveToStorage() {
        try {
            localStorage.setItem('kanbanBoards', JSON.stringify(this.boards));
            if (this.currentBoardId) {
                localStorage.setItem('lastActiveBoardId', this.currentBoardId);
            }
        } catch (e) {
            console.error('Error saving to storage:', e);
            alert('Error saving data. Storage might be full.');
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Board controls
        document.getElementById('newBoardBtn').addEventListener('click', () => this.openBoardModal());
        document.getElementById('createFirstBoardBtn').addEventListener('click', () => this.openBoardModal());
        document.getElementById('editBoardBtn').addEventListener('click', () => this.openBoardModal(true));
        document.getElementById('deleteBoardBtn').addEventListener('click', () => this.deleteBoard());
        document.getElementById('boardSelector').addEventListener('change', (e) => this.switchBoard(e.target.value));

        // Export/Import
        document.getElementById('exportBtn').addEventListener('click', () => this.exportBoard());
        document.getElementById('importBtn').addEventListener('click', () => document.getElementById('importFile').click());
        document.getElementById('importFile').addEventListener('change', (e) => this.importBoard(e));

        // Column controls
        document.getElementById('addColumnBtn').addEventListener('click', () => this.openColumnModal());

        // Session context
        document.getElementById('saveContextBtn').addEventListener('click', () => this.saveSessionContext());

        // Search and filter
        document.getElementById('searchCards').addEventListener('input', () => this.applyFilters());
        document.getElementById('filterPriority').addEventListener('change', () => this.applyFilters());
        document.getElementById('filterTags').addEventListener('input', () => this.applyFilters());

        // Modal controls
        document.getElementById('boardForm').addEventListener('submit', (e) => this.saveBoardForm(e));
        document.getElementById('cancelBoardBtn').addEventListener('click', () => this.closeModal('boardModal'));

        document.getElementById('columnForm').addEventListener('submit', (e) => this.saveColumnForm(e));
        document.getElementById('cancelColumnBtn').addEventListener('click', () => this.closeModal('columnModal'));

        document.getElementById('cardForm').addEventListener('submit', (e) => this.saveCardForm(e));
        document.getElementById('cancelCardBtn').addEventListener('click', () => this.closeModal('cardModal'));

        // Close modals on background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }

    // Show/hide empty state
    showEmptyState() {
        document.getElementById('emptyState').style.display = 'block';
        document.getElementById('boardContainer').style.display = 'none';
    }

    hideEmptyState() {
        document.getElementById('emptyState').style.display = 'none';
        document.getElementById('boardContainer').style.display = 'block';
    }

    // Render board selector dropdown
    renderBoardSelector() {
        const selector = document.getElementById('boardSelector');
        selector.innerHTML = '<option value="">Select a board...</option>';

        this.boards.forEach(board => {
            const option = document.createElement('option');
            option.value = board.id;
            option.textContent = board.name;
            if (board.id === this.currentBoardId) {
                option.selected = true;
            }
            selector.appendChild(option);
        });
    }

    // Switch to a different board
    switchBoard(boardId) {
        if (!boardId) return;

        this.currentBoardId = boardId;
        const board = this.boards.find(b => b.id === boardId);

        if (!board) return;

        this.hideEmptyState();
        this.renderBoard(board);
        this.saveToStorage();
    }

    // Render the current board
    renderBoard(board) {
        document.getElementById('boardName').textContent = board.name;
        document.getElementById('boardDescription').textContent = board.description || '';
        document.getElementById('sessionNotes').value = board.sessionNotes || '';

        const kanbanBoard = document.getElementById('kanbanBoard');
        kanbanBoard.innerHTML = '';

        board.columns.sort((a, b) => a.order - b.order).forEach(column => {
            this.renderColumn(column, kanbanBoard);
        });
    }

    // Render a column
    renderColumn(column, container) {
        const columnEl = document.createElement('div');
        columnEl.className = 'column';
        columnEl.dataset.columnId = column.id;

        columnEl.innerHTML = `
            <div class="column-header">
                <h3>
                    ${this.escapeHtml(column.name)}
                    <span class="card-count">${column.cards.length}</span>
                </h3>
                <div class="column-actions">
                    <button class="icon-btn" onclick="kanban.editColumn('${column.id}')" title="Edit column">✏️</button>
                    <button class="icon-btn" onclick="kanban.deleteColumn('${column.id}')" title="Delete column">🗑️</button>
                </div>
            </div>
            <div class="cards-container" data-column-id="${column.id}"></div>
            <button class="add-card-btn" onclick="kanban.openCardModal('${column.id}')">+ Add Card</button>
        `;

        container.appendChild(columnEl);

        const cardsContainer = columnEl.querySelector('.cards-container');
        this.setupDropZone(cardsContainer, column.id);

        column.cards.forEach(card => {
            this.renderCard(card, cardsContainer, column.id);
        });
    }

    // Render a card
    renderCard(card, container, columnId) {
        const cardEl = document.createElement('div');
        cardEl.className = 'card';
        cardEl.draggable = true;
        cardEl.dataset.cardId = card.id;
        cardEl.dataset.columnId = columnId;

        const tags = card.tags && card.tags.length > 0
            ? `<div class="card-tags">${card.tags.map(tag => `<span class="tag">${this.escapeHtml(tag)}</span>`).join('')}</div>`
            : '';

        const description = card.description
            ? `<div class="card-description">${this.escapeHtml(card.description)}</div>`
            : '';

        const fileRefs = card.fileRefs && card.fileRefs.length > 0
            ? `<div class="card-meta"><span>📁 ${card.fileRefs.length} file(s)</span></div>`
            : '';

        const sessionNotes = card.sessionNotes
            ? `<div class="card-meta"><span>📝 Session notes</span></div>`
            : '';

        cardEl.innerHTML = `
            <div class="card-priority ${card.priority}"></div>
            <div class="card-title">${this.escapeHtml(card.title)}</div>
            ${description}
            ${tags}
            ${sessionNotes}
            ${fileRefs}
            <div class="card-meta">
                <span>${this.formatDate(card.created)}</span>
                <div class="card-actions">
                    <button onclick="kanban.editCard('${card.id}', '${columnId}')">Edit</button>
                    <button onclick="kanban.deleteCard('${card.id}', '${columnId}')">Delete</button>
                </div>
            </div>
        `;

        this.setupDragEvents(cardEl);
        container.appendChild(cardEl);
    }

    // Setup drag events for a card
    setupDragEvents(cardEl) {
        cardEl.addEventListener('dragstart', (e) => {
            cardEl.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', cardEl.innerHTML);
        });

        cardEl.addEventListener('dragend', (e) => {
            cardEl.classList.remove('dragging');
        });
    }

    // Setup drop zone for a column
    setupDropZone(container, columnId) {
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';

            const afterElement = this.getDragAfterElement(container, e.clientY);
            const dragging = document.querySelector('.dragging');

            if (afterElement == null) {
                container.appendChild(dragging);
            } else {
                container.insertBefore(dragging, afterElement);
            }
        });

        container.addEventListener('dragenter', (e) => {
            e.preventDefault();
            container.classList.add('drag-over');
        });

        container.addEventListener('dragleave', (e) => {
            if (e.target === container) {
                container.classList.remove('drag-over');
            }
        });

        container.addEventListener('drop', (e) => {
            e.preventDefault();
            container.classList.remove('drag-over');

            const dragging = document.querySelector('.dragging');
            if (dragging) {
                const cardId = dragging.dataset.cardId;
                const oldColumnId = dragging.dataset.columnId;
                this.moveCard(cardId, oldColumnId, columnId);
            }
        });
    }

    // Get element after which to insert the dragging card
    getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.card:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Move a card between columns
    moveCard(cardId, oldColumnId, newColumnId) {
        const board = this.getCurrentBoard();
        if (!board) return;

        const oldColumn = board.columns.find(c => c.id === oldColumnId);
        const newColumn = board.columns.find(c => c.id === newColumnId);

        if (!oldColumn || !newColumn) return;

        const cardIndex = oldColumn.cards.findIndex(c => c.id === cardId);
        if (cardIndex === -1) return;

        const card = oldColumn.cards.splice(cardIndex, 1)[0];
        card.modified = this.getTimestamp();
        newColumn.cards.push(card);

        this.saveToStorage();
        this.renderBoard(board);
    }

    // Apply search and filter
    applyFilters() {
        const searchTerm = document.getElementById('searchCards').value.toLowerCase();
        const priorityFilter = document.getElementById('filterPriority').value;
        const tagsFilter = document.getElementById('filterTags').value
            .split(',')
            .map(t => t.trim().toLowerCase())
            .filter(t => t);

        document.querySelectorAll('.card').forEach(cardEl => {
            const cardId = cardEl.dataset.cardId;
            const columnId = cardEl.dataset.columnId;
            const card = this.getCard(cardId, columnId);

            if (!card) return;

            let visible = true;

            // Search filter
            if (searchTerm) {
                const searchableText = [
                    card.title,
                    card.description,
                    ...(card.tags || []),
                    card.sessionNotes
                ].join(' ').toLowerCase();

                visible = visible && searchableText.includes(searchTerm);
            }

            // Priority filter
            if (priorityFilter) {
                visible = visible && card.priority === priorityFilter;
            }

            // Tags filter
            if (tagsFilter.length > 0) {
                const cardTags = (card.tags || []).map(t => t.toLowerCase());
                visible = visible && tagsFilter.some(tag => cardTags.includes(tag));
            }

            cardEl.style.display = visible ? 'block' : 'none';
        });
    }

    // Get current board
    getCurrentBoard() {
        return this.boards.find(b => b.id === this.currentBoardId);
    }

    // Get a specific card
    getCard(cardId, columnId) {
        const board = this.getCurrentBoard();
        if (!board) return null;

        const column = board.columns.find(c => c.id === columnId);
        if (!column) return null;

        return column.cards.find(c => c.id === cardId);
    }

    // Board Modal
    openBoardModal(isEdit = false) {
        const modal = document.getElementById('boardModal');
        const title = document.getElementById('boardModalTitle');
        const nameInput = document.getElementById('boardNameInput');
        const descInput = document.getElementById('boardDescInput');

        if (isEdit) {
            const board = this.getCurrentBoard();
            if (!board) return;

            title.textContent = 'Edit Board';
            nameInput.value = board.name;
            descInput.value = board.description || '';
        } else {
            title.textContent = 'Create New Board';
            nameInput.value = '';
            descInput.value = '';
        }

        modal.classList.add('active');
        nameInput.focus();
    }

    saveBoardForm(e) {
        e.preventDefault();

        const name = document.getElementById('boardNameInput').value.trim();
        const description = document.getElementById('boardDescInput').value.trim();

        if (!name) return;

        const isEdit = document.getElementById('boardModalTitle').textContent === 'Edit Board';

        if (isEdit) {
            const board = this.getCurrentBoard();
            if (board) {
                board.name = name;
                board.description = description;
                board.modified = this.getTimestamp();
            }
        } else {
            const newBoard = {
                id: this.generateId(),
                name: name,
                description: description,
                created: this.getTimestamp(),
                modified: this.getTimestamp(),
                sessionNotes: '',
                columns: [
                    { id: this.generateId(), name: 'Backlog', order: 0, cards: [] },
                    { id: this.generateId(), name: 'To Do', order: 1, cards: [] },
                    { id: this.generateId(), name: 'In Progress', order: 2, cards: [] },
                    { id: this.generateId(), name: 'Done', order: 3, cards: [] }
                ]
            };

            this.boards.push(newBoard);
            this.currentBoardId = newBoard.id;
            this.hideEmptyState();
        }

        this.saveToStorage();
        this.renderBoardSelector();
        this.renderBoard(this.getCurrentBoard());
        this.closeModal('boardModal');
    }

    deleteBoard() {
        if (!this.currentBoardId) return;

        const board = this.getCurrentBoard();
        if (!board) return;

        if (!confirm(`Are you sure you want to delete "${board.name}"? This cannot be undone.`)) {
            return;
        }

        this.boards = this.boards.filter(b => b.id !== this.currentBoardId);
        this.currentBoardId = null;

        this.saveToStorage();
        this.renderBoardSelector();

        if (this.boards.length === 0) {
            this.showEmptyState();
        } else {
            this.switchBoard(this.boards[0].id);
        }
    }

    // Column Modal
    openColumnModal(columnId = null) {
        const modal = document.getElementById('columnModal');
        const title = document.getElementById('columnModalTitle');
        const nameInput = document.getElementById('columnNameInput');

        if (columnId) {
            const board = this.getCurrentBoard();
            const column = board.columns.find(c => c.id === columnId);
            if (!column) return;

            title.textContent = 'Edit Column';
            nameInput.value = column.name;
            this.editingColumnId = columnId;
        } else {
            title.textContent = 'Add Column';
            nameInput.value = '';
            this.editingColumnId = null;
        }

        modal.classList.add('active');
        nameInput.focus();
    }

    editColumn(columnId) {
        this.openColumnModal(columnId);
    }

    saveColumnForm(e) {
        e.preventDefault();

        const name = document.getElementById('columnNameInput').value.trim();
        if (!name) return;

        const board = this.getCurrentBoard();
        if (!board) return;

        if (this.editingColumnId) {
            const column = board.columns.find(c => c.id === this.editingColumnId);
            if (column) {
                column.name = name;
            }
        } else {
            const newColumn = {
                id: this.generateId(),
                name: name,
                order: board.columns.length,
                cards: []
            };
            board.columns.push(newColumn);
        }

        board.modified = this.getTimestamp();
        this.saveToStorage();
        this.renderBoard(board);
        this.closeModal('columnModal');
    }

    deleteColumn(columnId) {
        const board = this.getCurrentBoard();
        if (!board) return;

        const column = board.columns.find(c => c.id === columnId);
        if (!column) return;

        if (column.cards.length > 0) {
            if (!confirm(`Column "${column.name}" has ${column.cards.length} card(s). Delete anyway?`)) {
                return;
            }
        }

        board.columns = board.columns.filter(c => c.id !== columnId);
        board.modified = this.getTimestamp();

        this.saveToStorage();
        this.renderBoard(board);
    }

    // Card Modal
    openCardModal(columnId, cardId = null) {
        const modal = document.getElementById('cardModal');
        const title = document.getElementById('cardModalTitle');

        this.editingCardColumnId = columnId;
        this.editingCardId = cardId;

        if (cardId) {
            const card = this.getCard(cardId, columnId);
            if (!card) return;

            title.textContent = 'Edit Card';
            document.getElementById('cardTitleInput').value = card.title;
            document.getElementById('cardDescInput').value = card.description || '';
            document.getElementById('cardPriorityInput').value = card.priority;
            document.getElementById('cardTagsInput').value = (card.tags || []).join(', ');
            document.getElementById('cardSessionNotesInput').value = card.sessionNotes || '';
            document.getElementById('cardFileRefsInput').value = (card.fileRefs || []).join(', ');
        } else {
            title.textContent = 'Create Card';
            document.getElementById('cardTitleInput').value = '';
            document.getElementById('cardDescInput').value = '';
            document.getElementById('cardPriorityInput').value = 'medium';
            document.getElementById('cardTagsInput').value = '';
            document.getElementById('cardSessionNotesInput').value = '';
            document.getElementById('cardFileRefsInput').value = '';
        }

        modal.classList.add('active');
        document.getElementById('cardTitleInput').focus();
    }

    editCard(cardId, columnId) {
        this.openCardModal(columnId, cardId);
    }

    saveCardForm(e) {
        e.preventDefault();

        const title = document.getElementById('cardTitleInput').value.trim();
        if (!title) return;

        const description = document.getElementById('cardDescInput').value.trim();
        const priority = document.getElementById('cardPriorityInput').value;
        const tags = document.getElementById('cardTagsInput').value
            .split(',')
            .map(t => t.trim())
            .filter(t => t);
        const sessionNotes = document.getElementById('cardSessionNotesInput').value.trim();
        const fileRefs = document.getElementById('cardFileRefsInput').value
            .split(',')
            .map(f => f.trim())
            .filter(f => f);

        const board = this.getCurrentBoard();
        if (!board) return;

        const column = board.columns.find(c => c.id === this.editingCardColumnId);
        if (!column) return;

        if (this.editingCardId) {
            const card = column.cards.find(c => c.id === this.editingCardId);
            if (card) {
                card.title = title;
                card.description = description;
                card.priority = priority;
                card.tags = tags;
                card.sessionNotes = sessionNotes;
                card.fileRefs = fileRefs;
                card.modified = this.getTimestamp();
            }
        } else {
            const newCard = {
                id: this.generateId(),
                title: title,
                description: description,
                priority: priority,
                tags: tags,
                sessionNotes: sessionNotes,
                fileRefs: fileRefs,
                created: this.getTimestamp(),
                modified: this.getTimestamp()
            };
            column.cards.push(newCard);
        }

        board.modified = this.getTimestamp();
        this.saveToStorage();
        this.renderBoard(board);
        this.closeModal('cardModal');
    }

    deleteCard(cardId, columnId) {
        const board = this.getCurrentBoard();
        if (!board) return;

        const column = board.columns.find(c => c.id === columnId);
        if (!column) return;

        column.cards = column.cards.filter(c => c.id !== cardId);
        board.modified = this.getTimestamp();

        this.saveToStorage();
        this.renderBoard(board);
    }

    // Session context
    saveSessionContext() {
        const board = this.getCurrentBoard();
        if (!board) return;

        board.sessionNotes = document.getElementById('sessionNotes').value.trim();
        board.modified = this.getTimestamp();

        this.saveToStorage();

        // Visual feedback
        const btn = document.getElementById('saveContextBtn');
        const originalText = btn.textContent;
        btn.textContent = 'Saved!';
        btn.style.background = 'var(--success-color)';

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    }

    // Export board
    exportBoard() {
        const board = this.getCurrentBoard();
        if (!board) return;

        const dataStr = JSON.stringify(board, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${board.name.replace(/\s+/g, '_')}_${Date.now()}.json`;
        link.click();

        URL.revokeObjectURL(url);
    }

    // Import board
    importBoard(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const board = JSON.parse(e.target.result);

                // Validate board structure
                if (!board.name || !board.columns || !Array.isArray(board.columns)) {
                    throw new Error('Invalid board structure');
                }

                // Generate new ID to avoid conflicts
                board.id = this.generateId();
                board.imported = this.getTimestamp();

                this.boards.push(board);
                this.currentBoardId = board.id;

                this.saveToStorage();
                this.renderBoardSelector();
                this.renderBoard(board);
                this.hideEmptyState();

                alert(`Board "${board.name}" imported successfully!`);
            } catch (error) {
                alert('Error importing board: Invalid file format');
                console.error('Import error:', error);
            }
        };

        reader.readAsText(file);
        event.target.value = ''; // Reset file input
    }

    // Close modal
    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    // Utility: Format date
    formatDate(isoString) {
        const date = new Date(isoString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;

        return date.toLocaleDateString();
    }

    // Utility: Escape HTML
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the kanban board
const kanban = new KanbanBoard();
