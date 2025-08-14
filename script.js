// API URL
const API_URL = '/api/items';

// State
let items = [];
let editingId = null;

// DOM Elements
const itemForm = document.getElementById('add-item-form') || { addEventListener: () => {} }; // Prevent error if not found
const itemsList = document.getElementById('items-container'); // Ensure this ID exists in index.html
if (!itemsList) {
    console.error('Items container not found in the DOM');
}
const searchInput = document.getElementById('searchInput') || { addEventListener: () => {} }; // Prevent error if not found
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const editModal = document.getElementById('editModal') || { addEventListener: () => {} }; // Prevent error if not found
const editForm = document.getElementById('editForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadItems();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    itemForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', cancelEdit);
    searchInput.addEventListener('input', filterItems);
    editForm.addEventListener('submit', handleEditSubmit);
    
    // Modal close
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === editModal) closeModal();
    });
}

// Load all items
async function loadItems() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        items = data.data;
        displayItems(items);
        updateStats();
    } catch (error) {
        console.error('Error loading items:', error);
        showError('Failed to load items');
    }
}

// Display items
function displayItems(itemsToDisplay) {
    if (itemsToDisplay.length === 0) {
        itemsList.innerHTML = '<div class="no-items">No items found</div>';
        return;
    }

    itemsList.innerHTML = itemsToDisplay.map(item => `
        <div class="item-card">
            <h3>${item.name}</h3>
            <p><strong>Description:</strong> ${item.description}</p>
            <p><strong>Price:</strong> $${item.price.toFixed(2)}</p>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Quantity:</strong> ${item.quantity}</p>
            <p><strong>Status:</strong> ${item.inStock ? 'In Stock' : 'Out of Stock'}</p>
            <div class="item-actions">
                <button class="edit-btn" onclick="editItem('${item._id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="delete-btn" onclick="deleteItem('${item._id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Handle form submit
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        description: document.getElementById('description').value,
        price: parseFloat(document.getElementById('price').value),
        category: document.getElementById('category').value,
        quantity: parseInt(document.getElementById('quantity').value),
        inStock: document.getElementById('inStock').checked // Updated to use checked property
    };

    try {
        const url = editingId ? `${API_URL}/${editingId}` : API_URL;
        const method = editingId ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();
        
        if (result.success) {
            showSuccess(result.message);
            resetForm();
            loadItems();
        } else {
            showError(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Failed to save item');
    }
}

// Edit item
function editItem(id) {
    const item = items.find(item => item._id === id);
    if (!item) return;

    editingId = id;
    
    // Populate form
    document.getElementById('name').value = item.name;
    document.getElementById('description').value = item.description;
    document.getElementById('price').value = item.price;
    document.getElementById('category').value = item.category;
    document.getElementById('quantity').value = item.quantity;
    document.getElementById('inStock').checked = item.inStock; // Updated to use checked property
    
    // Update UI
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Item';
    cancelBtn.style.display = 'inline-block';
}

// Delete item
async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();
        
        if (result.success) {
            showSuccess(result.message);
            loadItems();
        } else {
            showError(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Failed to delete item');
    }
}

// Filter items
function filterItems() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredItems = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm)
    );
    displayItems(filteredItems);
}

// Reset form
function resetForm() {
    itemForm.reset();
    editingId = null;
    submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add Item';
    cancelBtn.style.display = 'none';
}

// Cancel edit
function cancelEdit() {
    resetForm();
}

// Update stats
function updateStats() {
    const totalItems = items.length;
    const totalValue = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('totalItems').textContent = `Total Items: ${totalItems}`;
    document.getElementById('totalValue').textContent = `Total Value: $${totalValue.toFixed(2)}`;
}

// Show success message
function showSuccess(message) {
    showNotification(message, 'success');
}

// Show error message
function showError(message) {
    showNotification(message, 'error');
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Close modal
function closeModal() {
    editModal.style.display = 'none';
}

// Handle edit form submit
async function handleEditSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('editName').value,
        description: document.getElementById('editDescription').value,
        price: parseFloat(document.getElementById('editPrice').value),
        category: document.getElementById('editCategory').value,
        quantity: parseInt(document.getElementById('editQuantity').value),
        inStock: document.getElementById('editInStock').checked // Updated to use checked property
    };

    try {
        const response = await fetch(`${API_URL}/${editingId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();
        
        if (result.success) {
            showSuccess(result.message);
            closeModal();
            loadItems();
        } else {
            showError(result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Failed to update item');
    }
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    }
    
    .notification.success {
        background-color: #28a745;
    }
    
    .notification.error {
        background-color: #dc3545;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .no-items {
        text-align: center;
        padding: 40px;
        color: #666;
        font-size: 1.2rem;
    }
`;
document.head.appendChild(style);
