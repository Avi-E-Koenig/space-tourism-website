// BEM class names (block__element--modifier) on kebab-case words. ITCSS objects/utilities use o-/u- prefixes, which still match.
export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    // Blank lines group related tokens (colours, fonts, spacing) in the variables partial
    'scss/dollar-variable-empty-line-before': null,
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      { message: 'Use BEM: kebab-case block, optional __element / --modifier' },
    ],
  },
};
