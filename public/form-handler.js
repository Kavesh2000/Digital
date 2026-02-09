// Form handling and validation
const API_URL = 'http://localhost:3000/api';

// Validation rules
const validationRules = {
    fullName: {
        required: true,
        pattern: /^[a-zA-Z\s]{3,50}$/,
        message: 'Full name must contain only letters and be 3-50 characters long'
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please enter a valid email address'
    },
    phone: {
        required: true,
        pattern: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
        message: 'Please enter a valid phone number'
    },
    dob: {
        required: true,
        validator: (value) => {
            const age = new Date().getFullYear() - new Date(value).getFullYear();
            return age >= 18;
        },
        message: 'You must be at least 18 years old'
    },
    accountType: {
        required: true,
        message: 'Please select an account type'
    },
    idType: {
        required: true,
        message: 'Please select an ID type'
    },
    idNumber: {
        required: true,
        pattern: /^[a-zA-Z0-9]{5,20}$/,
        message: 'Please enter a valid ID number'
    },
    loanType: {
        required: true,
        message: 'Please select a loan type'
    },
    loanAmount: {
        required: true,
        validator: (value) => value > 0,
        message: 'Loan amount must be greater than 0'
    },
    loanTerm: {
        required: true,
        validator: (value) => value >= 6 && value <= 360,
        message: 'Loan term must be between 6 and 360 months'
    },
    monthlyIncome: {
        required: true,
        validator: (value) => value > 0,
        message: 'Monthly income must be greater than 0'
    },
    creditScore: {
        required: true,
        validator: (value) => value >= 300 && value <= 850,
        message: 'Credit score must be between 300 and 850'
    }
};

// Validate field
function validateField(fieldName, value) {
    const rules = validationRules[fieldName];
    if (!rules) return true;

    if (rules.required && !value) {
        return false;
    }

    if (rules.pattern && value && !rules.pattern.test(value)) {
        return false;
    }

    if (rules.validator && value && !rules.validator(value)) {
        return false;
    }

    return true;
}

// Get error message
function getErrorMessage(fieldName) {
    return validationRules[fieldName]?.message || 'Invalid input';
}

// Handle form submission
async function submitForm(formId, endpoint) {
    const form = document.getElementById(formId);
    const statusMessage = form.querySelector('#statusMessage');

    // Prevent default submission
    event.preventDefault();

    // Reset status message
    statusMessage.style.display = 'none';

    // Validate all fields
    const formData = new FormData(form);
    let isValid = true;
    const errors = {};

    for (let [fieldName, value] of formData.entries()) {
        const isFieldValid = validateField(fieldName, value);
        if (!isFieldValid) {
            isValid = false;
            errors[fieldName] = getErrorMessage(fieldName);
        }
    }

    // Display validation errors
    if (!isValid) {
        form.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
            const input = group.querySelector('input, select, textarea');
            if (input && errors[input.name]) {
                group.classList.add('error');
                const errorSpan = group.querySelector('.error-message');
                if (errorSpan) {
                    errorSpan.textContent = errors[input.name];
                }
            }
        });

        statusMessage.className = 'status-message error';
        statusMessage.textContent = 'Please fix the errors above.';
        statusMessage.style.display = 'block';
        return;
    }

    // Clear previous errors
    form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });

    // Show loading message
    statusMessage.className = 'status-message loading';
    statusMessage.textContent = 'Submitting your application...';
    statusMessage.style.display = 'block';

    try {
        // Prepare form data
        const submitData = Object.fromEntries(formData);

        // Submit form
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(submitData)
        });

        const result = await response.json();

        if (response.ok) {
            // Success
            statusMessage.className = 'status-message success';
            statusMessage.textContent = result.message || 'Application submitted successfully! We will review your application and contact you soon.';
            statusMessage.style.display = 'block';
            form.reset();
            
            // Scroll to message
            statusMessage.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Error
            statusMessage.className = 'status-message error';
            statusMessage.textContent = result.message || 'An error occurred while submitting your application. Please try again.';
            statusMessage.style.display = 'block';
        }
    } catch (error) {
        console.error('Error:', error);
        statusMessage.className = 'status-message error';
        statusMessage.textContent = 'An error occurred while submitting your application. Please try again later.';
        statusMessage.style.display = 'block';
    }
}

