let qr;

function generateQRcode() {
    const input = document.getElementById("form-input").value.trim();
    const qrContainer = document.getElementById("qrcode");

    // Empty input check
    if (input === "") {
        alert("Please enter text or URL!");
        return;
    }

    // Clear old QR
    qrContainer.innerHTML = "";

    // Create new QR
    qr = new QRCode(qrContainer, {
        text: input,
        width: 250,
        height: 250,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

function resetQR() {
    document.getElementById("qrcode").innerHTML = "";
}
