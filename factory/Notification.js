export default class Notification {
  constructor(item) {
    Object.assign(this, item);
  }

  notifie(payload) {
    throw new Error(`${this.constructor.name} doit implémenter notifie()`);
  }
}
