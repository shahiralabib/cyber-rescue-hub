// Mobile menu toggle
function toggleMenu() {
    const menu = document.querySelector('nav ul');
    menu.style.display = menu.style.display === 'none' ? 'flex' : 'none';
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

    // Form submission simulation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (this.id === 'incident-form') {
                e.preventDefault();
                // Store form data in session
                sessionStorage.setItem('incident', JSON.stringify({
                    type: form.querySelector('[name="incident_type"]').value,
                    description: form.querySelector('[name="description"]').value
                }));
                window.location.href = 'upload_evidence.html';
            } else if (this.id === 'upload-form') {
                e.preventDefault();
                sessionStorage.setItem('evidence', JSON.stringify({
                    uploaded: true,
                    timestamp: new Date().toISOString()
                }));
                window.location.href = 'track_status.html';
            } else if (this.id === 'search-form') {
                e.preventDefault();
                const reportId = form.querySelector('[name="report_id"]').value;
                sessionStorage.setItem('reportId', reportId);
                window.location.href = 'confirmation.html';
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

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
