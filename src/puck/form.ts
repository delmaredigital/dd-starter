import { createFormBlock } from '@delmaredigital/payload-forms/puck'

/**
 * Shows a form built under Forms in the admin panel, in the editor and on the
 * site. It follows the site's colors, also in dark mode, instead of the design
 * chosen in the form builder. A form's own page, `/forms/<id>`, shows that design.
 */
export const formBlock = createFormBlock({
  style: {
    colorScheme: 'inherit',
    '--pf-bg': 'transparent',
    '--pf-text': 'var(--foreground)',
    '--pf-muted': 'var(--muted-foreground)',
    // Darker than --border, so everyone can see where a field is.
    '--pf-line': 'color-mix(in oklab, var(--foreground) 50%, var(--background))',
    '--pf-soft': 'var(--muted)',
    '--pf-field': 'transparent',
    '--pf-accent': 'var(--primary)',
    '--pf-on-accent': 'var(--primary-foreground)',
    '--pf-mark': 'var(--foreground)',
    '--pf-error': 'var(--destructive-foreground)',
    '--pf-heading-font': 'inherit',
    '--pf-body-font': 'inherit',
    '--pf-radius': 'var(--radius)',
    '--pf-button-radius': 'var(--radius)',
  },
})
