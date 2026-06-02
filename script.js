const STORAGE_KEY = 'shoppingListItems';
const itemInput = document.getElementById('item-input');
const addButton = document.getElementById('add-button');
const clearButton = document.getElementById('clear-button');
const shoppingList = document.getElementById('shopping-list');
const statusText = document.getElementById('status-text');

let items = [];

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      items = parsed;
    }
  } catch (error) {
    console.warn('Erro ao carregar lista do localStorage:', error);
  }
}

function updateStatus() {
  if (items.length === 0) {
    statusText.textContent = 'Nenhum item adicionado ainda.';
  } else {
    statusText.textContent = `${items.length} item(s) na lista.`;
  }
}

function renderList() {
  shoppingList.innerHTML = '';

  if (items.length === 0) {
    updateStatus();
    return;
  }

  items.forEach((item, index) => {
    const listItem = document.createElement('li');
    const itemLabel = document.createElement('span');
    itemLabel.textContent = item;

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remover';
    removeButton.addEventListener('click', () => {
      items.splice(index, 1);
      saveItems();
      renderList();
    });

    listItem.appendChild(itemLabel);
    listItem.appendChild(removeButton);
    shoppingList.appendChild(listItem);
  });

  updateStatus();
}

function addItem() {
  const value = itemInput.value.trim();
  if (value === '') {
    itemInput.focus();
    return;
  }

  items.push(value);
  itemInput.value = '';
  saveItems();
  renderList();
  itemInput.focus();
}

addButton.addEventListener('click', addItem);
itemInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    addItem();
  }
});

clearButton.addEventListener('click', () => {
  if (!items.length) return;
  if (!confirm('Deseja realmente limpar todos os itens?')) return;
  items = [];
  saveItems();
  renderList();
});

loadItems();
renderList();
