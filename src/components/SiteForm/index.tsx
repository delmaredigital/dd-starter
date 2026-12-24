'use client'

import { FormLoader, type FormStyle } from '@delmaredigital/payload-forms/react'

/**
 * Forms inside a page follow the site's colors, also in dark mode, instead of
 * the design chosen in the form builder. A form's own page, `/forms/<id>`,
 * shows that design.
 */
export const siteFormStyle: FormStyle = {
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
}

export function SiteForm({ id }: { id: string | number }) {
  return (
    <div className="dark:scheme-dark">
      <FormLoader id={id} style={siteFormStyle} />
    </div>
  )
}
