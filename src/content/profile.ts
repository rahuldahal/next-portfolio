import type { Profile } from './types';

export const profile: Profile = {
  name: 'Rahul Dahal',
  role: 'Co-founder and CTO',
  location: 'Biratnagar, Nepal',
  bio: 'I’m building Yukta Applications, where we make software for schools, cafés, and restaurants. I set the technical direction, work with clients on requirements, and look after backend architecture, performance, and infrastructure.',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/rahuldahal',
      handle: '@rahuldahal',
    },
    { label: 'X', href: 'https://x.com/rdaahal__', handle: '@rdaahal__' },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/rahuldahal',
      handle: 'rahuldahal',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/rdaahal/',
      handle: '@rdaahal',
    },
    {
      label: 'Email',
      href: 'mailto:hi@rahuldahal.com.np',
      handle: 'hi@rahuldahal.com.np',
    },
    { label: 'RSS', href: '/rss.xml', handle: '/rss.xml' },
  ],
};
