document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    const formData = {
      name: form.querySelector('[name="name"]').value.trim(),
      phone: form.querySelector('[name="phone"]').value.trim(),
      email: form.querySelector('[name="email"]').value.trim(),
      service: form.querySelector('[name="service"]').value,
      message: form.querySelector('[name="message"]').value.trim(),
    };

    if (!formData.name || !formData.phone || !formData.email || !formData.service || !formData.message) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    try {
      button.disabled = true;
      button.textContent = "Enviando...";

      const response = await fetch("http://localhost:3001/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Error al enviar la solicitud");
      }

      alert("Solicitud enviada correctamente.");
      form.reset();
    } catch (error) {
      console.error("Error al enviar formulario:", error);
      alert("No se pudo enviar la solicitud. Comprueba que el backend esté funcionando.");
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  });
});