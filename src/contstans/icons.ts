// Icon mapping untuk navigasi app
export const NAV_ICONS = {
  dashboard: '/icons/appListLinkIcons/Dashboard.svg',
  transactions: '/icons/appListLinkIcons/Transaksi.svg',
  categories: '/icons/appListLinkIcons/Kategori.svg',
  prediction: '/icons/appListLinkIcons/Prediksi.svg',
} as const

export type NavIconKey = keyof typeof NAV_ICONS

// Social media icons (dari folder yang sudah ada)
export const SOCIAL_ICONS = {
  linkedin: '/images/linkedin.svg',
  instagram: '/images/instagram.svg',
  github: '/images/github.svg',
} as const

export type SocialIconKey = keyof typeof SOCIAL_ICONS