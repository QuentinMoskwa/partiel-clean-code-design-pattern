export default class EventEmitter {
    constructor() {
        this.listeEcouteurs = [];
    }

    abonnement(evenement, ecouteur) {
        this.listeEcouteurs.push({ evenement, ecouteur });
    }

    desabonnement(evenement, ecouteur) {
        for (let i = 0; i < this.listeEcouteurs.length; i++) 
        {
            if ( this.listeEcouteurs[i].evenement === evenement && this.listeEcouteurs[i].ecouteur === ecouteur) 
                { 
                    this.listeEcouteurs.splice(i, 1); break;
            }
        }
    }

    notifie(evenement, payload) {
        for (let i = 0; i < this.listeEcouteurs.length; i++) {
        if (this.listeEcouteurs[i].evenement === evenement) 
            { 
                this.listeEcouteurs[i].ecouteur.notifie(payload);
            }
        }
    }
}
