// ===== Edit your business details here =====
export const SITE = {
  name: 'Editolabs',
  whatsappNumber: '910000000000',            // country code + number, digits only
  whatsappMessage: 'Hi Editolabs, I would like to know more about your services.',
  email: 'hello@editolabs.com',              // placeholder
  phone: '+91 00000 00000',                  // placeholder
  address: 'Your City, Country',             // placeholder
  chatWebhookUrl: '',                        // n8n webhook URL for the AI agent
  formEndpoint: 'https://ryan-mustang-temporary-collector.trycloudflare.com/webhook/f3fdfc89-2dfa-493e-901c-46a7d12f9f58', // n8n production webhook URL
  social: { instagram: '#', linkedin: '#', youtube: '#', facebook: '#' },
}

// ===== Portfolio: add real projects here. Set placeholder:false when real =====
export const PROJECTS = [
  { name: 'Project Name', desc: 'Short description of the project and the result delivered.', category: 'Website Development', image: '', link: '', placeholder: true },
  { name: 'Project Name', desc: 'Short description of the project and the result delivered.', category: 'QR Digital Menu', image: '', link: '', placeholder: true },
  { name: 'Project Name', desc: 'Short description of the project and the result delivered.', category: 'Video Editing', image: '', link: '', placeholder: true },
]

export const NAV = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Our Work', '#work'],
  ['About Us', '#about'],
  ['Contact', '#contact']
]
