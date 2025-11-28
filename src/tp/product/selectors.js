import { createSelector } from 'reselect';

const Tous_produit = (state) => state.Product;

export const selectProducts = createSelector( [Tous_produit],(p) => p.Product);

export const selectProductSearchResults = createSelector( [Tous_produit],(p) => p.Search);

export const selectProductError = createSelector( [Tous_produit], (p) => p.error);


