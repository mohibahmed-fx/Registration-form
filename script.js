const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const summarySection = document.getElementById('summarySection');
const summaryContent = document.getElementById('summaryContent');

// Validation state
const validationState = {
    firstName: false,
    lastName: false,
    surname: false,
    email: false,
    password: false,
    confirmPassword: false,
    gender: false,
    country: false,
    terms: false
};

// Validation functions
function validateFirstName(value) {
    return value.trim().length >= 5;
}

function validateEmail(value) {
    return value.includes('@') && value.trim().length > 0;
}

function validatePassword(value) {
    const hasUppercase = /[A-Z]/.test(value);
    const hasMinLength = value.length >= 8;
    return hasUppercase && hasMinLength;
}

function validateConfirmPassword(password, confirmPassword) {
    return password === confirmPassword && confirmPassword.length > 0;
}

function validateGender() {
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    return Array.from(genderInputs).some(input => input.checked);
}

function validateCountry(value) {
    return value !== '' && value !== 'Select a country';
}

function validateTerms() {
    return document.getElementById('terms').checked;
}

// Show error message using DOM methods
function showError(element, message) {
    removeError(element);
    
    const errorDiv = document.createElement('div');
    errorDiv.classList.add('error-message');
    errorDiv.textContent = message;
    
    element.parentElement.appendChild(errorDiv);
    element.classList.add('invalid');
    element.classList.remove('valid');
}

// Remove error message
function removeError(element) {
    const errorMsg = element.parentElement.querySelector('.error-message');
    if (errorMsg) {
        element.parentElement.removeChild(errorMsg);
    }
    element.classList.remove('invalid');
}

// Mark field as valid
function markValid(element) {
    removeError(element);
    element.classList.add('valid');
}

// Check if all fields are valid and update submit button
function updateSubmitButton() {
    const allValid = Object.values(validationState).every(value => value === true);
    submitBtn.disabled = !allValid;
}

// First Name validation
document.getElementById('firstName').addEventListener('input', function(e) {
    const value = e.target.value;
    if (value.length === 0) {
        removeError(e.target);
        validationState.firstName = false;
    } else if (validateFirstName(value)) {
        markValid(e.target);
        validationState.firstName = true;
    } else {
        showError(e.target, 'First name must be at least 5 characters');
        validationState.firstName = false;
    }
    updateSubmitButton();
});

// Last Name validation
document.getElementById('lastName').addEventListener('input', function(e) {
    const value = e.target.value;
    if (value.length === 0) {
        removeError(e.target);
        validationState.lastName = false;
    } else if (validateFirstName(value)) {
        markValid(e.target);
        validationState.lastName = true;
    } else {
        showError(e.target, 'Last name must be at least 5 characters');
        validationState.lastName = false;
    }
    updateSubmitButton();
});

// Surname validation
document.getElementById('surname').addEventListener('input', function(e) {
    const value = e.target.value;
    if (value.length === 0) {
        removeError(e.target);
        validationState.surname = false;
    } else if (validateFirstName(value)) {
        markValid(e.target);
        validationState.surname = true;
    } else {
        showError(e.target, 'Surname must be at least 5 characters');
        validationState.surname = false;
    }
    updateSubmitButton();
});

// Email validation
document.getElementById('email').addEventListener('input', function(e) {
    const value = e.target.value;
    if (value.length === 0) {
        removeError(e.target);
        validationState.email = false;
    } else if (validateEmail(value)) {
        markValid(e.target);
        validationState.email = true;
    } else {
        showError(e.target, 'Email must contain "@"');
        validationState.email = false;
    }
    updateSubmitButton();
});

// Password validation
document.getElementById('password').addEventListener('input', function(e) {
    const value = e.target.value;
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (value.length === 0) {
        removeError(e.target);
        validationState.password = false;
    } else if (validatePassword(value)) {
        markValid(e.target);
        validationState.password = true;
    } else {
        showError(e.target, 'Password must be 8+ characters with one uppercase letter');
        validationState.password = false;
    }
    
    // Revalidate confirm password if it has content
    if (confirmPassword.value.length > 0) {
        confirmPassword.dispatchEvent(new Event('input'));
    }
    
    updateSubmitButton();
});

// Confirm Password validation
document.getElementById('confirmPassword').addEventListener('input', function(e) {
    const password = document.getElementById('password').value;
    const value = e.target.value;
    
    if (value.length === 0) {
        removeError(e.target);
        validationState.confirmPassword = false;
    } else if (validateConfirmPassword(password, value)) {
        markValid(e.target);
        validationState.confirmPassword = true;
    } else {
        showError(e.target, 'Passwords do not match');
        validationState.confirmPassword = false;
    }
    updateSubmitButton();
});

// Gender validation
const genderInputs = document.querySelectorAll('input[name="gender"]');
genderInputs.forEach(input => {
    input.addEventListener('change', function() {
        const genderGroup = document.querySelector('.radio-group');
        const existingError = genderGroup.parentElement.querySelector('.error-message');
        
        if (validateGender()) {
            if (existingError) {
                genderGroup.parentElement.removeChild(existingError);
            }
            validationState.gender = true;
        } else {
            validationState.gender = false;
        }
        updateSubmitButton();
    });
});

// Country validation
document.getElementById('country').addEventListener('change', function(e) {
    const value = e.target.value;
    
    if (validateCountry(value)) {
        markValid(e.target);
        validationState.country = true;
    } else {
        showError(e.target, 'Please select a country');
        validationState.country = false;
    }
    updateSubmitButton();
});

// Terms validation
document.getElementById('terms').addEventListener('change', function(e) {
    const checkboxGroup = e.target.parentElement;
    const existingError = checkboxGroup.parentElement.querySelector('.error-message');
    
    if (validateTerms()) {
        if (existingError) {
            checkboxGroup.parentElement.removeChild(existingError);
        }
        validationState.terms = true;
    } else {
        if (!existingError) {
            const errorDiv = document.createElement('div');
            errorDiv.classList.add('error-message');
            errorDiv.textContent = 'You must accept the terms and conditions';
            checkboxGroup.parentElement.appendChild(errorDiv);
        }
        validationState.terms = false;
    }
    updateSubmitButton();
});

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const surname = document.getElementById('surname').value;
    const email = document.getElementById('email').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const country = document.getElementById('country').value;
    
    // Clear previous summary content
    summaryContent.innerHTML = '';
    
    // Create summary items using DOM methods
    const summaryData = [
        { label: 'Name', value: `${firstName} ${lastName} ${surname}` },
        { label: 'Email', value: email },
        { label: 'Country', value: country },
        { label: 'Gender', value: gender }
    ];
    
    summaryData.forEach(item => {
        // Create summary item container
        const summaryItem = document.createElement('div');
        summaryItem.classList.add('summary-item');
        
        // Create label span
        const labelSpan = document.createElement('span');
        labelSpan.classList.add('summary-label');
        labelSpan.textContent = item.label + ':';
        
        // Create value span
        const valueSpan = document.createElement('span');
        valueSpan.classList.add('summary-value');
        valueSpan.textContent = item.value;
        
        // Append spans to summary item
        summaryItem.appendChild(labelSpan);
        summaryItem.appendChild(valueSpan);
        
        // Append summary item to summary content
        summaryContent.appendChild(summaryItem);
    });
    
    // Show summary section
    summarySection.classList.add('show');
    
    // Hide form
    form.style.display = 'none';
});