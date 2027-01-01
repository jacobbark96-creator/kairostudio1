import FranchiseCalculatorPage from '../../../src/page-components/FranchiseCalculatorPage';

export const metadata = {
  title: 'Franchise Calculator',
  description: 'Calculate the upfront and monthly costs to start your own Kairo Studio franchise.',
  alternates: {
    canonical: '/franchise/calculator',
  },
};

export default function Page() {
  return <FranchiseCalculatorPage />;
}
