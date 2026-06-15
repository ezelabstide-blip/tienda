/*
  Configuración para enviar correos desde GitHub Pages con EmailJS.

  1. Crea una cuenta en https://www.emailjs.com/
  2. Crea un Email Service.
  3. Crea 2 templates:
     - Uno para la tienda/admin.
     - Uno para el cliente.
  4. Reemplaza los valores de abajo con los datos reales de EmailJS.
*/

window.NOIR_EMAIL_CONFIG = {
  adminEmail: "ezelabstide@gmail.com",

  // Reemplaza estos valores:
  publicKey: "PON_AQUI_TU_PUBLIC_KEY",
  serviceId: "PON_AQUI_TU_SERVICE_ID",
  adminTemplateId: "PON_AQUI_TU_TEMPLATE_ADMIN",
  customerTemplateId: "PON_AQUI_TU_TEMPLATE_CLIENTE"
};
