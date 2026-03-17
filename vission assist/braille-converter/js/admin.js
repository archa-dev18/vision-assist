// Admin Panel Script

const ADMIN_PASSWORD = 'admin123'; // Change this in production!

let isAdminLoggedIn = false;
let customMappings = {};

// Check if admin is logged in on page load
document.addEventListener('DOMContentLoaded', function () {
    loadCustomMappings();
    loadStatistics();
    checkAdminSession();

    // Add event listeners
    document.getElementById('confidenceLevel').addEventListener('input', function () {
        document.getElementById('confidenceValue').textContent = this.value;
    });
});

// Check if admin session exists
function checkAdminSession() {
    const sessionLogin = sessionStorage.getItem('adminLoggedIn');
    if (sessionLogin === 'true') {
        isAdminLoggedIn = true;
        showAdminDashboard();
    }
}

// Admin Login
function adminLogin() {
    const password = document.getElementById('adminPassword').value;
    const errorMsg = document.getElementById('loginError');

    if (password === ADMIN_PASSWORD) {
        isAdminLoggedIn = true;
        sessionStorage.setItem('adminLoggedIn', 'true');
        document.getElementById('adminPassword').value = '';
        errorMsg.textContent = '';
        errorMsg.classList.remove('show');
        showAdminDashboard();
    } else {
        errorMsg.textContent = 'Invalid password!';
        errorMsg.classList.add('show');
    }
}

// Admin Logout
function adminLogout() {
    isAdminLoggedIn = false;
    sessionStorage.removeItem('adminLoggedIn');
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('adminDashboard').style.display = 'none';
    document.getElementById('adminPassword').value = '';
}

// Show admin dashboard
function showAdminDashboard() {
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    loadSettings();
}

// Update settings
function updateSettings() {
    converter.settings.grade = parseInt(document.getElementById('gradeSelect').value);
    converter.settings.includePunctuation = document.getElementById('punctuationCheck').checked;
    converter.settings.showCapitals = document.getElementById('capitalsCheck').checked;
    converter.settings.confidence = parseFloat(document.getElementById('confidenceLevel').value);
    converter.settings.voiceTimeout = parseInt(document.getElementById('voiceTimeout').value);

    converter.saveSettings();
    alert('Settings updated successfully!');
}

// Update languages
function updateLanguages() {
    const checks = document.querySelectorAll('.language-check');
    const languages = [];
    checks.forEach(check => {
        if (check.checked) {
            languages.push(check.value);
        }
    });
    localStorage.setItem('enabledLanguages', JSON.stringify(languages));
    alert('Language settings updated!');
}

// Load settings into form
function loadSettings() {
    document.getElementById('gradeSelect').value = converter.settings.grade;
    document.getElementById('punctuationCheck').checked = converter.settings.includePunctuation;
    document.getElementById('capitalsCheck').checked = converter.settings.showCapitals;
    document.getElementById('confidenceLevel').value = converter.settings.confidence;
    document.getElementById('confidenceValue').textContent = converter.settings.confidence;
    document.getElementById('voiceTimeout').value = converter.settings.voiceTimeout;
}

// Show/Hide Mapping Editor
function showMappingEditor() {
    const editor = document.getElementById('mappingEditor');
    if (editor.style.display === 'none') {
        editor.style.display = 'block';
        loadMappingTable();
    } else {
        editor.style.display = 'none';
    }
}

// Load mapping table
function loadMappingTable() {
    const tbody = document.getElementById('mappingTableBody');
    tbody.innerHTML = '';

    // Load default mappings (from first 10 entries)
    const mappings = converter.englishGrade1Map;
    let count = 0;

    for (const [char, braille] of Object.entries(mappings)) {
        if (count >= 15) break;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="text" value="${escapeHtml(char)}" readonly style="background: #f0f0f0;"></td>
            <td><input type="text" class="braille-input" value="${escapeHtml(braille)}"></td>
            <td><button onclick="deleteMapping(this)" class="btn btn-danger" style="padding: 0.4rem 0.8rem;">Delete</button></td>
        `;
        tbody.appendChild(row);
        count++;
    }

    // Add custom mappings
    if (customMappings) {
        for (const [char, braille] of Object.entries(customMappings)) {
            if (count >= 20) break;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><input type="text" value="${escapeHtml(char)}"></td>
                <td><input type="text" class="braille-input" value="${escapeHtml(braille)}"></td>
                <td><button onclick="deleteMapping(this)" class="btn btn-danger" style="padding: 0.4rem 0.8rem;">Delete</button></td>
            `;
            tbody.appendChild(row);
            count++;
        }
    }
}

// Add new mapping
function addNewMapping() {
    const tbody = document.getElementById('mappingTableBody');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><input type="text" placeholder="Character"></td>
        <td><input type="text" class="braille-input" placeholder="Braille"></td>
        <td><button onclick="deleteMapping(this)" class="btn btn-danger" style="padding: 0.4rem 0.8rem;">Delete</button></td>
    `;
    tbody.appendChild(row);
}

// Delete mapping row
function deleteMapping(button) {
    button.parentElement.parentElement.remove();
}

// Save mappings
function saveMapping() {
    const rows = document.querySelectorAll('.mapping-table tr');
    customMappings = {};

    rows.forEach((row, index) => {
        if (index === 0) return; // Skip header
        const inputs = row.querySelectorAll('input');
        if (inputs[0].value && inputs[1].value) {
            customMappings[inputs[0].value] = inputs[1].value;
        }
    });

    localStorage.setItem('customBrailleMappings', JSON.stringify(customMappings));
    alert('Mappings saved successfully!');
}

// Load custom mappings
function loadCustomMappings() {
    const saved = localStorage.getItem('customBrailleMappings');
    if (saved) {
        customMappings = JSON.parse(saved);
    }
}

// Load and display statistics
function loadStatistics() {
    const stats = converter.getStatistics();
    document.getElementById('totalConversions').textContent = stats.totalConversions;
    document.getElementById('textConversions').textContent = stats.textConversions;
    document.getElementById('voiceConversions').textContent = stats.voiceConversions;
    document.getElementById('scanConversions').textContent = stats.scanConversions;
}

// Export statistics
function exportStats() {
    const stats = converter.getStatistics();
    const csvContent = `
Statistics Export - ${new Date().toLocaleString()}
======================================
Total Conversions: ${stats.totalConversions}
Text Conversions: ${stats.textConversions}
Voice Conversions: ${stats.voiceConversions}
Scan Conversions: ${stats.scanConversions}
======================================
    `.trim();

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(csvContent));
    element.setAttribute('download', `braille-stats-${new Date().toISOString().slice(0, 10)}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    alert('Statistics exported successfully!');
}

// Clear statistics
function clearStats() {
    if (confirm('Are you sure you want to clear all statistics?')) {
        converter.clearStatistics();
        loadStatistics();
        alert('Statistics cleared!');
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
