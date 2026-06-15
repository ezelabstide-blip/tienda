# Noir Essence - Tienda online de perfumes

Proyecto de página web para una tienda online con diseño minimalista gótico en negro, gris y blanco.

## Correos automáticos en GitHub Pages

GitHub Pages solo permite páginas estáticas. Por eso **no se puede usar Node.js, Nodemailer ni SMTP directamente dentro de GitHub Pages**.

Para que los correos funcionen cuando subas la página a GitHub Pages, el proyecto ahora usa **EmailJS**, que permite enviar correos desde una página estática.

Al presionar **Realizar pedido**:

- Se envía un correo con todos los datos del pedido a `ezelabstide@gmail.com`.
- Se envía un correo de confirmación al correo que escribió el cliente.
- Luego se muestra `pedido.html`.
- Después de 5 segundos, vuelve a la página principal.

## Configurar EmailJS

1. Entra a:

```text
https://www.emailjs.com/
```

2. Crea una cuenta.
3. Crea un **Email Service** usando Gmail, Outlook u otro correo.
4. Crea 2 templates:

### Template 1: correo para la tienda

Este template debe enviar el correo a:

```text
ezelabstide@gmail.com
```

También puedes poner en el campo **To Email**:

```text
{{admin_email}}
```

Variables recomendadas para el cuerpo del correo:

```text
Nuevo pedido recibido

Número de pedido: {{order_id}}
Fecha: {{created_at}}
Correo del cliente: {{customer_email}}
Celular: {{customer_phone}}
Dirección: {{customer_address}}

Productos:
{{products}}

Cantidad total: {{item_count}}
Total: {{total}}

{{payment_message}}
```

### Template 2: correo de confirmación para el cliente

En el campo **To Email** coloca:

```text
{{to_email}}
```

Variables recomendadas para el cuerpo del correo:

```text
Hola, tu pedido {{order_id}} fue realizado correctamente en Noir Essence.

Un agente se pondrá en contacto contigo para confirmar el pago y coordinar los siguientes pasos.

Gracias por comprar en {{store_name}}.
```

5. Copia los datos de EmailJS:

- Public Key.
- Service ID.
- Template ID del correo para la tienda.
- Template ID del correo para el cliente.

6. Abre este archivo:

```text
assets/js/email-config.js
```

7. Reemplaza los valores:

```js
window.NOIR_EMAIL_CONFIG = {
  adminEmail: "ezelabstide@gmail.com",
  publicKey: "PON_AQUI_TU_PUBLIC_KEY",
  serviceId: "PON_AQUI_TU_SERVICE_ID",
  adminTemplateId: "PON_AQUI_TU_TEMPLATE_ADMIN",
  customerTemplateId: "PON_AQUI_TU_TEMPLATE_CLIENTE"
};
```

por tus datos reales de EmailJS.

## Subir a GitHub Pages

1. Sube todos los archivos de la carpeta a tu repositorio de GitHub.
2. En GitHub entra a **Settings > Pages**.
3. Selecciona la rama donde subiste la página, por ejemplo `main`.
4. Guarda.
5. Abre la URL que GitHub Pages te da.
6. Prueba un pedido desde esa URL.

> Importante: el envío de correos no funcionará bien desde la vista previa de Arena ni si el navegador bloquea scripts externos. Debes probar desde GitHub Pages o desde un navegador normal con internet.

## Archivos principales

- `index.html`: página principal con el video `video1.mp4`.
- `catalogo.html`: catálogo con 3 tarjetas de perfumes.
- `nosotros.html`: página “Quiénes somos”.
- `carrito.html`: carrito con cantidades y eliminación de productos.
- `checkout.html`: formulario para correo, celular y dirección.
- `pedido.html`: confirmación de pedido y redirección automática en 5 segundos.
- `assets/js/email-config.js`: configuración de EmailJS.

## Dónde subir tus imágenes y video

Sube los archivos con estos nombres exactos:

```text
assets/img/tomfor1.jpg       -> Tom Ford Ombre Leather
assets/img/valentino1.jpg    -> Valentino Born in Roma Uomo
assets/img/gentleman1.jpg    -> Givenchy Gentleman Society
assets/video/video1.mp4      -> Video principal de la página de inicio
```

Si no subes las imágenes todavía, el sitio mostrará un placeholder temporal.
