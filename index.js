import NotificationManager from "./observer/NotificationManager.js";

const manager = new NotificationManager();
await manager.init();

console.log(" Nouvelle commande ");
manager.commandePassee({ idCommande: 67, courrielClient: "mail@gmail.com" });

console.log("\n Paiement refusé ");
manager.paiementRefuse({
  idCommande: 52,
  courrielSupport: "support@shopeasy.com",
});

console.log("\n Colis expédié ");
manager.colisExpedie({ idCommande: 67, telephoneClient: "+33606060606" });

console.log("\n Commande montant élevé");
manager.commandeMontantEleve({ idCommande: 10, montant: 2565525 });
