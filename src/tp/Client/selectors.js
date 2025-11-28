import { createSelector } from 'reselect';

const Tous_CLients = (state) => state.Client;

export const selectClients = createSelector( [Tous_CLients], (c) => c.Client );

export const selectClientSearchResults = createSelector( [Tous_CLients], (c) => c.Find );

export const selectClientError = createSelector( [Tous_CLients], (c) => c.error );


