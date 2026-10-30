import type { Access, GlobalConfig } from 'payload'
import { refreshPortfolio } from '@/lib/content-cache'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const Portfolio: GlobalConfig = {
  slug: 'portfolio',
  label: 'Contenu du portfolio',
  admin: {
    group: 'Portfolio',
  },
  access: {
    read: () => true,
    update: isAdmin,
  },
  versions: {
    drafts: true,
  },
  hooks: {
    afterChange: [() => refreshPortfolio()],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            { name: 'heroName', label: 'Nom', type: 'text', required: true },
            { name: 'heroTitle', label: 'Titre', type: 'text', required: true },
            { name: 'heroSubtitle', label: 'Sous-titre', type: 'text', required: true },
            {
              name: 'availability',
              label: 'Disponibilité',
              type: 'text',
              required: true,
            },
            {
              name: 'heroPortrait',
              label: 'Portrait du hero',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'heroProduct',
              label: 'Packshot du hero',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'stats',
              label: 'Chiffres clés',
              type: 'array',
              maxRows: 4,
              fields: [
                { name: 'value', label: 'Valeur', type: 'number', required: true },
                { name: 'prefix', label: 'Préfixe', type: 'text' },
                { name: 'suffix', label: 'Suffixe', type: 'text' },
                { name: 'label', label: 'Libellé', type: 'text', required: true },
              ],
            },
            {
              name: 'servicesMarquee',
              label: 'Marquee expertises',
              type: 'array',
              fields: [{ name: 'label', type: 'text', required: true }],
            },
            {
              name: 'clientsMarquee',
              label: 'Marquee clients',
              type: 'array',
              fields: [{ name: 'label', type: 'text', required: true }],
            },
          ],
        },
        {
          label: 'À propos',
          fields: [
            {
              name: 'aboutStatement',
              label: 'Phrase forte',
              type: 'textarea',
              required: true,
            },
            { name: 'profile', label: 'Profil', type: 'textarea', required: true },
            {
              name: 'sectors',
              label: 'Secteurs',
              type: 'array',
              fields: [
                { name: 'icon', label: 'Emoji', type: 'text', required: true },
                { name: 'label', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Expertises',
          fields: [
            {
              name: 'expertises',
              type: 'array',
              fields: [
                { name: 'title', label: 'Titre', type: 'text', required: true },
                { name: 'text', label: 'Description', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Parcours',
          fields: [
            {
              name: 'timeline',
              label: 'Expériences',
              type: 'array',
              maxRows: 4,
              fields: [
                { name: 'title', label: 'Poste', type: 'text', required: true },
                {
                  name: 'companyPeriod',
                  label: 'Entreprise et période',
                  type: 'text',
                  required: true,
                },
                { name: 'text', label: 'Description', type: 'textarea', required: true },
                { name: 'highlight', label: 'Mettre en valeur', type: 'checkbox' },
              ],
            },
          ],
        },
        {
          label: 'Formations',
          fields: [
            {
              name: 'education',
              label: 'Formations',
              type: 'array',
              fields: [
                { name: 'title', label: 'Formation', type: 'text', required: true },
                { name: 'schoolYear', label: 'École et année', type: 'text', required: true },
              ],
            },
            {
              name: 'educationImage',
              label: 'Photo de conférence',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'transitionImage',
              label: 'Image de transition',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            { name: 'email', type: 'email', required: true },
            { name: 'phone', label: 'Téléphone', type: 'text', required: true },
            { name: 'linkedin', label: 'LinkedIn', type: 'text', required: true },
            {
              name: 'contactPortrait',
              label: 'Portrait de contact',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    },
  ],
}
