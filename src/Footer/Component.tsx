import { getCachedMenu } from '@/utilities/getMenus'
import React from 'react'

import { FooterClient } from './Component.client'

export async function Footer() {
  return <FooterClient menu={await getCachedMenu('footer')} />
}