// Real-time field validation
function setupFieldValidation(form) {
    form.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('blur', function() {
            const isValid = validateField(this.name, this.value);
            const formGroup = this.closest('.form-group');
            
            if (!isValid && this.value) {
                formGroup.classList.add('error');
                const errorSpan = formGroup.querySelector('.error-message');
                if (errorSpan) {
                    errorSpan.textContent = getErrorMessage(this.name);
                }
            } else {
                formGroup.classList.remove('error');
            }
        });
    });
}

// Initialize forms when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Account opening form
    const accountForm = document.getElementById('accountForm');
    if (accountForm) {
        setupFieldValidation(accountForm);
        accountForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm('accountForm', '/submit-account');
        });
        // Setup selfie capture support if elements exist
        setupSelfie && setupSelfie(accountForm);
        setupLocation && setupLocation(accountForm);
    }

    // Loan request form
    const loanForm = document.getElementById('loanForm');
    if (loanForm) {
        setupFieldValidation(loanForm);
        loanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm('loanForm', '/submit-loan');
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        setupFieldValidation(contactForm);
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm('contactForm', '/submit-contact');
        });
    }
    // Initialize bank map (if present)
    setupBankMap && setupBankMap();
});

// Selfie capture helpers
function setupSelfie(form) {
    const openBtn = document.getElementById('openCameraBtn');
    const captureBtn = document.getElementById('captureSelfieBtn');
    const video = document.getElementById('selfieVideo');
    const preview = document.getElementById('selfiePreview');
    const selfieInput = document.getElementById('selfieData');
    const fileInput = document.getElementById('selfieFileInput');
    let stream = null;

    if (!openBtn && !fileInput) return;

    openBtn && openBtn.addEventListener('click', async () => {
        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                alert('Camera access is not supported by your browser. Please upload a photo instead.');
                return;
            }
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            video.srcObject = stream;
            video.style.display = 'block';
            captureBtn.style.display = 'inline-block';
        } catch (err) {
            console.error('Camera error', err);
            alert('Unable to access camera. Please allow camera permission or upload a photo.');
        }
    });

    captureBtn && captureBtn.addEventListener('click', () => {
        if (!video) return;
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 240;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        preview.src = dataUrl;
        preview.style.display = 'block';
        selfieInput.value = dataUrl;
        // stop camera
        if (stream) {
            stream.getTracks().forEach(t => t.stop());
            stream = null;
        }
        video.style.display = 'none';
        captureBtn.style.display = 'none';
    });

    fileInput && fileInput.addEventListener('change', function () {
        const file = this.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (e) {
            preview.src = e.target.result;
            preview.style.display = 'block';
            selfieInput.value = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// Initialize Leaflet map for bank location
function setupBankMap() {
    const mapEl = document.getElementById('bankMap');
    if (!mapEl || typeof L === 'undefined') return;

    // Coordinates: Nairobi, Kenya (default branch location)
    const lat = -1.286389;
    const lon = 36.817223;
    const zoom = 13;

    try {
        const map = L.map(mapEl).setView([lat, lon], zoom);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        const marker = L.marker([lat, lon]).addTo(map);
        marker.bindPopup('<b>Onit Microfinance Bank</b><br>12 Onit Plaza, Nairobi, Kenya').openPopup();
    } catch (err) {
        console.error('Failed to initialize bank map', err);
    }
}

// Location helpers
function setupLocation(form) {
    const btn = document.getElementById('getLocationBtn');
    const display = document.getElementById('locationDisplay');
    const latInput = document.getElementById('latitude');
    const lonInput = document.getElementById('longitude');
    const accInput = document.getElementById('locationAccuracy');
    const tsInput = document.getElementById('locationTimestamp');

    if (!btn) return;

    btn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser.');
            return;
        }
        btn.disabled = true;
        btn.textContent = 'Locating...';

        navigator.geolocation.getCurrentPosition((pos) => {
            const { latitude, longitude, accuracy } = pos.coords;
            const ts = pos.timestamp;
            latInput.value = latitude;
            lonInput.value = longitude;
            accInput.value = accuracy;
            tsInput.value = new Date(ts).toISOString();
            display.textContent = `Lat: ${latitude.toFixed(6)}, Lon: ${longitude.toFixed(6)} (±${Math.round(accuracy)}m)`;
            btn.textContent = 'Location Captured';
        }, (err) => {
            console.error('Geolocation error', err);
            alert('Unable to get location: ' + err.message);
            btn.disabled = false;
            btn.textContent = 'Get Current Location';
        }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
    });
}
