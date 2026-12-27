
"use strict";

// Smooth scroll to properties
function showMessage() {
    const propertiesSection = document.getElementById("properties");

    if (propertiesSection) {
        propertiesSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// PROPERTY INQUIRY FORM
function sendInquiry(event) {
    event.preventDefault();

    const form = document.getElementById("inquiryForm");

    if (!form) {
        alert("Inquiry form could not be found.");
        return;
    }

    // Check required fields
    if (!form.reportValidity()) {
        return;
    }

    // Get form values
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const type = document.getElementById("propertyType").value;
    const budget = document.getElementById("clientBudget").value.trim() || "Not specified";
    const area = document.getElementById("clientArea").value.trim() || "Not specified";

    // Validate Pakistani mobile number
    const phonePattern = /^03[0-9]{9}$/;

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid Pakistani mobile number.\nExample: 03001234567");
        return;
    }

    // Create WhatsApp message
    const message =
        "NEW PROPERTY INQUIRY\n" +
        "Royal Dreams Property Solutions\n\n" +
        "Customer Name: " + name + "\n" +
        "Mobile Number: " + phone + "\n" +
        "Requirement: " + type + "\n" +
        "Budget: " + budget + "\n" +
        "Preferred Area: " + area + "\n\n" +
        "Please contact this customer regarding their property inquiry.";

    // WhatsApp business number
    const whatsappNumber = "923218416513";

    // Create WhatsApp URL
    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    // Open WhatsApp
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}
