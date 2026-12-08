import { motion } from 'framer-motion'
const float = (d = 0) => ({ animate: { y: [0, -8, 0] }, transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: d } })
export const HeroArt = () => (
  <svg viewBox="0 0 520 440" className="w-full h-auto" role="img" aria-label="Website interface, analytics and creative tools illustration">
    <circle cx="270" cy="220" r="190" fill="#F1F6FF" />
    <motion.g {...float()}>
      <rect x="70" y="80" width="340" height="230" rx="16" fill="#fff" stroke="#E2E8F0" />
      <path d="M70 96a16 16 0 0 1 16-16h308a16 16 0 0 1 16 16v22H70z" fill="#3563E9" />
      <circle cx="90" cy="99" r="4" fill="#fff" opacity=".8" /><circle cx="104" cy="99" r="4" fill="#fff" opacity=".6" /><circle cx="118" cy="99" r="4" fill="#fff" opacity=".4" />
      <rect x="92" y="140" width="150" height="14" rx="7" fill="#17243B" />
      <rect x="92" y="164" width="120" height="8" rx="4" fill="#CBD5E0" /><rect x="92" y="180" width="100" height="8" rx="4" fill="#CBD5E0" />
      <rect x="92" y="204" width="70" height="26" rx="6" fill="#3563E9" />
      <rect x="262" y="140" width="130" height="90" rx="10" fill="#F1F6FF" />
      <path d="M276 215l25-30 22 14 30-42 25 20" fill="none" stroke="#3563E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[92, 160, 228].map(x => <rect key={x} x={x} y="248" width="60" height="44" rx="8" fill="#F1F6FF" />)}
      <rect x="296" y="248" width="96" height="44" rx="8" fill="#F1F6FF" />
    </motion.g>
    <motion.g {...float(1)}>
      <rect x="360" y="40" width="130" height="78" rx="12" fill="#fff" stroke="#E2E8F0" />
      <text x="376" y="66" fontSize="11" fill="#718096" fontFamily="sans-serif">Business growth</text>
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x={378 + i * 20} y={104 - (12 + i * 8)} width="12" height={12 + i * 8} rx="3" fill={i === 4 ? '#3563E9' : '#BFD0FA'} />)}
    </motion.g>
    <motion.g {...float(2)}>
      <rect x="30" y="270" width="150" height="86" rx="12" fill="#17243B" />
      <rect x="44" y="284" width="122" height="38" rx="6" fill="#2B3B58" />
      <path d="M92 296l22 9-22 9z" fill="#fff" />
      <rect x="44" y="332" width="122" height="5" rx="2.5" fill="#3A4C6E" /><rect x="44" y="332" width="70" height="5" rx="2.5" fill="#3563E9" />
    </motion.g>
    <motion.g {...float(1.5)}>
      <rect x="380" y="290" width="104" height="104" rx="14" fill="#fff" stroke="#E2E8F0" />
      <g fill="#17243B"><rect x="396" y="306" width="28" height="28" rx="4" /><rect x="440" y="306" width="28" height="28" rx="4" /><rect x="396" y="350" width="28" height="28" rx="4" /></g>
      <g fill="#fff"><rect x="402" y="312" width="16" height="16" rx="2" /><rect x="446" y="312" width="16" height="16" rx="2" /><rect x="402" y="356" width="16" height="16" rx="2" /></g>
      <g fill="#3563E9"><rect x="440" y="350" width="12" height="12" rx="2" /><rect x="456" y="366" width="12" height="12" rx="2" /></g>
    </motion.g>
    <motion.g {...float(0.5)}>
      <circle cx="250" cy="380" r="30" fill="#3563E9" />
      <path d="M238 380h12m0 0l-5-5m5 5l-5 5m17-12v14" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  </svg>
)
export const AboutArt = () => (
  <svg viewBox="0 0 460 380" className="w-full h-auto" role="img" aria-label="Technology and creativity illustration">
    <rect x="20" y="20" width="420" height="340" rx="28" fill="#F1F6FF" />
    <rect x="60" y="60" width="190" height="140" rx="14" fill="#fff" stroke="#E2E8F0" />
    <path d="M85 100l-20 20 20 20M225 100l20 20-20 20M165 95l-24 50" stroke="#3563E9" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0,5)" />
    <rect x="270" y="60" width="130" height="140" rx="14" fill="#17243B" />
    <circle cx="335" cy="115" r="26" fill="#3563E9" /><path d="M327 105v20l18-10z" fill="#fff" />
    <rect x="286" y="160" width="98" height="6" rx="3" fill="#3A4C6E" /><rect x="286" y="160" width="60" height="6" rx="3" fill="#3563E9" />
    <rect x="60" y="220" width="130" height="100" rx="14" fill="#fff" stroke="#E2E8F0" />
    <circle cx="90" cy="250" r="8" fill="#3563E9" /><circle cx="120" cy="250" r="8" fill="#BFD0FA" /><circle cx="150" cy="250" r="8" fill="#17243B" />
    <rect x="78" y="276" width="94" height="8" rx="4" fill="#CBD5E0" /><rect x="78" y="294" width="64" height="8" rx="4" fill="#CBD5E0" />
    <rect x="210" y="220" width="190" height="100" rx="14" fill="#fff" stroke="#E2E8F0" />
    <circle cx="250" cy="270" r="14" fill="#3563E9" /><circle cx="305" cy="270" r="14" fill="#BFD0FA" /><circle cx="360" cy="270" r="14" fill="#17243B" />
    <path d="M264 270h27M319 270h27" stroke="#718096" strokeWidth="3" strokeDasharray="4 4" />
  </svg>
)
