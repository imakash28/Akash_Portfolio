export default {
  name: 'certification',
  title: 'Certification',
  type: 'document',
  fields: [
    { name: 'order', title: 'Display Order', type: 'number' },
    { name: 'name', title: 'Certification Name', type: 'string' },
    { name: 'issuer', title: 'Issuer', type: 'string' },
    { name: 'link', title: 'Verification Link', type: 'url' },
    { name: 'image', title: 'Badge Image URL', type: 'url' },
  ],
  orderings: [{ title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
};
