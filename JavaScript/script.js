const storage = 'productsData';

const form = document.getElementById('productForm');
const tableBody = document.getElementById('productTableBody');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('form-title');
const noProductsMsg = document.getElementById('noProductsMsg');

// --- C: Create & U:Update ---
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);

    let products = getProductsFromStorage();

    if (id) {
        // U: Update Logic
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = { id: parseInt(id), name, price };
            saveProductsToStorage(products);
            resetForm();
            readItems();
        }
    } else {
        // C: Create Logic
        const newProduct = {
            id: Date.now(), 
            name,
            price
        };
        products.push(newProduct);
        saveProductsToStorage(products);
        form.reset(); 
        readItems();
    }
});

// --- R: Read (Display) ---
function readItems() {
    const products = getProductsFromStorage();
    tableBody.innerHTML = ''; 

    if (products.length === 0) {
        noProductsMsg.style.display = 'block';
        return;
    }
    noProductsMsg.style.display = 'none';

    products.forEach(product => {
        const row = tableBody.insertRow();
        
        row.innerHTML = `
            <td>${product.name}</td>
            <td>Only ${product.price.toFixed(2)}</td>
            <td>
                <button class="btn btn-sm btn-info me-2 py-2 px-3 fs-6" onclick="editItem(${product.id})">Edit</button>
                <button class="btn btn-sm btn-danger p-2 fs-6" onclick="deleteItem(${product.id})">Delete</button>
            </td>
        `;
    });
}

function editItem(id) {
    const products = getProductsFromStorage();
    const product = products.find(p => p.id === id);

    if (product) {
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;

        formTitle.textContent = 'Edit Product';
        submitBtn.textContent = 'Save Changes';
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-info');
        cancelBtn.style.display = 'inline-block';
       
        // for reach to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// --- D: Delete ---
window.deleteItem = function(id) { 
    if (confirm('Are you sure you want to delete this product?')) {
        let products = getProductsFromStorage();

        products = products.filter(p => p.id !== id);
        saveProductsToStorage(products);
        
        readItems();
        
        if (parseInt(document.getElementById('productId').value) === id) {
            resetForm();
        }
    }
}

document.addEventListener('DOMContentLoaded', readItems);

function getProductsFromStorage() {
    const productsJSON = localStorage.getItem(storage);
    // Return the array, or an empty array if nothing is stored
    return productsJSON ? JSON.parse(productsJSON) : [];
}

function saveProductsToStorage(products) {
    localStorage.setItem(storage, JSON.stringify(products));
}

function resetForm() {
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';

    formTitle.textContent = 'Add New Product';
    submitBtn.textContent = 'Create Product';
    submitBtn.classList.remove('btn-info');
    submitBtn.classList.add('btn-success');
    cancelBtn.style.display = 'none';
}

cancelBtn.addEventListener('click', resetForm);
