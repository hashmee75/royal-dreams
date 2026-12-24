
function showMessage() {
    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });
}

function sendInquiry(event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value;
    const phone = document.getElementById("clientPhone").value;
    const type = document.getElementById("propertyType").value;
    const budget = document.getElementById("clientBudget").value || "Not specified";
    const area = document.getElementById("clientArea").value || "Not specified";

    const message =
        "New Property Inquiry - Royal Dreams Property Solutions\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Requirement: " + type + "\n" +
        "Budget: " + budget + "\n" +
        "Preferred Area: " + area;

    const whatsappURL =
        "https://wa.me/923218416513?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}
