import Notification from "../Notification.js";

export default class Sms extends Notification {
  constructor(item) {
    super(item);
  }

  notifie(payload) {
    console.log(`[SMS] à: ${payload.destinataire} | Message: ${payload.message}`);
  }
}
