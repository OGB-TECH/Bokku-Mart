// ========================================
// FORM APPLICATION VALIDATIONS
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    //FORM ELEMENTS 

    const form = document.querySelector("form");

    const resume = document.getElementById("resume");

    const firstName = document.getElementById("first-name");
    const lastName = document.getElementById("last-name");

    const phone = document.getElementById("phone");

    const streetAddress = document.getElementById("street-address");
    const addressLine2 = document.getElementById("address-line-2");

    const city = document.getElementById("city");
    const state = document.getElementById("state");

    const position = document.getElementById("position");
    const email = document.getElementById("email");

    // ========================================
    // ERROR NOTIFICATION ELEMENTS
    // ========================================

    const errorBanner = document.getElementById("form-error-banner");

    const errorCount = document.getElementById("error-count");

    const seeErrorsBtn = document.getElementById("see-errors-btn");

    // Disable browser's defaul validation messages
    form.setAttribute("novalidate", "");

    // ========================================
    // ERROR MESSAGE FUNCTION
    // ========================================

    function showError(input, message) {

        clearError(input);

        input.classList.add("input-error");
        input.setAttribute("aria-invalid", "true");

        const error = document.createElement("small");

        error.className = "error-message";
        error.textContent = message;

        // Place error message after the input
        input.insertAdjacentElement("afterend", error);

        updateErrorBanner();
    }

    // ========================================
    // CLEAR ERROR FUNCTION
    // ========================================

    function clearError(input) {
        input.classList.remove("input-error");
        input.removeAttribute("aria-invalid");

        const nextElement = input.nextElementSibling;

        if (nextElement && nextElement.classList.contains("error-message")) {
            nextElement.remove();
        }

        updateErrorBanner();
    }

    // ========================================
    // REQUIRED FIELD VALIDATION
    // ========================================

    function validateRequired(input, message) {

        if (input.value.trim() === "") {

            showError(input, message);

            return false;
        }

        clearError(input);

        return true;
    }

    // ========================================
    // RESUME VALIDATION
    // ========================================

    function validateResume() {

        if (resume.files.length === 0) {

            showError(resume, "Please upload your resume.");

            return false;
        }

        const file = resume.files[0];

        const allowedExtensions = ["pdf", "doc", "docx"];

        const extension = file.name.split(".").pop().toLowerCase();

        if (!allowedExtensions.includes(extension)) {

            showError(resume, "Only PDF, DOC and DOCX files are allowed.");

            return false;
        }

        clearError(resume);

        return true;
    }

    // ========================================
    // NAME VALIDATION
    // ========================================

    function validateName(input, fieldName) {

        if (!validateRequired(input, `Please enter your ${fieldName}.`)) {
            return false;
        }

        if (input.value.trim().length < 2) {

            showError(input, `${fieldName} must contain at least 2 characters.`);

            return false;
        }

        clearError(input);

        return true;
    }

    // ========================================
    // PHONE NUMBER VALIDATION
    // ========================================

    function validatePhone() {

        if (!validateRequired(phone, "Please enter your phone number.")) {
            return false;
        }

        const phoneValue = phone.value.trim();

        const digits = phoneValue.replace(/\D/g, "");

        const phonePattern = /^[+\d\s()-]+$/;

        if (!phonePattern.test(phoneValue) || 
            digits.length < 7 || digits.length > 15) {

            showError(phone, "Please enter a valid phone number.");

            return false;
        }

        clearError(phone);

        return true;
    }

    // ========================================
    // ADDRESS VALIDATION
    // ========================================

    function validateAddress() {

        const streetValid = validateRequired(streetAddress, "Please enter your street address.");

        const cityValid = validateRequired(city, "Please enter your city.");

        const stateValid = validateRequired(state, "Please enter your state or province.");

        return streetValid && cityValid && stateValid;
    }

    // ========================================
    // POSITION VALIDATION
    // ========================================

    function validatePosition() {
        
        if (position.value === "") {
            
            showError(position, "please select a position.");

            return false;
        }

        clearError(position);

        return true;
    }

    // ========================================
    // EMAIL VALIDATION
    // ========================================

    function validateEmail() {

        if (!validateRequired(email, "Please enter your email address.")) {
            return false;
        }

        if (!email.validity.valid) {

            showError(email, "Please enter a valid email address.");

            return false;
        }

        clearError(email);

        return true;
    }

    // ========================================
    // COMPLETE FORM VALIDATION
    // ========================================

    function validateForm() {

        const validations = [
            validateResume(),
            validateName(firstName, "first name"),
            validateName(lastName, "last name"),
            validatePhone(),
            validateAddress(),
            validatePosition(),
            validateEmail()
        ];

        return validations.every(Boolean);
    }

    // ========================================
    // UPDATE ERROR NOTIFICATION
    // ========================================

    function updateErrorBanner() {

        const errors = form.querySelectorAll(".input-error");

        const totalErrors = errors.length;

        errorCount.textContent = totalErrors;

        if (totalErrors > 0) {

            errorBanner.classList.add("is-visible");

        } else {

            errorBanner.classList.remove("is-visible");

        }

    }

    // ========================================
    // REAL-TIME VALIDATION
    // ========================================

    firstName.addEventListener("blur", () => {
        validateName(firstName, "first name");
    });

    lastName.addEventListener("blur", () => {
        validateName(lastName, "last name");
    });

    phone.addEventListener("blur", validatePhone);

    streetAddress.addEventListener("blur", () => {
        validateRequired(streetAddress, "Please enter your street address.");
    });

    city.addEventListener("blur", () => {
        validateRequired(city, "Please enter your city.");
    });

    state.addEventListener("blur", () => {
        validateRequired(state, "Please enter your state or province.");
    });

    email.addEventListener("blur", validateEmail);

    resume.addEventListener("change", validateResume);

    position.addEventListener("change", validatePosition);

    // ========================================
    // FORM SUBMISSION
    // ========================================

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const isValid = validateForm();

        updateErrorBanner();

        if (!isValid) {
            return;
        }

        alert("Your application has passed validation!");

    });

    // ========================================
    // SEE ERRORS BUTTON
    // ========================================

    seeErrorsBtn.addEventListener("click", () => {

        const firstError = form.querySelector(".input-error");

        if (firstError) {

            const target = firstError.closest(".upload-box") || firstError;

            target.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });

})
