export default {
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    { name: 'order', title: 'Display Order', type: 'number' },
    { name: 'title', title: 'Job Title', type: 'string' },
    { name: 'company', title: 'Company', type: 'string' },
    { name: 'companyLink', title: 'Company Link', type: 'url' },
    { name: 'period', title: 'Period', type: 'string' },
    { name: 'summary', title: 'Context Summary', type: 'text' },
    { name: 'bullets', title: 'Bullet Points', type: 'array', of: [{ type: 'string' }] },
  ],
  orderings: [{ title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
};
