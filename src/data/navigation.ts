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
  {
    label: 'Services',
    href: '/services',
    children: (servicesData.categories as Category[]).map(category => ({
      label: category.category,
      href: `/services/${category.slug}`,
    })),
  },
  {
    label: 'Government',
    href: '/government/departments',
  },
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
  // Verified official City of Bogo social media links from cityofbogocebu.gov.ph
  socialLinks: [
    { label: 'Facebook', href: 'https://www.facebook.com/lgubogo' },
  ],
};
