import type { Access, CollectionConfig } from 'payload'
import { refreshCaseStudies, refreshPortfolio } from '@/lib/content-cache'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'

const readPublishedOrAdmin: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  return { _status: { equals: 'published' } }
}

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: {
    singular: 'Étude de cas',
    plural: 'Études de cas',
  },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: readPublishedOrAdmin,
    update: isAdmin,
  },
  admin: {
    useAsTitle: 'client',
    defaultColumns: ['order', 'client', 'sector', 'role', '_status'],
    group: 'Portfolio',
  },
  versions: {
    drafts: true,
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc }) => {
        refreshCaseStudies(doc.slug, previousDoc?.slug)
        refreshPortfolio()
      },
    ],
    afterDelete: [
      ({ doc }) => {
        refreshCaseStudies(doc.slug)
        refreshPortfolio()
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'order', label: 'Ordre', type: 'number', required: true },
        { name: 'client', label: 'Client', type: 'text', required: true },
      ],
    },
    { name: 'slug', type: 'slug', useAsSlug: 'client' },
    {
      type: 'row',
      fields: [
        { name: 'sector', label: 'Secteur', type: 'text', required: true },
        { name: 'role', label: 'Rôle', type: 'text', required: true },
      ],
    },
    { name: 'subject', label: 'Sujet de la carte', type: 'text', required: true },
    { name: 'title', label: 'Titre principal', type: 'text', required: true },
    { name: 'summary', label: 'Résumé', type: 'textarea', required: true },
    {
      name: 'visualStyle',
      label: 'Style du placeholder',
      type: 'select',
      required: true,
      defaultValue: 'neutral',
      options: [
        { label: 'Desserts', value: 'desserts' },
        { label: 'Cooperl', value: 'cooperl' },
        { label: 'Chanel', value: 'chanel' },
        { label: 'Groupama', value: 'groupama' },
        { label: 'Sarenza', value: 'sarenza' },
        { label: 'Neutre', value: 'neutral' },
      ],
    },
    {
      name: 'coverImage',
      label: 'Image de couverture',
      type: 'upload',
      relationTo: 'media',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Cadrage',
          fields: [
            { name: 'context', label: 'Contexte', type: 'textarea', required: true },
            { name: 'problem', label: 'Problème', type: 'textarea', required: true },
            {
              name: 'question',
              label: 'Problématique',
              type: 'textarea',
              required: true,
            },
            { name: 'process', label: 'Démarche', type: 'textarea', required: true },
            {
              name: 'processImage',
              label: 'Image de la démarche',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
        {
          label: 'Utilisateurs',
          fields: [
            {
              name: 'users',
              label: 'Personas',
              type: 'array',
              fields: [
                { name: 'icon', label: 'Emoji', type: 'text', required: true },
                { name: 'title', label: 'Titre', type: 'text', required: true },
                { name: 'text', label: 'Description', type: 'textarea', required: true },
              ],
            },
            {
              name: 'insights',
              label: 'Apprentissages / parcours',
              type: 'array',
              fields: [
                { name: 'icon', label: 'Emoji', type: 'text', required: true },
                { name: 'title', label: 'Titre', type: 'text', required: true },
                { name: 'text', label: 'Description', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Écrans',
          fields: [
            {
              name: 'screens',
              label: 'Écrans clés',
              type: 'array',
              fields: [
                { name: 'title', label: 'Titre', type: 'text', required: true },
                { name: 'text', label: 'Description', type: 'textarea', required: true },
                {
                  name: 'punchline',
                  label: 'Phrase forte',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'image',
                  label: 'Capture',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
        {
          label: 'Résultats',
          fields: [
            {
              name: 'results',
              label: 'Chiffres clés',
              type: 'array',
              maxRows: 3,
              fields: [
                { name: 'icon', label: 'Emoji', type: 'text', required: true },
                { name: 'value', label: 'Valeur', type: 'text', required: true },
                { name: 'label', label: 'Libellé', type: 'text', required: true },
              ],
            },
            { name: 'statusLabel', label: 'Badge de statut', type: 'text' },
            { name: 'statusText', label: 'Texte de statut', type: 'textarea' },
          ],
        },
      ],
    },
  ],
}
