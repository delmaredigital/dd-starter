import type { CollectionConfig } from 'payload'
import { betterAuthStrategy, canUpdateOwnFields } from '@delmaredigital/payload-better-auth'
import { admin, isAdmin } from '@/access/admin'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    read: ({ req }) => {
      if (!req.user) return false
      if (isAdmin(req.user)) return true
      return { id: { equals: req.user.id } }
    },
    admin: ({ req }) => isAdmin(req.user),
    create: admin,
    delete: admin,
    // Not the whole record: anyone who may sign up could set `email` and `emailVerified` themselves
    update: canUpdateOwnFields({ allowedFields: ['name', 'image'] }),
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: {
    disableLocalStrategy: true,
    strategies: [betterAuthStrategy()],
  },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true },
    { name: 'emailVerified', type: 'checkbox', defaultValue: false },
    { name: 'name', type: 'text' },
    { name: 'image', type: 'text' },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'user',
      access: {
        update: ({ req }) => isAdmin(req.user),
      },
      options: [
        { label: 'User', value: 'user' },
        { label: 'Admin', value: 'admin' },
      ],
    },
  ],
  timestamps: true,
  versions: false,
  authorship: false,
}
