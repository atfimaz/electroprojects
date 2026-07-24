import PolicyPage from './PolicyPage';

const policies = {
  shipping: [
    'Orders are dispatched within 24 hours of payment confirmation.',
    'Delivery windows vary by location and selected shipping method.',
    'Expedited shipping options are available for urgent requests.',
  ],
  returns: [
    'Returns are accepted for unused products within 14 days of delivery.',
    'Digital downloads and custom services are non-refundable unless defective.',
    'Customers should contact support before returning any item.',
  ],
  privacy: [
    'MakerHub stores only the data required to fulfill orders, support accounts, and provide services.',
    'We never sell personal information to third parties.',
    'You can request access or deletion of your account data from support.',
  ],
  terms: [
    'By using MakerHub, you agree to use the marketplace responsibly and lawfully.',
    'All product and service content remains the property of their respective owners.',
    'MakerHub may update these terms from time to time to reflect new features or legal requirements.',
  ],
};

export default function PoliciesPage({ type }) {
  const content = policies[type] || policies.privacy;
  const title = type === 'shipping' ? 'Shipping Policy' : type === 'returns' ? 'Return Policy' : type === 'terms' ? 'Terms of Service' : 'Privacy Policy';
  return <PolicyPage title={title} content={content} />;
}
