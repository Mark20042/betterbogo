import { useParams, useSearchParams } from 'react-router';
import { serviceCategories } from '../data/yamlLoader';
import { normalizeCategorySlug } from '../data/bogoServicesDirectory';
import ServicesDirectory from '../components/services/ServicesDirectory';
import SEO from '../components/SEO';

const Services: React.FC = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();

  const activeSlug = normalizeCategorySlug(
    searchParams.get('category') ?? category
  );
  const categoryData = serviceCategories.categories.find(
    c => c.slug === activeSlug
  );
  const govName = import.meta.env.VITE_GOVERNMENT_NAME || 'City of Bogo, Cebu';

  return (
    <>
      <SEO
        title={categoryData ? categoryData.category : 'Services'}
        description={
          categoryData
            ? categoryData.description
            : `Public services and guides for residents and businesses of the ${govName}.`
        }
        keywords={
          categoryData
            ? `${categoryData.category}, Bogo City, Cebu, government services, public services, local government`
            : 'Bogo City, Cebu, government services, public services, local government'
        }
      />
      <ServicesDirectory initialCategory={category} />
    </>
  );
};

export default Services;
