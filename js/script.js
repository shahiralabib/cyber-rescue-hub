// ========== PAGE TRANSITION & LOADING HELPERS ==========
function showLoading() {
    let loading = document.getElementById('pageLoading');
    if (!loading) {
        loading = document.createElement('div');
        loading.id = 'pageLoading';
        loading.className = 'loading';
        loading.innerHTML = '<div class="loading-spinner"></div>';
        document.body.appendChild(loading);
    }
    loading.classList.add('show');
}

function hideLoading() {
    const loading = document.getElementById('pageLoading');
    if (loading) {
        loading.classList.remove('show');
    }
}

// Add loading state to button on click
function addButtonLoadingState(button) {
    if (!button) return;
    button.classList.add('loading');
    button.disabled = true;
}

function removeButtonLoadingState(button) {
    if (!button) return;
    button.classList.remove('loading');
    button.disabled = false;
}

// Smooth page transitions on navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add loading effect to all links that navigate away
    const links = document.querySelectorAll('a[href]:not([href^="#"]):not([href^="javascript"])');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // Don't show loading for external links or actions
            if (href && !href.includes('javascript:') && href !== '#') {
                showLoading();
                // Smooth transition
                setTimeout(() => {
                    // Let the browser handle the navigation
                }, 100);
            }
        });
    });

    // Hide loading when page fully loads
    if (document.readyState === 'loading') {
        document.addEventListener('load', hideLoading);
    } else {
        hideLoading();
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// Mobile menu toggle
function toggleMenu() {
    const menu = document.querySelector('nav ul');
    menu.style.display = menu.style.display === 'none' ? 'flex' : 'none';
}

// User menu toggle
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Logout function
function logout() {
    sessionStorage.removeItem('userSession');
    document.cookie = 'userEmail=; max-age=0; path=/';
    window.location.href = 'login.html';
}

// Initialize user menu
function initializeUserMenu() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    const logoutBtn = document.getElementById('logoutBtn');

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', toggleUserMenu);
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.user-menu-container')) {
                userDropdown.classList.remove('show');
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    // Update user name and email in menu
    const userSession = sessionStorage.getItem('userSession');
    if (userSession) {
        try {
            const user = JSON.parse(userSession);
            const userNameEl = document.querySelector('.user-name');
            const userEmailEl = document.querySelector('.user-email');
            
            if (userNameEl) {
                const displayName = user.name || user.email.split('@')[0];
                userNameEl.textContent = displayName;
            }
            
            if (userEmailEl) {
                userEmailEl.textContent = user.email;
            }
        } catch (e) {
            console.error('Error parsing user session:', e);
        }
    }
}

// Copy to clipboard function
function copyToClipboard() {
    const reportIdElement = document.querySelector('.mock-report-id');
    if (reportIdElement) {
        const reportId = 'CRH-' + reportIdElement.textContent;
        const textarea = document.createElement('textarea');
        textarea.value = reportId;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        
        // Show feedback
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        setTimeout(() => {
            button.textContent = originalText;
        }, 2000);
    }
}

// Update progress indicator
function updateProgress(step) {
    const steps = document.querySelectorAll('.step-number');
    steps.forEach((el, index) => {
        el.classList.remove('active', 'completed');
        if (index < step) {
            el.classList.add('completed');
        } else if (index === step - 1) {
            el.classList.add('active');
        }
    });
}

// Handle file upload
function handleFileUpload(e) {
    const uploadArea = e.currentTarget;
    const files = e.dataTransfer ? e.dataTransfer.files : e.target.files;
    
    uploadArea.classList.remove('drag-over');
    
    if (files.length > 0) {
        const fileList = Array.from(files).map(f => f.name).join(', ');
        const previewArea = document.querySelector('.file-preview');
        
        if (previewArea) {
            previewArea.innerHTML = `<p>✓ Selected: ${fileList}</p>`;
            previewArea.style.display = 'block';
        }
    }
}

// Drag and drop events
document.addEventListener('DOMContentLoaded', function() {
    // Initialize user menu
    initializeUserMenu();
    
    const uploadArea = document.querySelector('.upload-area');
    
    if (uploadArea) {
        uploadArea.addEventListener('dragenter', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });
        
        uploadArea.addEventListener('dragleave', function() {
            this.classList.remove('drag-over');
        });
        
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
        });
        
        uploadArea.addEventListener('drop', handleFileUpload);
        
        // Click to upload
        uploadArea.addEventListener('click', function() {
            const fileInput = this.querySelector('input[type="file"]');
            if (fileInput) fileInput.click();
        });
        
        const fileInput = uploadArea.querySelector('input[type="file"]');
        if (fileInput) {
            fileInput.addEventListener('change', handleFileUpload);
        }
    }

    // Form submission simulation with loading states
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitBtn = this.querySelector('button[type="submit"]');
            
            if (this.id === 'incident-form') {
                e.preventDefault();
                if (submitBtn) addButtonLoadingState(submitBtn);
                
                showLoading();
                // Simulate processing time
                setTimeout(() => {
                    // Store form data in session
                    sessionStorage.setItem('incident', JSON.stringify({
                        type: form.querySelector('[name="incident_type"]').value,
                        description: form.querySelector('[name="description"]').value
                    }));
                    window.location.href = 'upload_evidence.html';
                }, 800);
            } else if (this.id === 'upload-form') {
                e.preventDefault();
                if (submitBtn) addButtonLoadingState(submitBtn);
                
                showLoading();
                setTimeout(() => {
                    sessionStorage.setItem('evidence', JSON.stringify({
                        uploaded: true,
                        timestamp: new Date().toISOString()
                    }));
                    window.location.href = 'track_status.html';
                }, 800);
            } else if (this.id === 'search-form') {
                e.preventDefault();
                if (submitBtn) addButtonLoadingState(submitBtn);
                
                showLoading();
                setTimeout(() => {
                    const reportId = form.querySelector('[name="report_id"]').value;
                    sessionStorage.setItem('reportId', reportId);
                    window.location.href = 'confirmation.html';
                }, 800);
            }
        });
    });

    // Generate mock report ID
    const reportIdElement = document.querySelector('.mock-report-id');
    if (reportIdElement) {
        const mockId = 'CRH-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        reportIdElement.textContent = mockId;
        sessionStorage.setItem('newReportId', mockId);
    }

    // Load stored report ID on confirmation page
    const storedReportId = sessionStorage.getItem('newReportId');
    if (storedReportId && reportIdElement) {
        reportIdElement.textContent = storedReportId;
    }
});

// ========== ENHANCED FORM INTERACTIONS ==========
document.addEventListener('DOMContentLoaded', function() {
    // Add focus animations to form inputs
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
});
