export default defineAppConfig({
  global: {
    meetingLink: 'mailto:alloubaneabderrahmane0@gmail.com',
    available: true,
  },
  profile: {
    name: 'Alloubane Abderrahmane',
    job: '3rd year Comp sci student',
    email: 'alloubaneabderrahmane0@gmail.com',
    phone: '',
    picture: '/abdo.jpg',
  },
  socials: {
    github: 'https://github.com/abderrahmane-alloubane',
    linkedin: 'https://www.linkedin.com/in/abderrahmane-alloubane-a39438294',
  },
  seo: {
    title: 'Alloubane Abderrahmane — Portfolio',
    description: 'Third-year computer science student turning coffee, code, and ideas into useful software.',
    url: 'https://abderrahmane-alloubane.github.io/portfolio/',
  },
  ui: {
    colors: {
      primary: 'emerald',
      neutral: 'neutral',
    },
    notifications: {
      position: 'top-0 bottom-auto',
    },
    notification: {
      progress: {
        base: 'absolute bottom-0 end-0 start-0 h-0',
        background: 'bg-transparent dark:bg-transparent',
      },
    },
    button: {
      slots: {
        base: 'cursor-pointer',
      },
      defaultVariants: {
        color: 'neutral',
      },
    },
    input: {
      defaultVariants: {
        color: 'neutral',
      },
    },
    textarea: {
      defaultVariants: {
        color: 'neutral',
      },
    },
    icons: {
      loading: 'lucide:loader',
    },
  },
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: '/apple-touch-icon.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: '/favicon-32x32.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: '/favicon-16x16.png',
    },
    {
      rel: 'manifest',
      href: '/site.webmanifest',
    },
  ],
})