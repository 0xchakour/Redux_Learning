import React from 'react';
//routage
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import Home from './tp/Home';
//redux
import { Provider } from 'react-redux';
import { store } from './tp/combineReducers';
//css
import './tp/styles/stylesProjet.css';
//client:
import ListClient from './tp/Client/ListClient';
import AddClient from './tp/Client/AddClient';
import SearchClient from './tp/Client/SearchClient';
//produit:
import Ajouter_Product from './tp/product/AddProduct';
import ListProduit from './tp/product/ListProduct';
import SearchProduit from './tp/product/SercheProduct';

export default function App() {

  const Links = [
    { to: '/', nom: 'Home' },
    { to: '/AddClient', nom: 'Ajouter Client' },
    { to: '/ListClient', nom: 'Afficher Clients' },
    { to: '/SearchClient', nom: 'Recherche Client' },
    { to: '/Add_Product', nom: 'Ajouter Produit' },
    { to: '/ListProduit', nom: 'Afficher Produits' },
    { to: '/SearchProduit', nom: 'Recherche Produit' },
  ];

  const routes = [
    { path: '/', element: <Home /> },
    { path: '/AddClient', element: <AddClient /> },
    { path: '/ListClient', element: <ListClient /> },
    { path: '/SearchClient', element: <SearchClient /> },
    { path: '/Add_Product', element: <Ajouter_Product /> },
    { path: '/ListProduit', element: <ListProduit /> },
    { path: '/SearchProduit', element: <SearchProduit /> },
  ];

  return (
    <Provider store={store}>
      <BrowserRouter>

        <nav>
          {Links.map((l) => (
            <Link to={l.to}>{l.nom}</Link>
          ))}
        </nav>

        <Routes>
          {routes.map((r) => (
            <Route  path={r.path} element={r.element} />
          ))}
        </Routes>

      </BrowserRouter>
    </Provider>
  );
}