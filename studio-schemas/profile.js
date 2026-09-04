export default {
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    { name: 'name', title: 'Full Name', type: 'string' },
    { name: 'titles', title: 'Rotating Titles', type: 'array', of: [{ type: 'string' }] },
    { name: 'bio', title: 'Bio Paragraphs', type: 'array', of: [{ type: 'text' }] },
    { name: 'image', title: 'Profile Photo', type: 'image', options: { hotspot: true } },
    { name: 'resume', title: 'Resume PDF', type: 'file', options: { accept: '.pdf' } },
    {
      name: 'social',
      title: 'Social Links',
      type: 'object',
      fields: [
        { name: 'email', type: 'string' },
        { name: 'linkedin', type: 'url' },
        { name: 'github', type: 'url' },
        { name: 'leetcode', type: 'url' },
        { name: 'codechef', type: 'url' },
      ],
    },
    {
      name: 'codingUsernames',
      title: 'Coding Profile Usernames',
      type: 'object',
      fields: [
        { name: 'github', type: 'string' },
        { name: 'leetcode', type: 'string' },
        { name: 'codechef', type: 'string' },
      ],
    },
  ],
};
