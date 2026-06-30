document
  .getElementById("contact-form")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(this);

    const res = await fetch("send.php", {
      method: "POST",
      body: formData,
    });

    const result = await res.text();

    const feedback = document.getElementById("form-feedback");

    feedback.classList.remove("hidden");

    if (result.trim() === "success") {
      feedback.className =
        "mt-6 p-4 rounded-xl bg-green-100 text-green-700 text-sm font-medium text-center";
      feedback.innerText = "Message sent successfully to email!";
      this.reset();
    } else {
      feedback.className =
        "mt-6 p-4 rounded-xl bg-red-100 text-red-700 text-sm font-medium text-center";
      feedback.innerText = "Failed to send message. Try again.";
    }
  });
