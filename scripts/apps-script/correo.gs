/**
 * Kubrex · envío de emails. Se pega en script.google.com con la cuenta que va a
 * aparecer como remitente (ver crm/README.md, "Emails automáticos").
 * Sólo envía si el pedido trae la clave guardada en la propiedad MAIL_SECRET.
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('MAIL_SECRET');
    if (!secret || data.secret !== secret) return reply({ success: false, error: 'No autorizado' });
    if (!data.to || !data.subject || !data.text) return reply({ success: false, error: 'Faltan datos' });
    MailApp.sendEmail({ to: data.to, subject: data.subject, body: data.text, name: 'Kubrex' });
    return reply({ success: true });
  } catch (err) {
    return reply({ success: false, error: String(err) });
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

// Ejecutar una vez desde el editor para dar el permiso de envío y probar.
function probar() {
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Prueba Kubrex', 'El envío funciona.');
}
