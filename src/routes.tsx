import type {ComponentType} from 'react';
import {Home} from './pages/Home';
import {Parts} from './pages/Parts';
import {Delivery} from './pages/Delivery';
import {Specials} from './pages/Specials';
import {ServiceCentre} from './pages/ServiceCentre';
import {About} from './pages/About';
import {Contact} from './pages/Contact';
import {NotFound} from './pages/NotFound';

export type Route = {
  path: string;
  /** ≤ 60 characters: what shows as the blue link in Google. */
  title: string;
  /** 140–160 characters: the grey snippet under it. */
  description: string;
  /** Breadcrumb label. */
  name: string;
  Component: ComponentType;
  /** Preloaded and used as the social-share image when set. */
  image?: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
};

export const routes: Route[] = [
  {
    path: '/',
    name: 'Home',
    title: 'Economic Motor Spares & Service Centre | Athlone, Cape Town',
    description:
      'Car parts, batteries and accessories at 91 Belgravia Rd, Athlone. Honest advice, parts sourced for you and delivery across Cape Town. Call 083 696 7278.',
    Component: Home,
    changefreq: 'weekly',
    priority: 1,
  },
  {
    path: '/parts/',
    name: 'Parts',
    title: 'Car Parts in Athlone, Cape Town | Economic Motor Spares',
    description:
      'Clutch kits, brakes, suspension, radiators, batteries, body parts and number plates for Toyota and all popular makes. Belgravia Road, Athlone.',
    Component: Parts,
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/delivery/',
    name: 'Delivery',
    title: 'Car Parts Delivery & Sourcing, Cape Town | Economic Spares',
    description:
      'Order on WhatsApp, pay by EFT and we deliver car parts to your home, work or mechanic across Cape Town. Can’t find a part? We source it.',
    Component: Delivery,
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/specials/',
    name: 'Specials',
    title: 'Car Parts Specials in Athlone | Economic Motor Spares',
    description:
      'This week’s specials on car parts and batteries at Economic Motor Spares, 91 Belgravia Road, Athlone. WhatsApp us to reserve, then collect or get it delivered.',
    Component: Specials,
    changefreq: 'weekly',
    priority: 0.7,
  },
  {
    path: '/service-centre/',
    name: 'Service centre',
    title: 'Motor Spares Service Centre, Athlone | Economic Motor Spares',
    description:
      'Knowledgeable staff, honest advice and help finding the right part, plus sourcing, delivery, batteries and number plates on Belgravia Road, Athlone.',
    Component: ServiceCentre,
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/about/',
    name: 'About',
    title: 'About Economic Motor Spares & Service Centre, Athlone',
    description:
      'An independent motor spares and service centre on Belgravia Road, Athlone: the right parts, honest advice and fast delivery for Cape Town drivers.',
    Component: About,
    changefreq: 'yearly',
    priority: 0.6,
  },
  {
    path: '/contact/',
    name: 'Contact',
    title: 'Contact & Directions: 91 Belgravia Rd, Athlone | Economic',
    description:
      'Visit Economic Motor Spares & Service Centre at 91 Belgravia Road, Athlone, Cape Town. Call 083 696 7278 or 021 696 7278, or WhatsApp for stock and prices.',
    Component: Contact,
    changefreq: 'yearly',
    priority: 0.7,
  },
];

export const notFound: Route = {
  path: '/404/',
  name: 'Page not found',
  title: 'Page not found | Economic Motor Spares & Service Centre',
  description: 'This page could not be found. Browse car parts, delivery and specials at Economic Motor Spares & Service Centre, Athlone, Cape Town.',
  Component: NotFound,
  changefreq: 'yearly',
  priority: 0,
};

export function findRoute(pathname: string): Route {
  // Strip the deploy base (e.g. /Economic-Motor-Spares-website-demo/) first.
  const base = import.meta.env.BASE_URL;
  const local = pathname.startsWith(base) ? `/${pathname.slice(base.length)}` : pathname;
  const p = local.endsWith('/') ? local : `${local}/`;
  return routes.find((r) => r.path === p) ?? notFound;
}
