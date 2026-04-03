import EventEmitter from "./EventEmitter.js";
import ListeEvents from "./ListeEvents.js";
import NotificationChannelFactory from "../factory/NotificationFactory.js";

export default class NotificationManager {
    constructor() {
        this.emetteur = new EventEmitter();
        this.fabrique = new NotificationChannelFactory();
    }

    async init() {
        this.emetteur.abonnement(
            ListeEvents.COMMANDE_PASSEE,
            await this.fabrique.create({ type: "email" })
        );

        this.emetteur.abonnement(
            ListeEvents.PAIEMENT_REFUSE,
            await this.fabrique.create({ type: "email" })
        );

        this.emetteur.abonnement(
            ListeEvents.COLIS_EXPEDIE,
            await this.fabrique.create({ type: "sms" })
        );

        this.emetteur.abonnement(
            ListeEvents.COMMANDE_MONTANT_ELEVE,
            await this.fabrique.create({ type: "interne" })
        );
    }

    commandePassee({ idCommande, courrielClient }) {
        this.emetteur.notifie(ListeEvents.COMMANDE_PASSEE, {
          destinataire: courrielClient,
          sujet: `Commande #${idCommande} confirmée`,
          message: `Votre commande #${idCommande} a bien été enregistrée.`,
        });
    }

    paiementRefuse({ idCommande, courrielSupport }) {
        this.emetteur.notifie(ListeEvents.PAIEMENT_REFUSE, {
            destinataire: courrielSupport,
            sujet: `Paiement refusé pour la commande #${idCommande}`,
            message: `Le paiement de la commande #${idCommande} a été refusé. Merci de vérifier.`,
        });
    }

    colisExpedie({ idCommande, telephoneClient }) {
        this.emetteur.notifie(ListeEvents.COLIS_EXPEDIE, {
          destinataire: telephoneClient,
          message: `Votre colis pour la commande #${idCommande} a été expédié !`,
        });
    }

    commandeMontantEleve({ idCommande, montant }) {
        this.emetteur.notifie(ListeEvents.COMMANDE_MONTANT_ELEVE, {
          destinataire: "equipe-logistique",
          message: `Commande #${idCommande} d'un montant de ${montant}€ — vérification manuelle requise.`,
        });
    }
}
