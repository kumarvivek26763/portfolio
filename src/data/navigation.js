export const SITE_META = {
  brand: 'VK.dev',
  name: 'Vivek Kumar',
  role: 'Java Full Stack Developer',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id)
