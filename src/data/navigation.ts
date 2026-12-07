import type { NavigationItem } from '../types';
import { serviceCategories as servicesData } from './yamlLoader';

interface Subcategory {
  name: string;
  slug: string;
}

interface Category {
  category: string;
  slug: string;
  subcategories: Subcategory[];
}

export const mainNavigation: NavigationItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: (servicesData.categories as Category[]).map(category => ({
      label: category.category,
      href: `/services/${category.slug}`,
    })),
  },
  { label: 'Government', href: '/government/departments' },
  { label: 'Statistics', href: '/city-data' },
  { label: 'Projects', href: '/services/infrastructure-public-works' },
  { label: 'Legislative', href: '/government/departments/legislative' },
  { label: 'Transparency', href: '/government/transparency-documents' },
  { label: 'Contact', href: 'mailto:cityofbogo@gmail.com' },
];

export const footerNavigation = {
  mainSections: [
    {
      title: 'About',
      links: [
        { label: 'About BetterBogo', href: '/about' },
        { label: 'Accessibility', href: '/accessibility' },
        {
          label: 'Official Bogo City Website',
          href: 'https://cityofbogocebu.gov.ph',
        },
        {
          label: "Citizen's Charter",
          href: 'https://cityofbogocebu.gov.ph/citizens-charter/',
        },
        {
          label: 'BetterBogo on GitHub',
          href: 'https://github.com/seven-err/betterbogo',
        },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'All Services', href: '/services' },
        ...(servicesData.categories as Category[])
          .slice(0, 6)
          .map(category => ({
            label: category.category,
            href: `/services/${category.slug}`,
          })),
        {
          label: 'Disaster Preparedness',
          href: '/services/disaster-preparedness',
        },
      ],
    },
    {
      title: 'Government',
      links: [
        {
          label: 'Executive Department',
          href: '/government/departments/executive',
        },
        {
          label: '8th Sangguniang Panlungsod',
          href: '/government/departments/legislative',
        },
        {
          label: 'Department & Office Heads',
          href: '/government/departments/department-heads',
        },
        {
          label: '29 Barangays',
          href: '/government/departments/barangays',
        },
        { label: 'Open Data PH', href: 'https://data.gov.ph' },
        { label: 'Freedom of Information', href: 'https://www.foi.gov.ph' },
        {
          label: 'BetterGov.ph',
          href: 'https://bettergov.ph',
        },
      ],
    },
  ],
  // Official City of Bogo channels: facebook.com/lgubogo, @cityofbogocebu,
  // @citygovtofbogo and the city email alias.
  socialLinks: [
    { label: 'Facebook', href: 'https://www.facebook.com/lgubogo' },
    { label: 'X', href: 'https://x.com/cityofbogocebu' },
    { label: 'Instagram', href: 'https://www.instagram.com/citygovtofbogo' },
    { label: 'Email', href: 'mailto:cityofbogo@gmail.com' },
  ],
};
