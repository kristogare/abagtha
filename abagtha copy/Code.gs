//Setup
//Create a private Google Sheet with these headings: Date, Name, Email, Phone, Subject, Message, Consent, Email status.
//Open Extensions → Apps Script, paste in Code.gs, and put your Gmail address in TO.
//Run testEmail once, approve the permissions, and check that the email arrives.
//Choose Deploy → New deployment → Web app, with Execute as: Me and Who has access: Anyone.
//In index.html, replace PASTE_YOUR_WEB_APP_URL with the URL ending in /exec.
//Upload index.html and script.js, then send three made-up inquiries, including one from a phone. Check both the Sheet and Gmail.

const TO = 'YOUR_GMAIL@gmail.com';   // where inquiries go

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    if (p.sf_extra) return reply(true);   // honeypot: silently drop bots
    const get = (k, max) => String(p[k] || '').trim().slice(0, max);
    const name = get('name', 100), email = get('email', 150), phone = get('phone', 20),
          subject = get('subject', 150).replace(/[\r\n]+/g, ' '), message = get('message', 3000);
    if (!name || !email || !phone || !subject || !message || p.consent !== 'yes' ||
        !/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(email)) {
      return reply(false, 'Please complete all fields correctly.');
    }

    // 1. Save first, so an inquiry survives an email failure
    const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;   // block spreadsheet formulas
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([new Date(), safe(name), safe(email), "'" + phone, safe(subject), safe(message), 'yes', 'NOT EMAILED']);
    const row = sheet.getLastRow();

    // 2. Then email it
    try {
      MailApp.sendEmail({
        to: TO,
        replyTo: email,
        name: 'Abagtha Website',
        subject: 'Website inquiry: ' + subject,
        body: 'Name: ' + name + '\nEmail: ' + email + '\nContact number: ' + phone +
              '\nConsent: yes\n\n' + message
      });
      sheet.getRange(row, 8).setValue('emailed');
    } catch (err) {
      console.error(err);   // stays marked NOT EMAILED
    }
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false, 'Your message could not be saved. Please try again.');
  }
}

function reply(success, message) {
  return ContentService.createTextOutput(JSON.stringify({ success: success, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor to grant permissions and check delivery
function testEmail() {
  MailApp.sendEmail(TO, 'Abagtha form test', 'Email sending works.');
  console.log('Sends left today: ' + MailApp.getRemainingDailyQuota());
}
