import { Route, Routes } from 'react-router';
import { SiteLayout } from '../layouts/SiteLayout';
import { About } from '../pages/About';
import { Categories } from '../pages/Categories';
import { CategoryDetails } from '../pages/CategoryDetails';
import { Contact } from '../pages/Contact';
import { Distributorship } from '../pages/Distributorship';
import { Home } from '../pages/Home';
import { Legal } from '../pages/Legal';
import { NotFound } from '../pages/NotFound';
import { PriceList } from '../pages/PriceList';
import { ProductDetails } from '../pages/ProductDetails';
import { Products } from '../pages/Products';
import { paths } from './paths';

export const AppRoutes = () => (
  <Routes>
    <Route element={<SiteLayout />}>
      <Route path={paths.home} element={<Home />} />
      <Route path={paths.about} element={<About />} />
      <Route path={paths.categories} element={<Categories />} />
      <Route path={paths.category(':slug')} element={<CategoryDetails />} />
      <Route path={paths.products} element={<Products />} />
      <Route path={paths.product(':slug')} element={<ProductDetails />} />
      <Route path={paths.priceList} element={<PriceList />} />
      <Route path={paths.distributorship} element={<Distributorship />} />
      <Route path={paths.contact} element={<Contact />} />
      <Route path={paths.privacy} element={<Legal title="Privacy policy" />} />
      <Route path={paths.terms} element={<Legal title="Terms and conditions" />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
