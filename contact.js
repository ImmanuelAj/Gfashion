    document.getElementById("whatsappForm").addEventListener("submit", function(e) {
      e.preventDefault(); // Prevent actual form submission

      var name = document.getElementById("name").value.trim();
      var service = document.getElementById("service").value.trim();
      var message = document.getElementById("message").value.trim();

      if (!name || !service || !message) {
        alert("Please fill in all fields. By Ajimuda");
        return;
      }

      var fullMessage = `Hello, my name is ${name}. I need ${service}. Message: ${message}`;
      var encodedMessage = encodeURIComponent(fullMessage);
      var phoneNumber = "2349068045638"; // Replace with your WhatsApp number

      window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
    });


