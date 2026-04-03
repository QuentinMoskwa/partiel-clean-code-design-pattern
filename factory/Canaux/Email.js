import Notification from "../Notification.js";

export default class Email extends Notification {
  constructor(item) {
    super(item);
  }

  notifie(payload) {
    console.log(`[EMAIL] à: ${payload.destinataire} | Sujet: ${payload.sujet} | Message: ${payload.message}`);
  }
}
