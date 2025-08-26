// Handle QR generation
const form = document.getElementById("menuForm");
const menuFile = document.getElementById("menuFile");
const qrBox = document.getElementById("qrBox");
const qrCodeDiv = document.getElementById("qrCode");
const downloadLink = document.getElementById("downloadLink");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!menuFile.files[0]) return alert("Please upload a file");

  const file = menuFile.files[0];
  const fileURL = URL.createObjectURL(file);

  qrCodeDiv.innerHTML = "";
  await QRCode.toCanvas(fileURL, { width: 200 }, (err, canvas) => {
    if (err) console.error(err);
    qrCodeDiv.appendChild(canvas);

    downloadLink.href = canvas.toDataURL("image/png");
    qrBox.style.display = "block";
  });
});


