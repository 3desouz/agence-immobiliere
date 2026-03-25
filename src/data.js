import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);
export const POLES = {
  vente:     { label:"Vente",            color:"#8B1A4A", bg:"#F5D0E0", icon:"🏠" },
  location:  { label:"Location",         color:"#4A2A8B", bg:"#D8D0F5", icon:"🔑" },
  gestion:   { label:"Gestion locative", color:"#1A6B4A", bg:"#D0F0E4", icon:"📋" },
  neuf:      { label:"Programme neuf",   color:"#7A5A1A", bg:"#F0E8D0", icon:"🏗️" },
};
export const CLIENT_TYPES = {
  acheteur:  { label:"Acheteur",         color:"#8B1A4A", bg:"#F5D0E0" },
  vendeur:   { label:"Vendeur",          color:"#4A2A8B", bg:"#D8D0F5" },
  bailleur:  { label:"Bailleur",         color:"#1A6B4A", bg:"#D0F0E4" },
  promoteur: { label:"Promoteur",        color:"#7A5A1A", bg:"#F0E8D0" },
};
export const initClients = [
  { id:1,  nom:"M. et Mme Roux",          ville:"Nantes (44)",     contact:"06 11 22 33 44",               siren:"",          type:"acheteur",  acquisition:"Site web",         ca:9200,  derniereCommande:"2025-07-20", notes:"Recherche T4 Nantes Nord budget 380k€. Pré-accord bancaire OK.", pole:"vente" },
  { id:2,  nom:"Mme Lecomte Sophie",      ville:"Nantes (44)",     contact:"06 55 44 33 22",               siren:"",          type:"vendeur",   acquisition:"Recommandation",   ca:7800,  derniereCommande:"2025-07-15", notes:"T3 Saint-Félix à vendre — mandat exclusif. Estimé 245k€.", pole:"vente" },
  { id:3,  nom:"SCI Patrimoine Loire",    ville:"Nantes (44)",     contact:"M. Bernard — 02 40 11 22 33",  siren:"501000234", type:"bailleur",  acquisition:"Cabinet compta",   ca:18400, derniereCommande:"2025-07-10", notes:"8 biens en gestion locative. Propriétaire exigeant, très réactif.", pole:"gestion" },
  { id:4,  nom:"Groupe Bouygues Immo",    ville:"Nantes (44)",     contact:"Mme Faure — 02 40 33 44 55",   siren:"572015246", type:"promoteur", acquisition:"Partenariat",      ca:42000, derniereCommande:"2025-06-30", notes:"Programme 48 appartements ZAC Nantes Nord. Mandat commercialisation.", pole:"neuf" },
  { id:5,  nom:"M. Duval Gérard",        ville:"Saint-Nazaire (44)",contact:"06 77 88 99 00",              siren:"",          type:"vendeur",   acquisition:"Portail Immo",     ca:5200,  derniereCommande:"2025-07-05", notes:"Maison 120m² jardin Saint-Nazaire. Mutation pro — vente urgente.", pole:"vente" },
  { id:6,  nom:"M. Petit Romain",        ville:"Nantes (44)",      contact:"06 33 22 11 00",               siren:"",          type:"acheteur",  acquisition:"Réseaux sociaux",  ca:0,     derniereCommande:"2025-07-22", notes:"1ère acquisition. Cherche T2 investissement locatif budget 160k€.", pole:"location" },
  { id:7,  nom:"SARL Invest 44",         ville:"Rezé (44)",        contact:"M. Simon — 06 12 34 56 78",    siren:"498123456", type:"bailleur",  acquisition:"Recommandation",   ca:24000, derniereCommande:"2025-06-20", notes:"15 biens en gestion. Investisseur professionnel.", pole:"gestion" },
];
export const INFOGRAPHIE_CATS = ["Vente résidentielle","Location","Gestion locative","Programme neuf","Investissement"];
export const initProjets = [
  { id:1, pole:"vente",    nom:"T4 Nantes Nord — Mandat exclusif Lecomte",     client:2, statut:"En cours",  datedemande:"2025-07-01", date:"2025-10-01", montant:7350,  heures:12, heuresSaisies:5,  responsable:"Claire (négociatrice)", desc:"T3 68m² Nantes St-Félix. Mandat exclusif 3 mois. Estimé 245k€ — honoraires 3%.", avancement:40, adresse:"12 rue St-Félix, 44000 Nantes", dateConfirmee:true,  sav:false },
  { id:2, pole:"vente",    nom:"Maison Saint-Nazaire — M. Duval",              client:5, statut:"En cours",  datedemande:"2025-07-05", date:"2025-09-30", montant:8700,  heures:8,  heuresSaisies:3,  responsable:"Marc (négociateur)",     desc:"Maison 120m² terrain 600m². Estimé 290k€. Mutation pro urgente.", avancement:38, adresse:"8 rue des Lilas, 44600 Saint-Nazaire", dateConfirmee:true,  sav:false },
  { id:3, pole:"gestion",  nom:"Gestion locative — SCI Patrimoine Loire",      client:3, statut:"En cours",  datedemande:"2025-01-01", date:"2025-12-31", montant:18400, heures:40, heuresSaisies:20, responsable:"Julie (gestion)",        desc:"8 biens gérés : quittances, états des lieux, relation locataires.", avancement:50, adresse:"Nantes", dateConfirmee:true,  sav:false },
  { id:4, pole:"neuf",     nom:"Commercialisation prog. Bouygues 48 appts",    client:4, statut:"En cours",  datedemande:"2025-05-01", date:"2025-12-31", montant:42000, heures:60, heuresSaisies:30, responsable:"Claire (négociatrice)", desc:"Commercialisation 48 appts T2/T3/T4. 18 vendus sur 48. ZAC Nantes Nord.", avancement:38, adresse:"ZAC Nantes Nord, 44000 Nantes", dateConfirmee:true,  sav:false },
  { id:5, pole:"location", nom:"Location T2 investissement — M. Petit",        client:6, statut:"Planifié",  datedemande:"2025-07-20", date:"2025-08-30", montant:1600,  heures:4,  heuresSaisies:0,  responsable:"Marc (négociateur)",     desc:"Recherche T2 locatif Nantes centre. Budget 160k€. Mise en location incluse.", avancement:0, adresse:"Nantes", dateConfirmee:false, sav:false },
];
export const initStocks = [
  { id:1,  nom:"Packs photos pro (reportage bien)", categorie:"Communication",pole:"vente",    qty:12, unite:"crédit", seuil:5,  prixAchat:120, fournisseur:"Photographe partenaire" },
  { id:2,  nom:"Panneaux À VENDRE / À LOUER",      categorie:"Affichage",    pole:"vente",    qty:8,  unite:"u",      seuil:4,  prixAchat:35,  fournisseur:"Printerie locale" },
  { id:3,  nom:"Dossiers de vente imprimés",        categorie:"Documents",    pole:"vente",    qty:25, unite:"u",      seuil:10, prixAchat:8,   fournisseur:"Imprimerie" },
  { id:4,  nom:"Kits visite virtuelle 3D",         categorie:"Communication",pole:"neuf",     qty:4,  unite:"u",      seuil:2,  prixAchat:180, fournisseur:"Matterport" },
  { id:5,  nom:"Formulaires mandat de vente",      categorie:"Documents",    pole:"vente",    qty:50, unite:"u",      seuil:20, prixAchat:1.5, fournisseur:"Fnaim" },
  { id:6,  nom:"Formulaires bail habitation",      categorie:"Documents",    pole:"location", qty:30, unite:"u",      seuil:10, prixAchat:2,   fournisseur:"Fnaim" },
  { id:7,  nom:"Clés boîte à clés (cadenas)",      categorie:"Matériel",     pole:"gestion",  qty:15, unite:"u",      seuil:5,  prixAchat:18,  fournisseur:"Bricorama" },
  { id:8,  nom:"Cartes de visite négociateurs",    categorie:"Communication",pole:"vente",    qty:200,unite:"u",      seuil:50, prixAchat:0.3, fournisseur:"Vistaprint" },
];
export const initFactures = [
  { id:"F-2025-011", client:3, pole:"gestion",  montant:920,  emise:"2025-07-01", echeance:"2025-07-31", statut:"Payée",      desc:"Honoraires gestion locative juillet — SCI Patrimoine" },
  { id:"F-2025-012", client:4, pole:"neuf",     montant:18000,emise:"2025-07-10", echeance:"2025-08-10", statut:"En attente", desc:"Honoraires commercialisation S1 — 6 ventes Bouygues" },
  { id:"F-2025-013", client:5, pole:"vente",    montant:2800, emise:"2025-07-05", echeance:"2025-08-05", statut:"En retard",  desc:"Acompte honoraires — Maison Saint-Nazaire M. Duval" },
  { id:"F-2025-014", client:7, pole:"gestion",  montant:1200, emise:"2025-07-01", echeance:"2025-07-31", statut:"En attente", desc:"Honoraires gestion locative juillet — SARL Invest 44" },
];
export const initArchives = [
  { id:101, pole:"vente", nom:"Vente appartement T3 Nantes Dervallières", client:1, dateDebut:"2025-03-15", dateFin:"2025-06-20", montant:6720, heuresSaisies:18, responsable:"Claire", adresse:"Nantes", desc:"Mandat exclusif — vendu 224k€ en 68 jours. Honoraires 3%.", bilan:"Vente rapide au prix. Acheteurs et vendeurs satisfaits.", photos:[], docs:[{nom:"Compromis signé.pdf",type:"plan",url:""},{nom:"Facture hono F-2025-007.pdf",type:"facture",url:""}], accesPosteur:null, sav:false, notesSav:"", avancement:100 },
];
export const initAO = [
  { id:1, titre:"Accord partenariat promoteur Nexity Nantes", donneur:"Nexity Nantes", montantEstime:60000, dateLimite:"2025-09-15", statut:"Analyse", description:"Partenariat commercialisation 2 programmes neufs 2026.", notes:"RDV en cours avec DG Nexity Nantes.", pieces:{dc1:false,dc2:false,kbis:true,rc:false,urssaf:false,fisc:false,memo:false,refs:true,devis:false,assur:false} },
];
export const initDevis = [
  { id:1, numero:"DEV-2025-001", client:6, statut:"Envoyé", dateCreation:"2025-07-20", dateValidite:"2025-08-20", objet:"Recherche + mise en location T2 investissement M. Petit", notes:"Honoraires TTC locataire + 1 mois gestion offert.", lignes:[{id:1,desc:"Honoraires recherche + constitution dossier",qte:1,unite:"forfait",prixUnit:800,tva:20},{id:2,desc:"État des lieux entrée",qte:1,unite:"forfait",prixUnit:200,tva:20},{id:3,desc:"Rédaction bail + remise des clés",qte:1,unite:"forfait",prixUnit:200,tva:20}] },
];
export const initCommandes3d = [
  { id:"SVC-2025-001", client:3, statut:"Payé",    datedemande:"2025-07-01", date:"2025-07-05", montant:320,  benefice:96,  ville:"Nantes", desc:"État des lieux sortie + rapport photo — appt 23 rue Racine.",  service:"État des lieux" },
  { id:"SVC-2025-002", client:7, statut:"Confirmé",datedemande:"2025-07-18", date:"2025-07-22", montant:480,  benefice:144, ville:"Rezé",   desc:"Renouvellement 3 baux + avenant révision loyers annuelle.",      service:"Gestion locative" },
  { id:"SVC-2025-003", client:1, statut:"Payé",    datedemande:"2025-07-10", date:"2025-07-12", montant:900,  benefice:270, ville:"Nantes", desc:"Visite virtuelle 3D + reportage photo T4 mandat exclusif.",     service:"Communication" },
];
export const initFluxInterpoles = [];
export const initEquipes = [
  { id:1, nom:"Équipe Transaction",    responsable:"Claire Moreau", membres:["Claire Moreau","Marc Legrand"], couleur:"#8B1A4A", poles:["vente","neuf"] },
  { id:2, nom:"Équipe Gestion / Location",responsable:"Julie Petit",membres:["Julie Petit"],                  couleur:"#1A6B4A", poles:["gestion","location"] },
];
export const chantiersMap = [
  { id:2, nom:"T3 Nantes St-Félix — En vente",        adresse:"12 rue St-Félix, 44000 Nantes",        lat:47.2172, lng:-1.5534, statut:"En cours", pole:"vente" },
  { id:5, nom:"Maison Saint-Nazaire — En vente",      adresse:"8 rue des Lilas, 44600 Saint-Nazaire",lat:47.2770, lng:-2.2138, statut:"En cours", pole:"vente" },
];
export const initPoseurs = [
  { id:1, token:"NEG-001", nom:"Claire Moreau",  role:"Négociatrice immobilier", email:"c.moreau@agence.fr", tel:"06 30 40 50 01", avatar:"CM", couleur:"#8B1A4A", chantiers:[1,4], stats:{chantiersFaits:48,caGenere:138000,savOuverts:0,noteMoyenne:4.9} },
  { id:2, token:"NEG-002", nom:"Marc Legrand",   role:"Négociateur immobilier",  email:"m.legrand@agence.fr",tel:"06 30 40 50 02", avatar:"ML", couleur:"#4A2A8B", chantiers:[2,5], stats:{chantiersFaits:36,caGenere:98000, savOuverts:0,noteMoyenne:4.8} },
  { id:3, token:"NEG-003", nom:"Julie Petit",    role:"Gestionnaire locatif",    email:"j.petit@agence.fr",  tel:"06 30 40 50 03", avatar:"JP", couleur:"#1A6B4A", chantiers:[3],   stats:{chantiersFaits:0, caGenere:42000, savOuverts:0,noteMoyenne:5.0} },
  { id:4, token:"NEG-004", nom:"Emma Fournier",  role:"Accueil / Admin",         email:"e.fournier@agence.fr",tel:"06 30 40 50 04", avatar:"EF", couleur:"#7A5A1A", chantiers:[],   stats:{chantiersFaits:0, caGenere:0,     savOuverts:0,noteMoyenne:5.0} },
];
export const services = [
  { id:1, nom:"Honoraires vente (% prix)",        pole:"vente",    tarif:3.5, unite:"%",      desc:"Sur prix net vendeur, TTC" },
  { id:2, nom:"Honoraires location (1 mois)",     pole:"location", tarif:0,   unite:"forfait",desc:"1 mois loyer HC — partagé bailleur/locataire" },
  { id:3, nom:"Gestion locative mensuelle",       pole:"gestion",  tarif:7,   unite:"%",      desc:"% loyer mensuel TTC" },
  { id:4, nom:"État des lieux entrée",            pole:"gestion",  tarif:200, unite:"forfait",desc:"Rapport photo + rapport écrit" },
  { id:5, nom:"Visite virtuelle 3D Matterport",  pole:"vente",    tarif:180, unite:"forfait",desc:"Visite 360° intégrable site web" },
];
