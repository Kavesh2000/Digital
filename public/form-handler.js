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
});
