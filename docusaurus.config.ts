import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'MITRAVIA White Paper',
  tagline: 'Cooperative-first documentation for MITRAVIA and MITRON',
  favicon: 'img/mitravia-mark.svg',

  url: 'https://docs.mitravia.example',
  baseUrl: '/',

  organizationName: 'mitravia',
  projectName: 'white-paper',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    localeConfigs: {
      en: {
        label: 'English',
      },
      id: {
        label: 'Bahasa Indonesia',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: undefined,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        pages: {},
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/mitravia-mark.svg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'MITRAVIA Docs',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'whitePaperSidebar',
          position: 'left',
          label: 'White Paper',
        },
        {
          to: '/docs',
          label: 'Overview',
          position: 'left',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'White Paper',
              to: '/docs',
            },
          ],
        },
        {
          title: 'Sections',
          items: [
            {
              label: 'Tokenomics',
              to: '/docs/tokenomics',
            },
            {
              label: 'Fundraising',
              to: '/docs/fundraising',
            },
            {
              label: 'Technical Spec',
              to: '/docs/technical-contract-spec',
            },
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} MITRAVIA`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
