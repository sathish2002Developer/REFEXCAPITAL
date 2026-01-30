import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Home = lazy(() => import('../pages/home/page'));
const AboutUs = lazy(() => import('../pages/about-us/page'));
const AabhutiFund = lazy(() => import('../pages/aabhuti-fund/page'));
const Team = lazy(() => import('../pages/team/page'));
const Portfolio = lazy(() => import('../pages/portfolio/page'));
const SubmitBusinessPlan = lazy(() => import('../pages/submit-business-plan/page'));
const Careers = lazy(() => import('../pages/careers/page'));
const ContactUs = lazy(() => import('../pages/contact-us/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about-us',
    element: <AboutUs />,
  },
  {
    path: '/aabhuti-fund',
    element: <AabhutiFund />,
  },
  {
    path: '/team',
    element: <Team />,
  },
  {
    path: '/portfolio',
    element: <Portfolio />,
  },
  {
    path: '/submit-business-plan',
    element: <SubmitBusinessPlan />,
  },
  {
    path: '/careers',
    element: <Careers />,
  },
  {
    path: '/contact-us',
    element: <ContactUs />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
