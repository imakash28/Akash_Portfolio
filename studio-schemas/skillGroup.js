export default {
  name: 'skillGroup',
  title: 'Skill Group',
  type: 'document',
  fields: [
    { name: 'order', title: 'Display Order', type: 'number' },
    { name: 'title', title: 'Group Title', type: 'string' },
    {
      name: 'items',
      title: 'Skills',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', type: 'string' },
            { name: 'icon', title: 'Icon URL', type: 'url' },
          ],
        },
      ],
    },
  ],
  orderings: [{ title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
};
