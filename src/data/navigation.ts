import { paths } from '../routes/paths';

export const mainNavigation = [
  { label: 'Home', to: paths.home },
  { label: 'About us', to: paths.about },
  { label: 'Products', to: paths.products, hasMenu: true },
  { label: 'Price list', to: paths.priceList },
  { label: 'Distributorship', to: paths.distributorship },
  { label: 'Contact us', to: paths.contact },
];

export const footerNavigation = [
  { label: 'About us', to: paths.about },
  { label: 'Categories', to: paths.categories },
  { label: 'Products', to: paths.products },
  { label: 'Price list', to: paths.priceList },
  { label: 'Distributorship', to: paths.distributorship },
  { label: 'Contact', to: paths.contact },
  { label: 'Privacy policy', to: paths.privacy },
  { label: 'Terms and conditions', to: paths.terms },
];
