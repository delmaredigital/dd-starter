import { getCachedMenu } from '@/utilities/getMenus'
import React from 'react'

import { HeaderClient } from './Component.client'

export async function Header() {
  return <HeaderClient menu={await getCachedMenu('header')} />
}
