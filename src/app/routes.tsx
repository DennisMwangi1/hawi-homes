import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { Landing } from './pages/Landing';
import { Units } from './pages/Units';
import { UnitDetail } from './pages/UnitDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: 'units', Component: Units },
      { path: 'units/:id', Component: UnitDetail },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
    ],
  },
]);
