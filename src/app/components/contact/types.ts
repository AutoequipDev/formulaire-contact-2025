export type Address = {
  address1: string;
  address2: string;
  zip: string;
  city: string;
};

export type ContactBlock = {
  name: string;
  emails: string[]; // plusieurs adresses
  phone: string;
};

export type ContactFormValues = {
  companyName: string;
  billing: Address;
  shipping: Address;
  hasDifferentShipping: boolean; // toggle "Adresse de Livraison (si différente)"
  siret: string;
  sector: "Mécanique" | "Carrosserie" | "Distributeur" | "Loueur" | "Agent" | "";

  contactCommandes: ContactBlock;
  contactFacturation: ContactBlock;
  contactComptabilite: ContactBlock;
  contactDirection: ContactBlock;

  kbis: File | null;
  identityDocs: File[]; // recto/verso
  rib: File | null;

  remarks: string;
};
