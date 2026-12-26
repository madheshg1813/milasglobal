/**
 * Milas Global website leads. This script lives inside the Google Sheet "Milas Global - Website Leads"
 * (Extensions, Apps Script). For every enquiry on www.milasglobal.com it adds a row and sends an email.
 *
 * Run "setup" once: it asks for permission and shows the secret to paste into Cloudflare.
 * Run "testLead" to add a test row and send a test email.
 */
var SEND_TO = "info@milasglobal.com";
var SHEET = "Leads";
var ZONE = "Asia/Kolkata";

function setup() {
  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty("SECRET");
  if (!secret) {
    secret = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "");
    props.setProperty("SECRET", secret);
  }
  leadsSheet();
  MailApp.getRemainingDailyQuota();
  console.log("Copy the line below into Cloudflare as ENQUIRY_WEBHOOK_SECRET. Do not share it anywhere else.");
  console.log(secret);
}

function testLead() {
  var result = save({
    reference: "TEST-" + Date.now(),
    receivedAt: new Date().toISOString(),
    fullName: "Test lead",
    phone: "+91 00000 00000",
    email: SEND_TO,
    country: "India",
    product: "Test, please ignore",
    message: "Sent from the sheet to check the row and the email.",
  });
  console.log(JSON.stringify(result));
}

function doPost(e) {
  try {
    var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    var lead = JSON.parse(e.postData.contents);
    if (!secret || lead.secret !== secret) return answer({ ok: false, error: "Wrong secret" });
    return answer(save(lead));
  } catch (err) {
    return answer({ ok: false, error: String(err) });
  }
}

/** The row and the email are tried separately, so one still arrives when the other fails. */
function save(lead) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var row = 0;
    var problems = [];
    var sheet;
    try {
      sheet = leadsSheet();
      row = sheet.getLastRow() + 1;
      sheet.getRange(row, 1, 1, 11).setValues([[
        Utilities.formatDate(new Date(lead.receivedAt || Date.now()), ZONE, "yyyy-MM-dd HH:mm"),
        text(lead.reference), text(lead.fullName), text(lead.phone), text(lead.email), text(lead.country),
        text(lead.product), text(lead.message), "Sending", "New", "",
      ]]);
      SpreadsheetApp.flush();
    } catch (err) {
      row = 0;
      problems.push("The row was not added: " + err);
    }

    var sent = false;
    try {
      MailApp.sendEmail({
        to: SEND_TO,
        replyTo: lead.email,
        name: "Milas Global Website",
        subject: ("Enquiry: " + lead.product + " (" + lead.country + ") [" + lead.reference + "]").replace(/\s+/g, " ").slice(0, 200),
        body: [
          "New enquiry from www.milasglobal.com",
          "",
          "Name: " + lead.fullName,
          "Phone: " + lead.phone,
          "Email: " + lead.email,
          "Country: " + lead.country,
          "Product: " + lead.product,
          "Requirements: " + (lead.message || "-"),
          "",
          "Reference: " + lead.reference,
          "Reply to this email to answer the customer.",
          row ? "" : "NOTE: this lead could not be added to the leads sheet. Please add it by hand.",
        ].join("\n"),
      });
      sent = true;
    } catch (err) {
      problems.push("The email was not sent: " + err);
    }

    if (row) {
      try {
        sheet.getRange(row, 9).setValue(sent ? "Yes" : "NO, not sent");
      } catch (err) {
        problems.push("The email column was not filled: " + err);
      }
    }
    if (!row && !sent) return { ok: false, error: problems.join(" | ") };
    return { ok: true, warning: problems.join(" | ") || undefined };
  } finally {
    lock.releaseLock();
  }
}

function leadsSheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
  if (!sheet) throw new Error('The tab "' + SHEET + '" is missing');
  return sheet;
}

/** Visitors' words stay words: a leading = + - or @ would otherwise be read as a formula. */
function text(value) {
  var s = String(value == null ? "" : value);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function answer(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
