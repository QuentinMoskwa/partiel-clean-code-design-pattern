import Notification from "../Notification.js";

export default class Interne extends Notification {
  constructor(item) {
    super(item);
  }

  notifie(payload) {
    console.log(`[INTERNE] : ${payload.destinataire} | Alerte: ${payload.message}`);
  }
}
