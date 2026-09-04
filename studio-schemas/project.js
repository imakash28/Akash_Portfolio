export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'order', title: 'Display Order', type: 'number' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'period', title: 'Period', type: 'string' },
    { name: 'bullets', title: 'Bullet Points', type: 'array', of: [{ type: 'string' }] },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'links',
      title: 'Links',
      type: 'object',
      fields: [
        { name: 'code', title: 'Code (GitHub)', type: 'url' },
        { name: 'demo', title: 'Live Demo', type: 'url' },
      ],
    },
  ],
  orderings: [{ title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
};
