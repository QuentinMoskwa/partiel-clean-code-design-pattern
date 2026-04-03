import Notification from "./Notification.js";

export default class NotificationChannelFactory {
    constructor() {}

    async create(item){
        const module = await import(`./Canaux/${capitalize(item.type)}.js`);
        let Canal = module.default;

        if (!(Canal.prototype instanceof Notification)) {
          throw new Error(`${item.type} n'est pas un type pris en charge dans ce formulaire`);
        }

        return new Canal(item);
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
