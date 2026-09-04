export default {
  name: 'education',
  title: 'Education',
  type: 'document',
  fields: [
    { name: 'order', title: 'Display Order', type: 'number' },
    { name: 'degree', title: 'Degree', type: 'string' },
    { name: 'institution', title: 'Institution', type: 'string' },
    { name: 'period', title: 'Period', type: 'string' },
    { name: 'detail', title: 'Detail (e.g. CGPA)', type: 'string' },
  ],
  orderings: [{ title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
};
