import { create } from '@storybook/theming';

// Storybook UI chrome: monochrome, matching @i-o/design-system.
export default create({
  base: 'light',
  brandTitle: 'i-o design system (classic)',
  colorPrimary: '#000000',
  colorSecondary: '#000000',
  fontBase: '"Open Sans", Helvetica, Arial, sans-serif'
});
