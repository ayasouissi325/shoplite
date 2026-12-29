import { describe, it, expect } from "vitest";
import cartReducer, {
  initialState,
  ajouterAuPanier,
  changerQuantite,
  retirerDuPanier,
  viderPanier,
  retirerPromo,
  ajusterStockPanier,
} from "./cartSlice";
import {
  LIVRAISON_GRATUITE_DES,
  FRAIS_LIVRAISON,
  selectNombreArticles,
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
  selectManquantLivraisonGratuite,
} from "./cartSelectors";
import { formatPrix, parseMadToCentimes } from "../../utils/formatPrix";
import { isValidLuhn, isValidPhoneMA, isValidPostalCode } from "../../utils/validation";

const sac = {
  id: 1,
  titre: "Sac en cuir tanné",
  prix: 89000,
  stock: 5,
  images: ["https://example.com/sac.jpg"],
};

const tajine = {
  id: 2,
  titre: "Tajine décoratif",
  prix: 34900,
  stock: 10,
  images: ["https://example.com/tajine.jpg"],
};

const savonRupture = {
  id: 3,
  titre: "Savon noir",
  prix: 4500,
  stock: 0,
  images: ["https://example.com/savon.jpg"],
};

describe("cartSlice reducer (SL-202)", () => {
  it("retourne l'état initial par défaut", () => {
    expect(cartReducer(undefined, { type: "@@init" })).toEqual(initialState);
  });

  it("ajoute un nouveau produit au panier", () => {
    const state = cartReducer(initialState, ajouterAuPanier({ produit: sac, quantite: 2 }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({
      id: 1,
      titre: "Sac en cuir tanné",
      prix: 89000,
      quantite: 2,
      stock: 5,
    });
  });

  it("augmente la quantité si le produit est déjà présent au lieu de dupliquer la ligne", () => {
    const s1 = cartReducer(initialState, ajouterAuPanier({ produit: sac, quantite: 2 }));
    const s2 = cartReducer(s1, ajouterAuPanier({ produit: sac, quantite: 1 }));
    expect(s2.items).toHaveLength(1);
    expect(s2.items[0].quantite).toBe(3);
  });

  it("ne dépasse jamais le stock même après plusieurs ajouts", () => {
    const s1 = cartReducer(initialState, ajouterAuPanier({ produit: sac, quantite: 4 }));
    const s2 = cartReducer(s1, ajouterAuPanier({ produit: sac, quantite: 10 }));
    expect(s2.items[0].quantite).toBe(5);
  });

  it("ignore l'ajout d'un produit en rupture de stock", () => {
    const state = cartReducer(initialState, ajouterAuPanier({ produit: savonRupture, quantite: 1 }));
    expect(state.items).toHaveLength(0);
  });

  it("change la quantité en restant borné entre 1 et le stock", () => {
    const s1 = cartReducer(initialState, ajouterAuPanier({ produit: sac, quantite: 2 }));
    const sMin = cartReducer(s1, changerQuantite({ id: 1, quantite: 0 }));
    expect(sMin.items[0].quantite).toBe(1);
    const sMax = cartReducer(s1, changerQuantite({ id: 1, quantite: 99 }));
    expect(sMax.items[0].quantite).toBe(5);
  });

  it("retire un produit précis du panier", () => {
    const s1 = cartReducer(initialState, ajouterAuPanier({ produit: sac }));
    const s2 = cartReducer(s1, ajouterAuPanier({ produit: tajine }));
    const s3 = cartReducer(s2, retirerDuPanier(1));
    expect(s3.items).toHaveLength(1);
    expect(s3.items[0].id).toBe(2);
  });

  it("ajuste le panier quand le stock serveur a diminué", () => {
    const s1 = cartReducer(initialState, ajouterAuPanier({ produit: sac, quantite: 4 }));
    const s2 = cartReducer(s1, ajouterAuPanier({ produit: tajine, quantite: 2 }));
    const s3 = cartReducer(
      s2,
      ajusterStockPanier([
        { id: 1, stock: 2 },
        { id: 2, stock: 0 },
      ])
    );
    expect(s3.items).toHaveLength(1);
    expect(s3.items[0].quantite).toBe(2);
    expect(s3.items[0].stock).toBe(2);
  });

  it("retire le code promo et vide complètement le panier", () => {
    const withPromo = {
      ...initialState,
      items: [{ id: 1, titre: "Sac", prix: 10000, stock: 5, quantite: 1 }],
      promo: { code: "ETUDIANT10", pourcentage: 10 },
    };
    const withoutPromo = cartReducer(withPromo, retirerPromo());
    expect(withoutPromo.promo).toBeNull();
    const empty = cartReducer(withPromo, viderPanier());
    expect(empty).toEqual(initialState);
  });
});

describe("cartSelectors mémorisés (SL-202)", () => {
  const emptyState = { cart: initialState };
  const smallCartState = {
    cart: {
      ...initialState,
      items: [{ id: 2, titre: "Tajine", prix: 34900, stock: 10, quantite: 1 }],
      promo: null,
    },
  };
  const largeCartWithPromoState = {
    cart: {
      ...initialState,
      items: [
        { id: 1, titre: "Sac", prix: 89000, stock: 6, quantite: 1 },
        { id: 2, titre: "Tajine", prix: 34900, stock: 12, quantite: 2 },
      ],
      promo: { code: "ETUDIANT10", pourcentage: 10 },
    },
  };

  it("calcule le nombre total d'articles", () => {
    expect(selectNombreArticles(emptyState)).toBe(0);
    expect(selectNombreArticles(largeCartWithPromoState)).toBe(3);
  });

  it("calcule le sous-total en centimes entiers sans erreur d'arrondi", () => {
    expect(selectSousTotal(emptyState)).toBe(0);
    expect(selectSousTotal(largeCartWithPromoState)).toBe(89000 + 34900 * 2);
  });

  it("applique la livraison gratuite si panier vide ou >= 500,00 MAD, sinon 35,00 MAD", () => {
    expect(selectLivraison(emptyState)).toBe(0);
    expect(selectLivraison(smallCartState)).toBe(FRAIS_LIVRAISON);
    expect(selectLivraison(largeCartWithPromoState)).toBe(0);
    expect(
      selectLivraison({
        cart: {
          ...initialState,
          items: [{ id: 9, titre: "Exact", prix: LIVRAISON_GRATUITE_DES, stock: 5, quantite: 1 }],
        },
      })
    ).toBe(0);
  });

  it("calcule le montant manquant pour la livraison gratuite", () => {
    expect(selectManquantLivraisonGratuite(emptyState)).toBe(0);
    expect(selectManquantLivraisonGratuite(smallCartState)).toBe(50000 - 34900);
    expect(selectManquantLivraisonGratuite(largeCartWithPromoState)).toBe(0);
  });

  it("calcule la remise et le total TTC correctement", () => {
    // 158800 centimes * 10% = 15880 centimes
    expect(selectRemise(largeCartWithPromoState)).toBe(15880);
    expect(selectTotal(largeCartWithPromoState)).toBe(158800 - 15880);
    expect(selectTotal(smallCartState)).toBe(34900 + FRAIS_LIVRAISON);
  });
});

describe("Utilitaires prix et validation", () => {
  it("formate et convertit correctement les prix entre centimes et MAD", () => {
    expect(parseMadToCentimes("249,90")).toBe(24990);
    expect(parseMadToCentimes("249.5")).toBe(24950);
    expect(formatPrix(24900)).toContain("249,00");
  });

  it("valide le téléphone marocain, le code postal et l'algorithme de Luhn", () => {
    expect(isValidPhoneMA("0612345678")).toBe(true);
    expect(isValidPhoneMA("0512345678")).toBe(true);
    expect(isValidPhoneMA("0123456789")).toBe(false);
    expect(isValidPostalCode("20000")).toBe(true);
    expect(isValidPostalCode("2000")).toBe(false);
    expect(isValidLuhn("4532015112830366")).toBe(true);
    expect(isValidLuhn("4532015112830367")).toBe(false);
  });
});
