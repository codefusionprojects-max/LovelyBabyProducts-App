import { useEffect, useRef, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'
const ASSET_BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
const API_ORIGIN = API_BASE.replace(/\/api\/v1\/?$/, '')

function publicAsset(path) {
  return `${ASSET_BASE}${path.startsWith('/') ? path : `/${path}`}`
}

function imageSource(item) {
  if (typeof item === 'string') {
    if (/^https?:\/\//i.test(item)) return item
    if (item.startsWith('/api/v1/')) return `${API_ORIGIN}${item}`
    if (item.startsWith('/')) return publicAsset(item)
    return item === 'official-logo'
      ? publicAsset('/lovely-baby-logo.png')
      : publicAsset(`/media/${item}.jpg`)
  }
  if (item?.url) {
    return imageSource(item.url)
  }
  return ''
}

const paths = {
  arrow: (
    <>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </>
  ),
  phone: (
    <path d="M7.2 3.5 10 8.2 8.5 10c1.2 2.5 3 4.3 5.5 5.5l1.8-1.5 4.7 2.8-.4 3.1c-.2 1-1.1 1.7-2.1 1.6C10.2 20.7 3.3 13.8 2.5 6c-.1-1 .6-1.9 1.6-2.1l3.1-.4Z" />
  ),
  left: <path d="M20 12H5m6 6-6-6 6-6" />,
  chevron: <path d="m8 10 4 4 4-4" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m16 16 4 4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </>
  ),
  heart: <path d="M20.8 8.7c0 4.2-8.8 10.2-8.8 10.2S3.2 13 3.2 8.7a4.5 4.5 0 0 1 8.8-1 4.5 4.5 0 0 1 8.8 1Z" />,
  bag: (
    <>
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8 13-2 8 6-3 6 3-2-8m-6-4 1.4 1.4L14 8" />
    </>
  ),
  flag: <path d="M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0" />,
  shop: (
    <>
      <path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 3 4 3 4.5 0 .5 3 4 3 4.5 0 .5 3 4 3 4.5 0 .5 3 4.5 3 4.5 0M9 20v-5h6v5" />
    </>
  ),
  box: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9M8 5.3l8 4.5" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  eye: (
    <>
      <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  plus: <path d="M5 12h14m-7-7v14" />,
  minus: <path d="M5 12h14" />,
  sparkle: <path d="M12 2c.8 6.4 3.6 9.2 10 10-6.4.8-9.2 3.6-10 10C11.2 15.6 8.4 12.8 2 12c6.4-.8 9.2-3.6 10-10Z" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  truck: (
    <>
      <path d="M3 5h11v12H3zM14 9h4l3 4v4h-7" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" />
    </>
  ),
  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.8 2.8 8 7 10 4.2-2 7-5.2 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  maximize: (
    <>
      <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </>
  ),
}

function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {paths[name]}
    </svg>
  )
}

function Photo({ name, alt, className = '', eager = false }) {
  const [broken, setBroken] = useState(false)
  if (broken) {
    return (
      <span
        className={`grid place-items-center bg-petal p-4 text-center text-sm text-muted ${className}`}
        role="img"
        aria-label={`${alt || 'Photo'} unavailable`}
      >
        Photo unavailable
      </span>
    )
  }
  return (
    <img
      src={
        name === 'official-logo'
          ? publicAsset('/lovely-baby-logo.png')
          : publicAsset(`/media/${name}.jpg`)
      }
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setBroken(true)}
    />
  )
}

const categories = [
  { title: 'Baby Tricycles', slug: 'tricycles', image: 'tricycle', tone: 'bg-[#f9ecef]', accent: 'text-berry', position: 'object-[68%_center]' },
  { title: 'Baby Cradles', slug: 'cradles', image: 'cradle', tone: 'bg-[#edf5f8]', accent: 'text-[#26718f]', position: 'object-center' },
  { title: 'Kids Ride-Ons', slug: 'ride-ons', image: 'ride-on', tone: 'bg-[#fff6df]', accent: 'text-[#a36b16]', position: 'object-[62%_center]' },
  { title: 'New Arrivals', slug: 'new', image: 'sage', tone: 'bg-[#eef3ea]', accent: 'text-[#52734f]', position: 'object-center' },
]

const products = [
  {
    id: 'petal-pedal',
    name: 'Petal Pedal Tricycle',
    category: 'tricycles',
    image: 'tricycle',
    productCode: 'LBP-TRI-001',
    price: 2499,
    old: 2999,
    rating: '4.8',
    badge: 'Save 17%',
    description: 'A rose-pink tricycle concept for little riders and their first adventures.',
    moreDetails: 'Recommended for ages 2–5 years. Sturdy steel frame with anti-slip pedals, a wide comfortable saddle and a rear storage basket for everyday outings.',
    stock: 24,
    features: ['Rose-pink frame with soft grip handlebars', 'Parent push handle for early rides', 'Anti-slip pedals and sturdy wheels', 'Rear storage basket for little treasures'],
  },
  {
    id: 'cloud-nest',
    name: 'Cloud Nest Baby Cradle',
    category: 'cradles',
    image: 'cradle',
    productCode: 'LBP-CRA-001',
    price: 3999,
    old: 0,
    rating: '4.9',
    badge: '',
    description: 'An airy cradle concept with soft blue tones and a natural wood look.',
    moreDetails: 'Recommended for newborns up to 12 months. Smooth natural-finish frame with a breathable mesh side panel and a gentle lockable rocking motion.',
    stock: 15,
    features: ['Breathable mesh side panels', 'Natural wood-look finish', 'Gentle lockable rocking motion', 'Soft, washable mattress cover'],
  },
  {
    id: 'sunny-cruiser',
    name: 'Sunny Cruiser Ride-On',
    category: 'ride-ons',
    image: 'ride-on',
    productCode: 'LBP-RID-001',
    price: 2799,
    old: 3299,
    rating: '4.7',
    badge: 'Save 15%',
    description: 'A sunshine-yellow ride-on concept inspired by classic racing cars.',
    moreDetails: 'Recommended for ages 3–6 years. Foot-to-floor ride-on with a chunky steering wheel, contoured seat and smooth-rolling wheels for indoor and outdoor play.',
    stock: 30,
    features: ['Sunshine-yellow racing-inspired body', 'Chunky easy-grip steering wheel', 'Smooth-rolling wheels', 'Contoured seat for comfortable riding'],
  },
  {
    id: 'sage-stroll',
    name: 'Sage Stroll Tricycle',
    category: 'tricycles',
    image: 'sage',
    productCode: 'LBP-TRI-002',
    price: 0,
    old: 0,
    rating: '4.8',
    badge: 'New',
    description: 'A sage-green tricycle with a comfortable seat and a stable ride for everyday outings.',
    moreDetails: 'Recommended for ages 2–5 years. A sage-green finish on a classic tricycle frame with a padded seat and an easy-to-use parent push bar.',
    stock: 12,
    features: ['Fresh sage-green finish', 'Padded saddle for comfortable rides', 'Parent push bar for longer outings', 'Easy-to-reach pedals'],
  },
  {
    id: 'little-rose',
    name: 'Little Rose Tricycle',
    category: 'tricycles',
    image: 'hero',
    productCode: 'LBP-TRI-004',
    price: 2699,
    old: 3199,
    rating: '4.8',
    badge: 'Bestseller',
    description: 'A balanced, easy-to-control tricycle designed for confident first adventures.',
    moreDetails: 'Recommended for ages 2–5 years. A balanced tricycle concept for confident first rides, designed with an easy-to-control frame and a comfortable saddle.',
    stock: 20,
    features: ['Easy-control tricycle frame', 'Comfortable padded saddle', 'Stable wheels', 'Child-friendly pedals'],
  },
  {
    id: 'dreamtime-cradle',
    name: 'Dreamtime Baby Cradle',
    category: 'cradles',
    image: 'cradle',
    productCode: 'LBP-CRA-002',
    price: 4499,
    old: 4999,
    rating: '4.9',
    badge: 'Save 10%',
    description: 'A comfortable wooden-style cradle with a calm finish for peaceful everyday naps.',
    moreDetails: 'Recommended for newborns up to 12 months. A calm wooden-style cradle concept with a comfortable resting area and an easy-care finish.',
    stock: 16,
    features: ['Wooden-style finish', 'Comfortable cradle bed', 'Gentle resting support', 'Easy-care construction'],
  },
  {
    id: 'mini-adventure',
    name: 'Mini Adventure Ride-On',
    category: 'ride-ons',
    image: 'ride-on',
    productCode: 'LBP-RID-002',
    price: 3199,
    old: 0,
    rating: '4.7',
    badge: 'New',
    description: 'A sturdy and playful ride-on for developing balance, coordination and confidence.',
    moreDetails: 'Recommended for ages 3–6 years. A sturdy foot-to-floor ride-on designed to support balance, coordination and confident everyday play.',
    stock: 22,
    features: ['Sturdy ride-on body', 'Easy-grip steering', 'Smooth rolling wheels', 'Contoured seat'],
  },
  {
    id: 'classic-scout',
    name: 'Classic Scout Tricycle',
    category: 'tricycles',
    image: 'tricycle',
    productCode: 'LBP-TRI-003',
    price: 2899,
    old: 0,
    badge: '',
    description: 'A classic tricycle with a smooth ride and practical proportions for growing children.',
    moreDetails: 'A classic tricycle concept for growing children, with a smooth, practical ride and proportions suited to everyday family outings.',
    stock: 18,
    features: ['Stable tricycle frame', 'Comfortable everyday saddle', 'Easy-to-reach pedals', 'Smooth wheels for outdoor rides'],
  },
]

const exampleOrder = {
  id: 'LBP-DEMO',
  date: new Date(),
  items: [{ product: products[0], quantity: 1 }],
  stage: 2,
}

const stages = ['Order received', 'Packed', 'In transit', 'Delivered']
const dateLabel = (date) =>
  date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

const nav = [
  ['Home', '/'],
  ['Shop', '/shop'],
  ['Tricycles', '/shop/tricycles'],
  ['Baby Cradles', '/shop/cradles'],
  ['About Us', '/about'],
  ['Wholesale / B2B', '/wholesale'],
  ['Contact Us', '/contact'],
]

const heroSlides = [
  {
    name: 'hero',
    alt: 'Indian toddler riding a pink tricycle with their parents in a sunny garden',
    position: 'object-[82%_center]',
    kicker: 'Made in India since 2000',
    title: 'Little Wheels.',
    highlight: 'Big Adventures.',
    copy: 'Discover thoughtfully designed baby products that bring joy to every childhood journey.',
  },
  {
    name: 'tricycle',
    alt: 'Colorful Lovely Baby tricycle designed for children',
    position: 'object-center',
    kicker: 'First rides, made joyful',
    title: 'Ride With.',
    highlight: 'Confidence.',
    copy: 'Stable, colourful tricycles created for safe first adventures and everyday outdoor play.',
  },
  {
    name: 'cradle',
    alt: 'Lovely Baby cradle for infants',
    position: 'object-center',
    kicker: 'Comfort for little dreamers',
    title: 'Peaceful Moments.',
    highlight: 'Gentle Dreams.',
    copy: 'Calm, comfortable cradle designs that help little ones rest and recharge.',
  },
  {
    name: 'ride-on',
    alt: 'Children’s ride-on toy by Lovely Baby Products',
    position: 'object-center',
    kicker: 'Move, imagine, explore',
    title: 'Small Riders.',
    highlight: 'Big Imagination.',
    copy: 'Bright ride-ons that turn everyday play into a world of fun and discovery.',
  },
]

const promos = [
  {
    eyebrow: 'First rides',
    title: 'Baby Tricycles',
    text: 'Stable first rides with colourful, child-friendly designs.',
    icon: 'truck',
    image: 'tricycle',
    link: '/shop/tricycles',
    bg: 'bg-[#fdf0f4]',
    ink: 'text-[#a80b55]',
    position: 'object-[68%_center]',
  },
  {
    eyebrow: 'Peaceful rest',
    title: 'Baby Cradles',
    text: 'Gentle cradle designs for calm, comfortable little moments.',
    icon: 'sparkle',
    image: 'cradle',
    link: '/shop/cradles',
    bg: 'bg-[#edf6fb]',
    ink: 'text-[#17698b]',
    position: 'object-center',
  },
  {
    eyebrow: 'Big imagination',
    title: 'Kids Ride-Ons',
    text: 'Bright ride-ons for movement, discovery and everyday play.',
    icon: 'shop',
    image: 'ride-on',
    link: '/shop/ride-ons',
    bg: 'bg-[#fff5df]',
    ink: 'text-[#8a5a12]',
    position: 'object-[62%_center]',
  },
]

const features = [
  ['award', '25+ Years of Legacy', 'Manufacturing baby products since 2000.', 'Since 2000'],
  ['flag', 'Indian Manufacturing', 'Proudly made in India for growing families.', 'Made locally'],
  ['box', 'Dedicated Product Range', 'Focused on baby tricycles, cradles and children’s products.', '3 core ranges'],
  [
    'shop',
    'Wholesale Business Partnerships',
    'Opportunities for retailers, distributors and resellers.',
    'Grow together',
  ],
]

const reviews = [
  {
    icon: 'sparkle',
    eyebrow: 'Thoughtful design',
    title: 'Made for everyday moments',
    text: 'Explore baby products designed around comfort, practical proportions and the joy of growing independence.',
  },
  {
    icon: 'shield',
    eyebrow: 'Built with care',
    title: 'Confidence in every detail',
    text: 'Discover carefully considered features that support comfortable rides, peaceful rest and everyday play.',
  },
  {
    icon: 'flag',
    eyebrow: 'Made in India',
    title: 'A trusted manufacturing legacy',
    text: 'Lovely Baby Products brings more than 25 years of Indian manufacturing experience to every collection.',
  },
]

const gallery = [
  ['hero', 'Family tricycle ride in the garden', 'Little journeys'],
  ['tricycle', 'Petal pink tricycle concept', 'Made for first adventures'],
  ['workshop', 'Illustrative tricycle workshop scene', 'Crafted with care'],
  ['cradle', 'Cloud Nest cradle concept', 'Comfort for little dreamers'],
  ['sage', 'Sage green tricycle concept', 'Colourful everyday play'],
]

const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16'
const primary =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-berry px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a50650] active:bg-[#900445]'
const secondary =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#e6bad0] bg-white px-5 py-2.5 text-sm font-semibold text-berry transition hover:bg-petal'
const iconButton =
  'relative inline-flex size-11 shrink-0 items-center justify-center rounded-full transition hover:bg-petal'
const field = 'min-h-12 w-full rounded-lg border border-[#ded7df] bg-white px-3 py-2.5 text-sm text-ink'
const money = (value) => `₹${value.toLocaleString('en-IN')}`
const href = (path) => path
const getRoute = () => window.location.pathname || '/'
const navigate = (path) => {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

function Kicker({ children }) {
  return (
    <p className="flex items-center gap-2 text-sm font-bold tracking-[.14em] text-berry uppercase">
      <Icon name="sparkle" size={15} />
      {children}
    </p>
  )
}

function Heading({ label, title, copy }) {
  return (
    <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center text-center lg:mb-10">
      <Kicker>{label}</Kicker>
      <h2 className="mt-2.5 text-3xl font-bold tracking-[-.04em] sm:text-[42px] sm:leading-[1.14]">
        {title}
      </h2>
      {copy && <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{copy}</p>}
    </div>
  )
}

function PageIntro({ label, title, copy, image = 'tricycle', tone = 'petal' }) {
  const tones = {
    petal: 'bg-[linear-gradient(135deg,#fffafb_0%,#fcecf2_100%)]',
    blue: 'bg-[linear-gradient(135deg,#f6fbff_0%,#edf6fb_100%)]',
    gold: 'bg-[linear-gradient(135deg,#fffaf0_0%,#fff0cd_100%)]',
    green: 'bg-[linear-gradient(135deg,#f7faf4_0%,#edf4e8_100%)]',
  }
  return (
    <div className={`${tones[tone] || tones.petal} py-5 sm:py-7 lg:py-9`}>
      <div className={`${wrap} overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/55 shadow-[0_18px_50px_rgba(66,38,55,.07)] backdrop-blur`}>
        <div className="grid min-h-72 items-stretch lg:grid-cols-[58%_42%]">
          <div className="flex flex-col justify-center px-5 py-8 sm:px-9 lg:px-12">
            <a
              href={href('/')}
              className="mb-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-muted hover:text-berry"
            >
              <Icon name="left" size={16} /> Home
            </a>
            <Kicker>{label}</Kicker>
            <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-[-.055em] sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-4 max-w-xl leading-7 text-muted">{copy}</p>
          </div>
          <div className="relative min-h-64 overflow-hidden lg:min-h-full">
            <Photo
              name={image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              eager
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.42),transparent_35%),linear-gradient(0deg,rgba(36,29,41,.10),transparent_45%)]" />
          </div>
        </div>
      </div>
    </div>
  )
}

function LargeProductBanner({ mode = 'home' }) {
  const variants = {
    home: {
      image: 'ride-on',
      kicker: 'For everyday little adventures',
      title: 'A bright start to every ride.',
      copy: 'Explore stable, playful ride-ons designed for safe movement and hours of imagination.',
      link: '/shop/ride-ons',
      action: 'Explore Ride-Ons',
      tone: 'bg-[linear-gradient(135deg,#9b174f_0%,#c00860_58%,#eb6a9d_100%)]',
    },
    shop: {
      image: 'tricycle',
      kicker: 'Save on their next favourite',
      title: 'Made for first adventures.',
      copy: 'Discover colourful tricycles with comfortable seats and child-friendly control.',
      link: '/shop/tricycles',
      action: 'Shop Tricycles',
      tone: 'bg-[linear-gradient(135deg,#2a6078_0%,#3d839f_58%,#86b9cc_100%)]',
    },
  }
  const item = variants[mode] || variants.home
  return (
    <section className={`${wrap} pb-12 lg:pb-16`}>
      <div className={`${item.tone} relative grid min-h-82 overflow-hidden rounded-[1.75rem] text-white shadow-[0_20px_50px_rgba(66,38,55,.16)] md:grid-cols-[58%_42%]`}>
        <div className="relative z-10 flex flex-col items-start justify-center px-6 py-10 sm:px-10 lg:px-12">
          <span className="rounded-full border border-white/35 bg-white/12 px-3 py-2 text-xs font-bold tracking-[0.14em] uppercase backdrop-blur">
            {item.kicker}
          </span>
          <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-[1.08] tracking-[-.045em] sm:text-5xl">
            {item.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/85 sm:text-base">{item.copy}</p>
          <a
            href={href(item.link)}
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-berry shadow-[0_10px_24px_rgba(36,29,41,.16)] transition hover:-translate-y-0.5 hover:bg-[#fff5f8]"
          >
            {item.action} <Icon name="arrow" size={17} />
          </a>
        </div>
        <div className="relative min-h-72 overflow-hidden md:min-h-full">
          <Photo name={item.image} alt="" className="absolute inset-0 h-full w-full object-cover" eager />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(70,17,48,.42),transparent_35%),linear-gradient(0deg,rgba(36,29,41,.12),transparent_50%)]" />
        </div>
      </div>
    </section>
  )
}

function MiniProductBanner({ page }) {
  const configs = {
    shop: { image: 'tricycle', kicker: 'Collection highlight', title: 'Find their first favourite', copy: 'Comfortable, colourful tricycles for new riders.', link: '/shop/tricycles', action: 'Shop Tricycles' },
    product: { image: 'cradle', kicker: 'Restful little moments', title: 'Comfort that feels just right', copy: 'Explore calm cradle designs for peaceful naps.', link: '/shop/cradles', action: 'View Cradles' },
    about: { image: 'workshop', kicker: 'Made since 2000', title: '25+ years of trusted craft', copy: 'Discover the people and purpose behind every product.', link: '/about', action: 'Our Story' },
    wholesale: { image: 'ride-on', kicker: 'Grow together', title: 'Partner with Lovely Baby', copy: 'Trade pricing, catalogue access and distribution support.', link: '/wholesale/dealer', action: 'Become a Dealer' },
    contact: { image: 'sage', kicker: 'We are happy to help', title: 'Questions, orders or partnerships?', copy: 'Speak with the Lovely Baby Products team.', link: '/contact', action: 'Contact Us' },
  }
  const item = configs[page] || configs.shop
  return (
    <section className={`${wrap} pb-8 lg:pb-10`}>
      <a
        href={href(item.link)}
        className="group grid overflow-hidden rounded-2xl border border-[#eadfe5] bg-[#fffafa] shadow-[0_10px_30px_rgba(66,38,55,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(66,38,55,.12)] sm:grid-cols-[180px_1fr]"
      >
        <Photo name={item.image} alt="" className="h-36 w-full object-cover sm:h-full" />
        <div className="flex flex-col items-start justify-center px-5 py-5 sm:px-7">
          <p className="text-[10px] font-bold tracking-[0.16em] text-berry uppercase">{item.kicker}</p>
          <h2 className="mt-1.5 font-heading text-xl font-bold tracking-tight sm:text-2xl">{item.title}</h2>
          <p className="mt-1.5 text-sm leading-6 text-muted">{item.copy}</p>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-berry">
            {item.action} <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </a>
    </section>
  )
}

function AboutIntro() {
  return (
    <section className="relative overflow-hidden border-b border-[#eee2e8] bg-[linear-gradient(135deg,#fffafb_0%,#fff7fa_58%,#f2f8fb_100%)] py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute -top-28 right-[8%] size-72 rounded-full border-[36px] border-[#efbed3]/18" />
      <div className={`${wrap} relative grid items-end gap-8 lg:grid-cols-[1fr_340px]`}>
        <div>
          <a
            href={href('/')}
            className="mb-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition hover:text-berry"
          >
            <Icon name="left" size={16} /> Home
          </a>
          <Kicker>Made in India</Kicker>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-.055em] sm:text-6xl lg:text-[72px]">
            About Lovely Baby Products
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Bringing Happiness to Every Little Journey.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:pb-2">
          <div className="rounded-2xl border border-white/80 bg-white/75 p-5 backdrop-blur-sm">
            <strong className="block font-heading text-3xl font-bold tracking-tight text-berry">25+</strong>
            <span className="mt-1 block text-xs font-bold tracking-[0.08em] text-muted uppercase">Years of experience</span>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/75 p-5 backdrop-blur-sm">
            <strong className="block font-heading text-3xl font-bold tracking-tight text-[#12648d]">3</strong>
            <span className="mt-1 block text-xs font-bold tracking-[0.08em] text-muted uppercase">Core product ranges</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Price({ product }) {
  const discount = product.price > 0 && product.old > product.price
    ? Math.round(((product.old - product.price) / product.old) * 100)
    : 0
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <strong className="font-heading text-lg font-bold tracking-[-.02em] text-ink sm:text-xl">
        {product.price ? money(product.price) : 'Enquiry only'}
      </strong>
      {product.old > 0 && <del className="text-sm font-medium text-[#9b9298]">{money(product.old)}</del>}
      {discount > 0 && <span className="rounded-full bg-[#fff0f3] px-2 py-1 text-xs font-bold text-berry">{discount}% off</span>}
    </div>
  )
}

function ProductCard({ product, saved, toggle, add, index = 0 }) {
  const category = categories.find((item) => item.slug === product.category)
  const details = href(`/product/${product.id}`)
  return (
    <article
      className="product-card group flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-[#eadfe5] bg-white shadow-[0_8px_24px_rgba(66,38,55,.06)] transition duration-300 hover:-translate-y-1 hover:border-[#dfc1cf] hover:shadow-[0_18px_38px_rgba(66,38,55,.12)]"
      style={{ animationDelay: `${(index % 4) * 90}ms` }}
    >
      <div className={`relative overflow-hidden ${category?.tone || 'bg-petal'}`}>
        <a href={details} className="-outline-offset-4 block overflow-hidden">
          <Photo
            key={product.image}
            name={product.image}
            alt={product.name}
            className="aspect-[1.08] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        </a>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,transparent,rgba(36,29,41,.08))]" />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 z-10 rounded-full border border-white/80 px-2.5 py-1 text-[11px] leading-4 font-bold shadow-[0_4px_12px_rgba(66,38,55,.10)] backdrop-blur-sm ${product.old ? 'bg-[#8c174d] text-white' : 'bg-[#eff7ee] text-[#28543a]'}`}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          className={`absolute top-3 right-3 z-20 inline-flex size-11 shrink-0 items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(66,38,55,.18)] backdrop-blur-sm transition duration-200 ${saved ? 'border-berry bg-berry text-white [&_svg]:fill-current hover:bg-[#a50650]' : 'border-white/90 bg-white/95 text-[#504752] hover:-translate-y-0.5 hover:border-[#e6b9ce] hover:text-berry'}`}
          title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-label={`${saved ? 'Remove from wishlist:' : 'Save to wishlist:'} ${product.name}`}
          aria-pressed={saved}
          onClick={toggle}
        >
          <Icon name="heart" size={20} />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-4 pt-4 pb-4 sm:px-5 sm:pt-5 sm:pb-5">
        <p className="text-[11px] font-bold tracking-[0.14em] text-berry uppercase">{category?.title}</p>
        <h3 className="mt-2 min-h-11.5 font-heading text-[17px] leading-[1.35] font-bold tracking-tight sm:text-[18px]">
          <a className="inline-flex items-center transition hover:text-berry" href={details}>
            {product.name}
          </a>
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff7df] px-2 py-1 font-bold text-[#785117]">
            <span className="text-[#e0a11a]" aria-hidden="true">★</span>
            {product.rating}
          </span>
          <span>Product rating</span>
        </p>
        <div className="mt-4 border-t border-[#eee4eb] pt-3">
          <Price product={product} />
          <p className="mt-1 text-xs leading-5 text-muted">
            {product.price ? 'Inclusive of applicable taxes' : 'Contact for pricing'}
          </p>
        </div>
        {product.price ? (
          <button type="button" className={`${primary} mt-4 w-full min-h-12! px-3! shadow-[0_8px_18px_rgba(192,8,96,.14)] transition duration-200 hover:-translate-y-0.5`} onClick={add}>
            <Icon name="bag" size={17} /> Add to Cart
          </button>
        ) : (
          <a
            className={`${secondary} mt-4 w-full min-h-12! px-3! transition duration-200 hover:-translate-y-0.5`}
            href={href(`/wholesale/${product.category}`)}
          >
            Enquire Now <Icon name="arrow" size={16} />
          </a>
        )}
        <div className="flex items-center justify-between gap-1">
          <a
            href={details}
            className="group/details inline-flex min-h-12 items-center gap-2 text-sm font-bold text-muted transition hover:text-berry"
          >
            View Details
            <span className="transition-transform duration-300 group-hover/details:translate-x-1" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function EnquiryForm({ kind, category }) {
  const [done, setDone] = useState(false)
  const contact = kind === 'contact'
  function submit(event) {
    event.preventDefault()
    setDone(true)
  }
  if (done) {
    return (
      <div className="relative overflow-hidden rounded-[1.35rem] border border-[#eadfe5] bg-white p-7 shadow-[0_16px_38px_rgba(66,38,55,.09)] sm:p-9">
        <div className="absolute -top-16 -right-16 size-40 rounded-full bg-petal" />
        <div className="relative mb-5 grid size-14 place-items-center rounded-2xl bg-petal text-berry">
          <Icon name="check" size={24} />
        </div>
        <h3 className="relative text-2xl font-bold">Form preview complete</h3>
        <p className="relative mt-3 max-w-md leading-7 text-muted">
          Thank you for completing the preview. Your information was not saved or sent.
        </p>
        <button type="button" className={`${secondary} relative mt-6 rounded-xl`} onClick={() => setDone(false)}>
          Submit another enquiry
        </button>
      </div>
    )
  }
  return (
    <form onSubmit={submit} className="rounded-[1.35rem] border border-[#eadfe5] bg-white p-5 shadow-[0_16px_38px_rgba(66,38,55,.09)] sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#eee4eb] pb-5">
        <div>
          <p className="text-[10px] font-bold tracking-[0.14em] text-berry uppercase">Business enquiry</p>
          <h3 className="mt-1 font-heading text-xl font-bold sm:text-2xl">
            {contact
              ? 'Send a message'
              : kind === 'catalogue'
                ? 'Request a wholesale catalogue'
                : 'Wholesale enquiry'}
          </h3>
        </div>
        <span className="hidden rounded-full bg-[#edf7ee] px-3 py-1.5 text-xs font-bold text-[#35603c] sm:inline-flex">
          Preview
        </span>
      </div>
      <p className="mb-5 rounded-lg bg-[#f8f5f7] px-3 py-2 text-xs leading-5 text-muted">
        Preview form. Details are not saved or sent.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ['Full Name', 'text', 'name'],
          ...(!contact ? [['Business Name', 'text', 'organization']] : []),
          ['Mobile Number', 'tel', 'tel'],
          ['Email Address', 'email', 'email'],
          ...(!contact ? [['City / State', 'text', 'address-level1']] : []),
        ].map(([name, type, autoComplete]) => (
          <label key={name} className="group grid gap-2 text-xs font-bold tracking-[0.02em] text-[#514653]">
            {name}
            <input
              className={`${field} rounded-xl border-[#dfd5dc] bg-[#fffafa] transition duration-200 placeholder:text-[#a99fa5] focus:border-berry focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c00860]/8`}
              type={type}
              name={name}
              autoComplete={autoComplete}
              required
            />
          </label>
        ))}
        {!contact && (
          <>
            <label className="grid gap-1.5 text-sm font-semibold">
              Business Type
              <select className={`${field} rounded-xl border-[#dfd5dc] bg-[#fffafa] focus:border-berry focus:outline-none focus:ring-4 focus:ring-[#c00860]/8`} name="businessType" defaultValue="" required>
                <option value="" disabled>
                  Select business type
                </option>
                {[
                  'Toy shop',
                  'Baby product store',
                  'Retailer',
                  'Wholesaler',
                  'Distributor',
                  'Online reseller',
                  'Other',
                ].map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
              Interested Product Category
              <select className={`${field} rounded-xl border-[#dfd5dc] bg-[#fffafa] focus:border-berry focus:outline-none focus:ring-4 focus:ring-[#c00860]/8`} name="category" defaultValue={category || ''} required>
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                  </option>
                ))}
                <option value="all">Multiple categories</option>
              </select>
            </label>
          </>
        )}
        <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
          Message
          <textarea
            className={`${field} min-h-28 resize-y rounded-xl border-[#dfd5dc] bg-[#fffafa] transition focus:border-berry focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c00860]/8`}
            name="message"
            placeholder="Tell us what you’re looking for"
            required
          />
        </label>
      </div>
      <button className={`${primary} mt-5 w-full rounded-xl shadow-[0_10px_24px_rgba(192,8,96,.16)] transition duration-200 hover:-translate-y-0.5 sm:w-auto`} type="submit">
        {contact ? 'Submit Message' : kind === 'catalogue' ? 'Request Catalogue' : 'Submit Enquiry'}{' '}
        <Icon name="arrow" size={17} />
      </button>
    </form>
  )
}

function Wholesale({ home = false, mode = '' }) {
  return (
    <section className={`wholesale-enter relative overflow-hidden bg-[linear-gradient(135deg,#fdf1f6_0%,#fffafa_58%,#f2f6ef_100%)] py-12 lg:py-16 ${home ? 'scroll-mt-28' : ''}`}>
      <div className="pointer-events-none absolute -top-24 left-[8%] size-72 rounded-full bg-[#efbed3]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-[5%] bottom-[-8rem] size-72 rounded-full bg-[#c3d9c7]/25 blur-3xl" />
      <div className={`${wrap} relative grid items-start gap-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-15`}>
        <div className="lg:sticky lg:top-6 lg:pt-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e7c1d2] bg-white/80 px-3 py-2 text-[10px] font-bold tracking-[0.14em] text-berry uppercase shadow-sm">
            <Icon name="shop" size={15} /> For business partners
          </span>
          <h2 className="mt-5 max-w-xl text-[36px] leading-[1.08] font-bold tracking-[-.045em] sm:text-[46px] sm:leading-[1.12]">
            Grow Your Business With Lovely Baby Products.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted sm:text-base">
            Looking for a reliable baby products manufacturing partner? Explore wholesale and
            distribution opportunities with Lovely Baby Products.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[
              'Toy shops',
              'Baby product stores',
              'Retailers',
              'Wholesalers',
              'Distributors',
              'Online resellers',
            ].map((type) => (
              <span
                key={type}
                className="flex min-h-11 items-center rounded-xl border border-white/90 bg-white/85 px-3 text-xs font-bold text-ink shadow-[0_6px_18px_rgba(66,38,55,.06)] transition duration-200 hover:-translate-y-0.5 hover:border-[#dfbfd0] hover:text-berry"
              >
                <span className="mr-2 size-1.5 shrink-0 rounded-full bg-berry" />
                {type}
              </span>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={`${primary} rounded-xl shadow-[0_10px_24px_rgba(192,8,96,.16)] transition duration-200 hover:-translate-y-0.5`} href={href('/wholesale/dealer')}>
              Become a Dealer <Icon name="arrow" size={17} />
            </a>
            <a className={`${secondary} rounded-xl transition duration-200 hover:-translate-y-0.5`} href={href('/wholesale/catalogue')}>
              Request Wholesale Catalogue
            </a>
            <a
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-berry"
              href={href('/contact')}
            >
              Contact Our Team
              <span className="transition-transform duration-200 group-hover:translate-x-1"><Icon name="arrow" size={17} /></span>
            </a>
          </div>
        </div>
        <EnquiryForm
          key={mode}
          kind={mode}
          category={categories.some((item) => item.slug === mode) ? mode : undefined}
        />
      </div>
    </section>
  )
}

function Story({ home = false }) {
  return (
    <section className={`${wrap} py-12 lg:py-18`}>
      <div className="overflow-hidden rounded-[1.75rem] border border-[#eee2e8] bg-white shadow-[0_18px_50px_rgba(66,38,55,.08)]">
        <div className="grid items-stretch lg:grid-cols-2">
          <div className="relative min-h-80 overflow-hidden bg-petal lg:min-h-[520px]">
            <Photo
              name="workshop"
              alt="Illustrative photo of an Indian workshop worker assembling a pink tricycle"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,transparent,rgba(36,29,41,.52))]" />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl border border-white/30 bg-[#241d29]/55 px-4 py-3 text-white backdrop-blur-md">
              <span className="grid size-9 place-items-center rounded-full bg-white/15">
                <Icon name="award" size={18} />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-[0.14em] uppercase opacity-75">Manufacturing legacy</p>
                <p className="mt-0.5 text-sm font-bold">Est. 2000 · Made in India</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
            <Kicker>Meet the manufacturer</Kicker>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-.045em] sm:text-[44px]">
              Growing With Generations Since 2000.
            </h2>
            <p className="mt-5 leading-8 text-muted">
              Lovely Baby Products is an Indian manufacturer specialising in baby tricycles and baby
              cradles. We bring more than 25 years of manufacturing experience to a focused range of
              products for growing families.
            </p>
            <a href={href(home ? '/about' : '/wholesale')} className={`${primary} mt-6`}>
              {home ? 'Discover Our Story' : 'Explore Wholesale'} <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>
        <div className="grid gap-px border-t border-[#eee2e8] bg-[#eee2e8] md:grid-cols-3">
          {[
            [
              'award',
              'Manufacturing since 2000',
              'More than 25 years of experience making children’s products in India.',
            ],
            [
              'box',
              'What we make',
              'Baby tricycles and cradles are at the centre of our range, alongside children’s ride-on products.',
            ],
            [
              'shop',
              'Who we work with',
              'Retailers, toy shops, baby product stores, distributors and online resellers can enquire about wholesale.',
            ],
          ].map(([icon, title, copy]) => (
            <article key={title} className="group bg-white p-6 transition duration-300 hover:bg-[#fffafb] sm:p-8">
              <span className="grid size-11 place-items-center rounded-xl bg-petal text-berry transition group-hover:bg-berry group-hover:text-white">
                <Icon name={icon} size={21} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#f6fbff_0%,#fffafa_58%,#fdf3f7_100%)] py-12 lg:py-15">
      <div className="pointer-events-none absolute -top-24 left-[10%] size-64 rounded-full bg-[#bcdcf0]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-[6%] bottom-[-7rem] size-72 rounded-full bg-[#efbed3]/18 blur-3xl" />
      <div className={`${wrap} relative`}>
        <Heading label="The lovely difference" title="Why Choose Lovely Baby Products?" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([icon, title, text, note], index) => (
            <article
              key={title}
              className="feature-card group relative min-h-72 overflow-hidden rounded-[1.35rem] border border-[#e7edf1] bg-white/90 p-5 shadow-[0_12px_32px_rgba(66,38,55,.07)] transition duration-500 hover:-translate-y-2 hover:border-[#cfdde8] hover:shadow-[0_22px_44px_rgba(66,38,55,.13)] sm:p-6"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="absolute -top-14 -right-14 size-36 rounded-full bg-[#edf7f8] transition duration-700 group-hover:scale-[1.45] group-hover:bg-[#fcecf2]" />
              <span className="relative grid size-13 place-items-center rounded-2xl border border-[#d6e7ef] bg-[#eff8ff] text-[#12648d] shadow-[0_8px_18px_rgba(18,100,141,.08)] transition duration-300 group-hover:-rotate-3 group-hover:scale-105 group-hover:border-berry/20 group-hover:bg-berry group-hover:text-white">
                <Icon name={icon} size={22} />
              </span>
              <p className="relative mt-6 text-[10px] font-bold tracking-[0.14em] text-[#12648d] uppercase transition group-hover:text-berry">
                {note}
              </p>
              <h3 className="relative mt-2 font-heading text-lg leading-snug font-bold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="relative mt-3 text-sm leading-7 text-muted">{text}</p>
              <span className="absolute bottom-5 left-5 h-1 w-10 origin-left rounded-full bg-[linear-gradient(90deg,#9bd0e3_0%,#efbed3_55%,transparent_100%)] opacity-45 transition-all duration-500 group-hover:w-[calc(100%-2.5rem)] group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const [items, setItems] = useState([])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    let cancelled = false
    async function loadReviews() {
      try {
        const listResponse = await fetch(`${API_BASE}/products?limit=100`)
        if (!listResponse.ok) return
        const listData = await listResponse.json()
        const products = listData?.data?.products || listData?.products || []
        const detailResults = await Promise.all(
          products.slice(0, 5).map(async (product) => {
            try {
              const response = await fetch(`${API_BASE}/products/${product._id}`)
              if (!response.ok) return null
              const data = await response.json()
              return data?.data?.product || data?.product || null
            } catch {
              return null
            }
          }),
        )
        if (cancelled) return
        const reviewsFromApi = detailResults
          .flatMap((product) => (product?.reviews || []).map((review) => ({
            name: review.user?.name || 'Lovely Baby customer',
            rating: Number(review.rating) || 0,
            comment: review.comment,
            product: product.name,
          })))
          .filter((review) => review.comment && review.rating > 0)
          .slice(0, 5)
        setItems(reviewsFromApi)
      } catch {
        if (!cancelled) setItems([])
      }
    }
    loadReviews()
    return () => { cancelled = true }
  }, [])

  const review = items[index]
  const change = (direction) => {
    if (!items.length) return
    setIndex((current) => (current + direction + items.length) % items.length)
  }

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fffafa_0%,#fdf3f7_52%,#f4f7f1_100%)] py-13 lg:py-17">
      <div className="pointer-events-none absolute -top-28 left-[12%] size-72 rounded-full bg-[#efbed3]/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[8%] -bottom-32 size-72 rounded-full bg-[#c0d8c5]/20 blur-3xl" />
      <div className={`${wrap} relative`}>
      <Heading
        label="Kind words"
        title="Little Moments, Lovely Stories"
        copy="Real product experiences shared through the Lovely Baby collection."
      />
      {review ? (
        <div className="mx-auto max-w-4xl">
          <div className="group relative overflow-hidden rounded-[1.6rem] border border-[#eadfe5] bg-white/95 p-6 shadow-[0_18px_44px_rgba(66,38,55,.10)] transition duration-500 hover:-translate-y-1 hover:border-[#dfbfd0] hover:shadow-[0_24px_52px_rgba(66,38,55,.15)] sm:p-9">
            <div className="absolute -top-20 -right-20 size-52 rounded-full bg-petal/70 transition duration-700 group-hover:scale-125" />
            <div className="absolute bottom-[-5rem] left-[-4rem] size-40 rounded-full bg-[#edf5ed] transition duration-700 group-hover:scale-125" />
            <div className="relative" key={review.name}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-[#d99a18]" aria-label={`${review.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`text-lg transition ${star <= review.rating ? 'scale-100 text-[#d99a18]' : 'text-[#ddd4d8]'}`}
                      aria-hidden="true"
                    >
                      ★
                    </span>
                  ))}
                  <span className="ml-2 text-xs font-bold text-muted">{review.rating.toFixed(1)} / 5</span>
                </div>
                <span className="hidden rounded-full bg-[#edf7ee] px-3 py-1.5 text-xs font-bold text-[#35603c] sm:inline-flex">
                  Product review
                </span>
              </div>
              <blockquote className="mt-7 max-w-3xl font-heading text-xl leading-[1.55] font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                “{review.comment}”
              </blockquote>
              <div className="mt-7 flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-white bg-[#f4d9e6] text-sm font-bold text-berry shadow-[0_8px_18px_rgba(66,38,55,.12)]" aria-hidden="true">
                  {review.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-ink">{review.name}</p>
                  <p className="mt-0.5 truncate text-sm text-muted">{review.product}</p>
                </div>
              </div>
            </div>
          </div>
          {items.length > 1 && (
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5" aria-label={`Review ${index + 1} of ${items.length}`}>
                {items.map((item, dotIndex) => (
                  <button
                    type="button"
                    key={`${item.name}-${dotIndex}`}
                    aria-label={`Show review ${dotIndex + 1}`}
                    aria-current={dotIndex === index ? 'true' : undefined}
                    onClick={() => setIndex(dotIndex)}
                    className={`h-2 rounded-full transition-all duration-300 ${dotIndex === index ? 'w-8 bg-berry' : 'w-2 bg-[#d9c7d1] hover:bg-[#b98ea6]'}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" className="inline-flex size-11 items-center justify-center rounded-full border border-[#e6bad0] bg-white text-berry shadow-sm transition duration-200 hover:-translate-x-0.5 hover:border-berry hover:bg-petal" aria-label="Previous review" onClick={() => change(-1)}>
                  <Icon name="left" size={19} />
                </button>
                <button type="button" className="inline-flex size-11 items-center justify-center rounded-full border border-berry bg-berry text-white shadow-[0_8px_18px_rgba(192,8,96,.16)] transition duration-200 hover:translate-x-0.5 hover:bg-[#a50650]" aria-label="Next review" onClick={() => change(1)}>
                  <Icon name="arrow" size={19} />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mx-auto max-w-2xl rounded-[1.35rem] border border-[#eadfe5] bg-white p-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-petal text-berry"><Icon name="heart" size={20} /></span>
          <p className="mt-4 font-heading text-lg font-bold">Customer reviews will appear here</p>
          <p className="mt-2 text-sm leading-6 text-muted">Verified product feedback will be displayed when available.</p>
        </div>
      )}
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <div className="rounded-[1.25rem] border border-white/80 bg-white/75 p-4 shadow-[0_14px_34px_rgba(66,38,55,.08)] backdrop-blur-sm sm:p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-berry shadow-[0_6px_16px_rgba(192,8,96,.10)]">
          <Icon name="mail" size={18} />
        </span>
        <div>
          <h2 className="font-heading text-lg font-bold text-ink">Lovely little updates</h2>
          <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
            Product launches and collection news. Preview only — no email is stored or sent.
          </p>
        </div>
      </div>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          setDone(true)
        }}
      >
        <label className="sr-only" htmlFor="newsletter-email">
          Newsletter email address
        </label>
        <input
          className={`${field} min-w-0 flex-1 rounded-xl border-[#decbd5] bg-white/95 pr-3 transition placeholder:text-[#a69aa1] focus:border-berry focus:outline-none focus:ring-4 focus:ring-[#c00860]/10`}
          id="newsletter-email"
          type="email"
          autoComplete="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setDone(false)
          }}
        />
        <button type="submit" className={`${primary} min-h-12 shrink-0 rounded-xl px-4 shadow-[0_8px_20px_rgba(192,8,96,.16)] transition duration-200 hover:-translate-y-0.5 sm:px-5`}>
          Subscribe <span aria-hidden="true" className="hidden sm:inline">→</span>
        </button>
      </form>
      {done && (
        <p role="status" className="mt-3 flex items-center gap-2 rounded-lg bg-[#fff0f5] px-3 py-2 text-sm font-semibold text-berry">
          <Icon name="check" size={16} /> Preview complete. You haven’t been subscribed.
        </p>
      )}
    </div>
  )
}

function Dialog({ title, onClose, children, wide }) {
  const ref = useRef(null)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="overlay-title"
      className={`fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-full overflow-y-auto bg-white p-0 text-ink shadow-2xl backdrop:bg-[#251524]/45 ${wide ? 'sm:w-147.5' : 'sm:w-113.75'}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect()
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          ) {
            onClose()
          }
        }
      }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#eedfe7] bg-white px-5 py-3 sm:px-7">
        <h2 id="overlay-title" className="text-xl font-semibold">
          {title}
        </h2>
        <button className={iconButton} type="button" onClick={onClose} aria-label="Close panel">
          <Icon name="close" />
        </button>
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </dialog>
  )
}

function ProductGallery({ product }) {
  const [active, setActive] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [mainFailed, setMainFailed] = useState(false)
  const apiImages = Array.isArray(product.images)
    ? product.images.map((image) => (typeof image === 'string' ? image : image.url)).filter(Boolean)
    : []
  const fallbackImages = [product.image, product.category === 'tricycles' ? 'hero' : product.category === 'cradles' ? 'cradle' : 'ride-on']
  const images = [...new Set([...(apiImages.length ? apiImages : fallbackImages), ...fallbackImages])]
    .filter(Boolean)
    .slice(0, 5)
  const current = active < images.length ? images[active] : images[0]
  const change = (direction) => {
    setMainFailed(false)
    setActive((index) => (index + direction + images.length) % images.length)
  }

  return (
    <>
      <div className="grid gap-3 md:grid-cols-[76px_minmax(0,1fr)] lg:grid-cols-[82px_minmax(0,1fr)]">
        <div className="order-2 flex snap-x gap-2 overflow-x-auto pb-1 md:order-1 md:flex-col md:overflow-visible md:pb-0">
          {images.map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              aria-label={`View image ${index + 1}`}
              aria-current={active === index ? 'true' : undefined}
              onClick={() => {
                setMainFailed(false)
                setActive(index)
              }}
              className={`h-16 w-16 shrink-0 snap-start overflow-hidden rounded-xl border-2 bg-[#faf7f8] transition md:h-[76px] md:w-[76px] ${active === index ? 'border-berry shadow-[0_6px_16px_rgba(192,8,96,.14)]' : 'border-[#eadfe5] hover:border-[#d7bac8]'}`}
            >
              <img src={imageSource(image)} alt="" className="h-full w-full object-cover" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} />
            </button>
          ))}
        </div>
        <div className="group relative order-1 overflow-hidden rounded-[1.35rem] border border-[#eadfe5] bg-[#faf7f8] md:order-2">
          <img
            src={mainFailed ? publicAsset('/lovely-baby-logo.png') : imageSource(current)}
            alt={product.name}
            className="aspect-[1.08] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] md:aspect-[.96]"
            onError={() => setMainFailed(true)}
          />
          {product.badge && (
            <span className="absolute top-4 left-4 rounded-full border border-white/80 bg-[#eff7ee] px-3 py-1.5 text-xs font-bold text-[#28543a] shadow-sm">
              {product.badge}
            </span>
          )}
          <div className="absolute bottom-4 left-4 max-w-[68%] rounded-xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-[0_8px_22px_rgba(66,38,55,.16)] backdrop-blur-sm">
            <p className="text-[10px] font-bold tracking-[0.12em] text-berry uppercase">
              {categories.find((item) => item.slug === product.category)?.title}
            </p>
            <p className="mt-0.5 line-clamp-2 text-sm font-bold leading-5 text-ink sm:text-base">
              {product.name}
            </p>
          </div>
          {images.length > 1 && (
            <>
              <button type="button" aria-label="Previous image" onClick={() => change(-1)} className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/90 bg-white/95 text-ink shadow-lg transition hover:bg-berry hover:text-white">
                <Icon name="left" size={18} />
              </button>
              <button type="button" aria-label="Next image" onClick={() => change(1)} className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/90 bg-white/95 text-ink shadow-lg transition hover:bg-berry hover:text-white">
                <Icon name="arrow" size={18} />
              </button>
            </>
          )}
          <button type="button" onClick={() => setFullscreen(true)} aria-label="Open fullscreen image" className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-xl border border-white/80 bg-white/95 px-3.5 py-2.5 text-sm font-bold text-ink shadow-[0_8px_22px_rgba(66,38,55,.16)] backdrop-blur-sm">
            <Icon name="maximize" size={17} /> Fullscreen
          </button>
        </div>
      </div>
      {fullscreen && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#241e25]/95 p-4" role="dialog" aria-modal="true" aria-label={`${product.name} image preview`}>
          <button type="button" onClick={() => setFullscreen(false)} className="absolute top-5 right-5 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-lg" aria-label="Close fullscreen image">
            <Icon name="close" size={20} />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => change(-1)} className="absolute left-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-lg" aria-label="Previous image">
                <Icon name="left" size={20} />
              </button>
              <button type="button" onClick={() => change(1)} className="absolute right-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-lg" aria-label="Next image">
                <Icon name="arrow" size={20} />
              </button>
            </>
          )}
          <img
            src={mainFailed ? publicAsset('/lovely-baby-logo.png') : imageSource(current)}
            alt={product.name}
            className="max-h-[88vh] max-w-[92vw] rounded-xl object-contain"
            onError={() => setMainFailed(true)}
          />
        </div>
      )}
    </>
  )
}

function DeliveryChecker() {
  const [pincode, setPincode] = useState('')
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  async function checkDelivery(event) {
    event.preventDefault()
    if (!/^[1-9][0-9]{5}$/.test(pincode)) {
      setStatus({ type: 'error', message: 'Enter a valid 6-digit Indian pincode.' })
      return
    }
    setLoading(true)
    setStatus(null)
    try {
      const response = await fetch(`${API_BASE}/delhivery/serviceability/${pincode}`)
      const data = await response.json()
      const result = data.data
      if (!response.ok || !result?.isServiceable) {
        setStatus({ type: 'error', message: 'Delivery is currently unavailable for this pincode.' })
      } else {
        setStatus({
          type: 'success',
          message: `Delivery available${result.city && result.city !== 'Unknown' ? ` for ${result.city}` : ''}.${result.cod ? ' Cash on delivery is available.' : ' Cash on delivery is not supported.'}`,
        })
      }
    } catch {
      setStatus({ type: 'error', message: 'We could not check this pincode. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-5 rounded-[1.25rem] border border-[#eadfe5] bg-[#fffafa] p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-petal text-berry"><Icon name="location" size={19} /></span>
        <div><p className="text-sm font-bold">Check delivery availability</p><p className="text-xs text-muted">Enter an Indian 6-digit pincode</p></div>
      </div>
      <form className="mt-4 flex gap-2" onSubmit={checkDelivery}>
        <input
          value={pincode}
          onChange={(event) => setPincode(event.target.value.replace(/\D/g, '').slice(0, 6))}
          inputMode="numeric"
          aria-label="Delivery pincode"
          placeholder="e.g. 411001"
          className={`${field} min-w-0 flex-1`}
        />
        <button type="submit" disabled={loading} className={`${secondary} shrink-0 px-4 disabled:opacity-60`}>{loading ? 'Checking...' : 'Check'}</button>
      </form>
      {status && (
        <p role="status" className={`mt-3 rounded-lg px-3 py-2 text-sm ${status.type === 'success' ? 'bg-[#edf7ee] text-[#35603c]' : 'bg-[#fff0f3] text-[#9b1745]'}`}>
          {status.message}
        </p>
      )}
    </div>
  )
}

function ProductTabs({ product }) {
  const [active, setActive] = useState('Description')
  const tabs = ['Description', 'Specifications', 'Features', 'Shipping & Delivery', 'Return Policy']
  const specifications = [
    ['Product Code', product.productCode],
    ['Brand', 'Lovely Baby Products'],
    ['Material', product.material],
    ['Colour', product.color],
    ['Age Group', product.category === 'cradles' ? 'Newborn to 12 months' : product.category === 'ride-ons' ? '3–6 years' : '2–5 years'],
    ['Dimensions', product.dimensions],
    ['Weight', product.weight],
    ['Warranty', product.warranty],
    ['Country of Origin', product.countryOfOrigin || 'India'],
  ].filter(([, value]) => value)
  const featureList = product.features?.length ? product.features : [
    'Premium quality construction',
    'Child-friendly design',
    'Durable everyday-use materials',
  ]
  const ageGuidance = product.category === 'cradles'
    ? 'Suitable for newborn care up to approximately 12 months, subject to the dimensions and manufacturer supervision guidance.'
    : product.category === 'ride-ons'
      ? 'Recommended for children aged 3–6 years, subject to the child’s size and adult supervision.'
      : 'Recommended for children aged 2–5 years, subject to adult supervision and the child’s size.'
  return (
    <section className="mt-10 overflow-hidden rounded-[1.35rem] border border-[#eadfe5] bg-white">
      <div className="grid grid-cols-2 border-b border-[#eadfe5] sm:grid-cols-5" role="tablist" aria-label="Product information">
        {tabs.map((tab) => (
          <button
            type="button"
            role="tab"
            id={`tab-${tab.replace(/[^a-z]/gi, '-').toLowerCase()}`}
            aria-controls="product-tab-panel"
            aria-selected={active === tab}
            key={tab}
            onClick={() => setActive(tab)}
            className={`min-h-14 border-b-2 px-2 text-xs font-bold transition sm:px-3 sm:text-sm ${active === tab ? 'border-berry bg-[#fffafa] text-berry' : 'border-transparent text-muted hover:bg-[#fffafa] hover:text-ink'} ${tab === 'Return Policy' ? 'col-span-2 sm:col-span-1' : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div id="product-tab-panel" className="min-h-52 p-5 sm:p-7" role="tabpanel">
        {active === 'Description' && (
          <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
            <div>
              <p className="text-lg font-bold text-ink">{product.name}</p>
              <p className="mt-3 max-w-3xl text-[15px] leading-7 text-muted">{product.moreDetails || product.description}</p>
              {product.description && product.moreDetails && (
                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{product.description}</p>
              )}
            </div>
            <div className="rounded-2xl border border-[#eadfe5] bg-[#fffafa] p-4">
              <p className="text-xs font-bold tracking-[0.12em] text-berry uppercase">At a glance</p>
              <dl className="mt-3 space-y-3 text-sm">
                <div className="flex justify-between gap-3"><dt className="text-muted">Category</dt><dd className="text-right font-bold">{categories.find((item) => item.slug === product.category)?.title}</dd></div>
                {product.productCode && <div className="flex justify-between gap-3"><dt className="text-muted">Product code</dt><dd className="text-right font-bold">{product.productCode}</dd></div>}
                <div className="flex justify-between gap-3"><dt className="text-muted">Availability</dt><dd className="text-right font-bold text-[#35603c]">{typeof product.stock === 'number' ? product.stock > 0 ? 'In stock' : 'Out of stock' : 'Enquiry'}</dd></div>
              </dl>
            </div>
          </div>
        )}
        {active === 'Specifications' && (
          <>
            {specifications.length ? (
              <div className="grid gap-x-10 md:grid-cols-2">
                {specifications.map(([label, value]) => (
                  <div key={label} className="flex min-h-14 items-start justify-between gap-4 border-b border-[#eee7ec] py-3.5">
                    <span className="text-sm text-muted">{label}</span>
                    <strong className="max-w-[55%] text-right text-sm">{value}</strong>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm leading-7 text-muted">Detailed specifications are available from the Lovely Baby Products team.</p>
            )}
            <div className="mt-5 rounded-xl bg-[#f8f5f7] p-4 text-sm leading-6 text-muted">
              <strong className="text-ink">Age guidance:</strong> {ageGuidance}
            </div>
          </>
        )}
        {active === 'Features' && (
          <>
            <p className="mb-4 text-sm leading-7 text-muted">Key product features supplied for this model.</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {featureList.map((feature) => (
                <li key={feature} className="flex items-start gap-3 rounded-xl border border-[#eee4eb] bg-[#fffafa] p-4 text-sm leading-6">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-petal text-berry"><Icon name="check" size={15} /></span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        {active === 'Shipping & Delivery' && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#eadfe5] p-5">
              <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-petal text-berry"><Icon name="truck" size={19} /></span><p className="font-bold">Pincode serviceability</p></div>
              <p className="mt-3 text-sm leading-7 text-muted">Use the delivery checker above to confirm availability and COD support for your location. Exact delivery dates and shipping charges should be confirmed at checkout or by the delivery provider.</p>
            </div>
            <div className="rounded-2xl border border-[#eadfe5] p-5">
              <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-petal text-berry"><Icon name="shield" size={19} /></span><p className="font-bold">Secure order support</p></div>
              <p className="mt-3 text-sm leading-7 text-muted">Availability, packaging, delivery charges and payment options are confirmed before the order is processed. No estimated date is shown unless supported by the delivery service.</p>
            </div>
          </div>
        )}
        {active === 'Return Policy' && (
          <div className="max-w-3xl">
            <p className="text-sm leading-7 text-muted">Before buying, please contact the team to confirm the applicable return or replacement conditions for this product. Return eligibility may depend on the product condition, packaging, purchase date and the reason for the request.</p>
            <a className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-berry hover:underline" href={href('/contact')}>
              Contact customer support <Icon name="arrow" size={17} />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

function ProductInfo({ product, saved, onSave, onAdd, onBuy, full = false }) {
  const [amount, setAmount] = useState(1)
  const Title = full ? 'h1' : 'h3'
  async function shareProduct() {
    const shareData = { title: product.name, text: product.description, url: window.location.href }
    if (navigator.share) {
      try { await navigator.share(shareData) } catch {}
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href)
      window.dispatchEvent(new CustomEvent('lovely:notice', { detail: 'Product link copied.' }))
    }
  }
  return (
    <div className={full ? 'lg:py-1' : ''}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <Kicker>{categories.find((item) => item.slug === product.category)?.title}</Kicker>
          <Title className={full
            ? 'mt-3 max-w-xl text-[34px] leading-[1.08] font-bold tracking-[-0.035em] sm:text-[40px] lg:text-[44px]'
            : 'mt-3 text-3xl font-bold tracking-tighter'}>
            {product.name}
          </Title>
          {full && product.productCode && (
            <p className="mt-2 text-xs font-semibold tracking-[0.08em] text-muted uppercase">SKU: {product.productCode}</p>
          )}
        </div>
        {full && (
          <button
            type="button"
            className={`mt-1 inline-flex size-12 shrink-0 items-center justify-center rounded-full border transition duration-200 ${saved ? 'border-berry bg-berry text-white [&_svg]:fill-current' : 'border-[#e6bad0] bg-white text-berry hover:border-berry hover:bg-petal'}`}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={saved}
            title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            onClick={onSave}
          >
            <Icon name="heart" size={20} />
          </button>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {product.rating && (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f1dfb9] bg-[#fff8e8] px-3 py-1.5 text-sm font-bold text-[#73501a]">
              <span className="text-[#e0a11a]" aria-hidden="true">★</span>
              {product.rating}
            </span>
            {product.numOfReviews > 0 && <span className="text-sm text-muted">{product.numOfReviews} verified reviews</span>}
          </>
        )}
        {full && (
          <button type="button" onClick={shareProduct} className="ml-auto inline-flex min-h-10 items-center gap-2 rounded-full border border-[#eadfe5] px-3 text-sm font-bold text-muted transition hover:border-[#dfc1cf] hover:text-berry">
            <Icon name="share" size={16} /> Share
          </button>
        )}
      </div>
      <p className={full ? 'mt-5 max-w-xl text-[15px] leading-7 text-muted sm:text-base' : 'mt-4 leading-7 text-muted'}>
        {product.description}
      </p>
      {full && (
        <p className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#35603c]">
          <span className="size-2 rounded-full bg-[#4e8757]" />
          {typeof product.stock === 'number'
            ? product.stock > 0 ? 'In stock and ready to order' : 'Currently out of stock'
            : 'Availability confirmed on enquiry'}
        </p>
      )}
      {full && (product.variants?.length > 0 || product.color) && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold tracking-[0.08em] text-muted uppercase">Available colour</p>
          <div className="flex flex-wrap gap-2">
            {(product.variants?.length
              ? product.variants.map((variant) => variant.variantName || variant.colorName).filter(Boolean)
              : [product.color]).filter(Boolean).map((color) => (
                <span key={color} className="inline-flex min-h-9 items-center rounded-full border border-[#e6bad0] bg-petal px-3 text-xs font-bold text-berry">{color}</span>
              ))}
          </div>
        </div>
      )}
      <div className={full
        ? 'mt-6 overflow-hidden rounded-[1.25rem] border border-[#eadfe5] bg-white shadow-[0_12px_34px_rgba(66,38,55,.08)]'
        : 'mt-5 rounded-2xl border border-[#ecdee6] bg-petal p-4 sm:p-5'}>
        <div className={full ? 'flex flex-wrap items-end justify-between gap-3 border-b border-[#eee4eb] px-5 py-5 sm:px-6' : 'flex flex-wrap items-center justify-between gap-3'}>
          <div>
            {product.old > 0 && <p className="mb-1 text-xs font-bold tracking-[0.08em] text-berry uppercase">Special price</p>}
            <Price product={product} />
          </div>
          <span className="rounded-full bg-[#f4f7f2] px-3 py-1.5 text-xs font-semibold text-[#4a6047]">
            {product.price ? 'Inclusive of taxes' : 'Contact for pricing'}
          </span>
        </div>
        <div className={full ? 'flex flex-wrap items-center gap-3 p-5 sm:p-6' : 'mt-4 flex flex-wrap items-center gap-2'}>
          {product.price ? (
            <>
              <div
                role="group"
                aria-label="Quantity"
                className="flex h-12 items-center rounded-xl border border-[#dfced7] bg-white"
              >
                <button
                  type="button"
                  className="inline-flex size-11 items-center justify-center rounded-l-xl text-ink transition hover:bg-petal disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Decrease quantity"
                  disabled={amount <= 1}
                  onClick={() => setAmount((value) => value - 1)}
                >
                  <Icon name="minus" size={16} />
                </button>
                <span className="min-w-6 text-center text-sm font-semibold">{amount}</span>
                <button
                  type="button"
                  className="inline-flex size-11 items-center justify-center rounded-r-xl text-ink transition hover:bg-petal"
                  aria-label="Increase quantity"
                  onClick={() => setAmount((value) => value + 1)}
                >
                  <Icon name="plus" size={16} />
                </button>
              </div>
              <button type="button" className={`${primary} min-h-12 flex-1 rounded-xl px-5! shadow-[0_10px_24px_rgba(192,8,96,.18)]`} onClick={() => onAdd(amount)}>
                <Icon name="bag" size={18} /> Add to Cart
              </button>
              {full && (
                <button type="button" className={`${secondary} min-h-12 flex-1 rounded-xl border-berry`} onClick={() => onBuy(amount)}>
                  Buy Now <Icon name="arrow" size={17} />
                </button>
              )}
            </>
          ) : (
            <a className={`${primary} min-h-12 flex-1 rounded-xl`} href={href(`/wholesale/${product.category}`)}>
              Enquire About This Product <Icon name="arrow" size={17} />
            </a>
          )}
          {!full && (
            <button
              type="button"
              className={`${iconButton} size-12 rounded-xl border border-[#e6bad0] bg-white text-berry ${saved ? '[&_svg]:fill-current' : ''}`}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={saved}
              onClick={onSave}
            >
              <Icon name="heart" />
            </button>
          )}
        </div>
      </div>
      {full && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex min-h-14 items-center gap-3 rounded-xl border border-[#eadfe5] bg-[#fffafa] px-3">
            <Icon name="truck" size={20} />
            <span className="text-xs leading-5 font-semibold text-ink">Delivery support</span>
          </div>
          <div className="flex min-h-14 items-center gap-3 rounded-xl border border-[#eadfe5] bg-[#fffafa] px-3">
            <Icon name="heart" size={20} />
            <span className="text-xs leading-5 font-semibold text-ink">Customer assistance</span>
          </div>
        </div>
      )}
      <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#f8f5f7] px-3 py-2.5 text-xs leading-5 text-muted">
        <Icon name="info" size={18} />
        <p>Product details and availability may vary. Contact the team for the latest model specifications.</p>
      </div>
      {full && <DeliveryChecker />}
      {full && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            ['shield', 'Premium quality'],
            ['check', 'Child-friendly design'],
            ['truck', 'Durable construction'],
            ['shop', 'Manufacturer support'],
          ].map(([icon, label]) => (
            <div key={label} className="flex min-h-16 items-center gap-2.5 rounded-xl border border-[#eadfe5] bg-[#fffafa] px-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-petal text-berry"><Icon name={icon} size={17} /></span>
              <span className="text-xs leading-5 font-bold text-ink">{label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function OrderTracking({ id, orders }) {
  const [input, setInput] = useState(id || '')
  const [lookup, setLookup] = useState(id || '')
  const order = [...orders, exampleOrder].find((item) => item.id === lookup)
  return (
    <>
      <PageIntro
        label="Customer care"
        title="Track your order"
        copy="Enter a preview order number to see its example progress. No live carrier information is shown."
      />
      <section className={`${wrap} grid items-start gap-5 py-8 lg:grid-cols-[.75fr_1.25fr] lg:py-12`}>
        <form
          className="rounded-2xl border border-[#eadfe5] p-5 sm:p-7"
          onSubmit={(event) => {
            event.preventDefault()
            setLookup(input.trim().toUpperCase())
          }}
        >
          <label className="grid gap-2 text-sm font-semibold">
            Order number
            <input
              className={field}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              required
              placeholder="For example, LBP-DEMO"
              autoCapitalize="characters"
            />
          </label>
          <button className={`${primary} mt-3 w-full`}>
            <Icon name="truck" size={18} /> Track order
          </button>
          <button
            type="button"
            className="mt-2 min-h-11 text-sm font-semibold text-berry hover:underline"
            onClick={() => {
              setInput(exampleOrder.id)
              setLookup(exampleOrder.id)
            }}
          >
            Try a sample order
          </button>
        </form>
        <div className="rounded-2xl border border-[#eadfe5] bg-petal p-5 sm:p-7" aria-live="polite">
          {order ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-semibold">{order.id}</h2>
                <span className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-berry">
                  {stages[order.stage]} · Demo
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">
                {order.items.map((item) => `${item.quantity} × ${item.product.name}`).join(', ')}
              </p>
              <ol className="mt-6 space-y-4">
                {stages.map((stage, index) => (
                  <li
                    key={stage}
                    aria-current={index === order.stage ? 'step' : undefined}
                    className="flex items-center gap-3 text-sm font-semibold"
                  >
                    <span
                      className={`grid size-8 place-items-center rounded-full border ${index <= order.stage ? 'border-berry bg-berry text-white' : 'border-[#dac6d0] bg-white text-muted'}`}
                    >
                      {index < order.stage ? <Icon name="check" size={16} /> : index + 1}
                    </span>
                    {stage}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold">{lookup ? 'Order not found' : 'Order status'}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {lookup
                  ? 'Only orders created in this preview session and the sample order can be tracked here.'
                  : 'Enter an order number or try the sample to see the tracking timeline.'}
              </p>
            </>
          )}
        </div>
      </section>
    </>
  )
}

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [overlay, setOverlay] = useState(null)
  const [cart, setCart] = useState({})
  const [wishlist, setWishlist] = useState([])
  const [authUser, setAuthUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lovelyBabyUser')) || null
    } catch {
      return null
    }
  })
  const [authEmail, setAuthEmail] = useState('')
  const [authOtp, setAuthOtp] = useState('')
  const [authStep, setAuthStep] = useState('email')
  const [authMode, setAuthMode] = useState('signin')
  const [authName, setAuthName] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [notice, setNotice] = useState('')
  const [checkout, setCheckout] = useState(false)
  const [orders, setOrders] = useState([])
  const [heroIndex, setHeroIndex] = useState(0)
  const [heroPaused, setHeroPaused] = useState(false)
  const [apiProduct, setApiProduct] = useState(null)
  const mainRef = useRef(null)

  useEffect(() => {
    const loader = document.getElementById('app-loader')
    if (!loader) return

    const removeLoader = () => {
      loader.classList.add('is-exiting')
      window.setTimeout(() => loader.remove(), 450)
    }

    const frame = window.requestAnimationFrame(removeLoader)
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (heroPaused) return
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length)
    }, 2000)
    return () => window.clearInterval(timer)
  }, [heroPaused])

  useEffect(() => {
    function onRouteChange() {
      setRoute(getRoute())
      setOverlay(null)
      setSort('featured')
      setNotice('')
      window.scrollTo(0, 0)
      requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }))
    }
    if (window.location.hash) {
      navigate(window.location.hash.slice(1))
    }
    window.addEventListener('popstate', onRouteChange)
    return () => window.removeEventListener('popstate', onRouteChange)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3300)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    function onShared(event) {
      setNotice(event.detail)
    }
    window.addEventListener('lovely:notice', onShared)
    return () => window.removeEventListener('lovely:notice', onShared)
  }, [])

  useEffect(() => {
    let cancelled = false

    async function checkSignedInUser() {
      try {
        const response = await fetch(`${API_BASE}/me`, {
          credentials: 'include',
          headers: { 'Accept': 'application/json' },
        })

        if (cancelled) return

        if (!response.ok) {
          localStorage.removeItem('lovelyBabyUser')
          setAuthUser(null)
          return
        }

        const data = await response.json()
        const user = data.user
        if (user) {
          localStorage.setItem('lovelyBabyUser', JSON.stringify(user))
          setAuthUser(user)
        }
      } catch {
        if (!cancelled) {
          localStorage.removeItem('lovelyBabyUser')
          setAuthUser(null)
        }
      }
    }

    checkSignedInUser()
    return () => {
      cancelled = true
    }
  }, [])

  const [, page, sub] = route.split('/')
  const currentCategory = categories.find((category) => category.slug === sub)
  const currentProduct = products.find((product) => product.id === sub)
  const displayProduct = apiProduct && currentProduct
    ? {
        ...currentProduct,
        ...apiProduct,
        id: currentProduct.id,
        category: currentProduct.category,
        image: currentProduct.image,
        rating: apiProduct.ratings || currentProduct.rating,
        old: apiProduct.comparePrice || apiProduct.sizes?.[0]?.comparePrice || currentProduct.old,
        stock: apiProduct.stock ?? apiProduct.sizes?.[0]?.stock ?? currentProduct.stock,
      }
    : currentProduct

  useEffect(() => {
    if (page !== 'product' || !currentProduct) {
      setApiProduct(null)
      return
    }
    let cancelled = false
    fetch(`${API_BASE}/products?limit=1000`)
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (cancelled) return
        const apiProducts = data?.data?.products || data?.products || []
        const match = apiProducts.find((item) =>
          item.productCode && (
            item.productCode === (currentProduct.id === 'petal-pedal' ? 'LBP-TRI-001' : currentProduct.id === 'cloud-nest' ? 'LBP-CRA-001' : currentProduct.id === 'sunny-cruiser' ? 'LBP-RID-001' : currentProduct.id === 'sage-stroll' ? 'LBP-TRI-002' : '')
          )
        ) || apiProducts.find((item) => item.name === currentProduct.name)
        setApiProduct(match || null)
      })
      .catch(() => setApiProduct(null))
    return () => { cancelled = true }
  }, [page, sub])
  const cartCount = Object.values(cart).reduce((sum, number) => sum + number, 0)
  const cartTotal = products.reduce(
    (sum, product) => sum + product.price * (cart[product.id] || 0),
    0,
  )
  const searchResults = products.filter((product) =>
    `${product.name} ${categories.find((category) => category.slug === product.category)?.title}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  )
  const collection = products
    .filter(
      (product) =>
        !currentCategory || (sub === 'new' ? product.badge === 'New' : product.category === sub),
    )
    .sort((a, b) =>
      sort === 'low'
        ? (a.price || Infinity) - (b.price || Infinity)
        : sort === 'high'
          ? (b.price || -1) - (a.price || -1)
          : sort === 'name'
            ? a.name.localeCompare(b.name)
            : 0,
    )

  function toggle(product) {
    const saved = wishlist.includes(product.id)
    setWishlist((list) =>
      saved ? list.filter((id) => id !== product.id) : [...list, product.id],
    )
    setNotice(`${product.name} ${saved ? 'removed from wishlist' : 'saved to wishlist'}.`)
  }

  function quantity(id, change) {
    setCheckout(false)
    setCart((items) => ({ ...items, [id]: Math.max(0, (items[id] || 0) + change) }))
  }

  function add(product, amount = 1) {
    quantity(product.id, amount)
    setNotice(`${amount} × ${product.name} added to your cart.`)
  }

  async function requestLoginOtp(event) {
    event.preventDefault()
    setAuthLoading(true)
    setAuthError('')
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: authEmail }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to send sign-in OTP')
      setAuthStep('otp')
      setNotice('Sign-in OTP sent to your email.')
    } catch (error) {
      setAuthError(error.message)
    } finally {
      setAuthLoading(false)
    }
  }

  async function verifyLoginOtp(event) {
    event.preventDefault()
    setAuthLoading(true)
    setAuthError('')
    try {
      const response = await fetch(`${API_BASE}/verify-login-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: authEmail, otp: authOtp }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Sign-in failed')
      const user = data.user
      setAuthUser(user)
      localStorage.setItem('lovelyBabyUser', JSON.stringify(user))
      setAuthStep('email')
      setAuthOtp('')
      setOverlay(null)
      setNotice('Signed in successfully.')
      navigate('/account')
    } catch (error) {
      setAuthError(error.message)
    } finally {
      setAuthLoading(false)
    }
  }

  async function registerWithEmail(event) {
    event.preventDefault()
    setAuthLoading(true)
    setAuthError('')
    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: authName, email: authEmail }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to create account')
      setAuthMode('signin')
      setAuthStep('email')
      setNotice('Account created. Enter your email to receive a sign-in OTP.')
      navigate('/login')
    } catch (error) {
      setAuthError(error.message)
    } finally {
      setAuthLoading(false)
    }
  }

  async function signOut() {
    try {
      await fetch(`${API_BASE}/logout`, {
        method: 'POST',
        credentials: 'include',
      })
    } catch {
      // Clear the local session even if the server is temporarily unavailable.
    }
    localStorage.removeItem('lovelyBabyUser')
    setAuthUser(null)
    setAuthEmail('')
    setAuthOtp('')
    setAuthName('')
    setAuthMode('signin')
    setAuthStep('email')
    setNotice('Signed out.')
    navigate('/login')
  }

  function placePreviewOrder() {
    if (!cartCount) return
    const order = {
      id: `LBP-${String(orders.length + 1).padStart(4, '0')}`,
      date: new Date(),
      items: products
        .filter((product) => cart[product.id] > 0)
        .map((product) => ({ product, quantity: cart[product.id] })),
      stage: 0,
    }
    setOrders((list) => [order, ...list])
    setCart({})
    setCheckout(false)
    setOverlay(null)
    navigate(`/orders/${order.id}`)
  }

  function open(type) {
    setSearch('')
    setCheckout(false)
    setOverlay({ type })
  }

  function productGrid(items) {
    return (
      <div className="grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4 xl:gap-5 2xl:gap-6">
        {items.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            saved={wishlist.includes(product.id)}
            toggle={() => toggle(product)}
            add={() => add(product)}
          />
        ))}
      </div>
    )
  }

  function count(value) {
    return (
      <span
        aria-hidden="true"
        className="absolute top-0.5 right-0 flex h-4.75 min-w-4.75 items-center justify-center rounded-full border border-white bg-berry px-1 text-xs leading-none font-bold text-white"
      >
        {value}
      </span>
    )
  }

  function listItem(product, children) {
    return (
      <div key={product.id} className="flex gap-3 border-b border-[#eedfe7] py-3">
        <a
          href={href(`/product/${product.id}`)}
          onClick={() => setOverlay(null)}
          className="shrink-0"
        >
          <Photo name={product.image} alt={product.name} className="size-19 rounded-lg object-cover" />
        </a>
        <div className="min-w-0 flex-1">
          <a
            href={href(`/product/${product.id}`)}
            onClick={() => setOverlay(null)}
            className="inline-flex min-h-8 items-center text-sm font-semibold hover:text-berry"
          >
            {product.name}
          </a>
          <p className="text-sm text-muted">
            {product.price ? money(product.price) : 'Enquiry only'}
          </p>
          {children}
        </div>
      </div>
    )
  }

  const overlayTitle =
    overlay?.type === 'menu'
      ? 'Explore Lovely Baby'
      : overlay?.type === 'search'
        ? 'Search the shop'
        : overlay?.type === 'cart'
          ? `Your Cart (${cartCount})`
          : overlay?.type === 'wishlist'
            ? `Your Wishlist (${wishlist.length})`
            : overlay?.type === 'gallery'
              ? 'Follow Our Journey'
              : 'Your Account'

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[#eee6eb] bg-white shadow-[0_3px_14px_#32142508]">
        <div className="border-b border-white/10 bg-[linear-gradient(90deg,#241d29,#312334,#241d29)] text-white">
          <div
            className={`${wrap} flex min-h-9 items-center justify-between gap-3 py-1 text-xs font-semibold tracking-[0.01em]`}
          >
            <span className="hidden text-[#e5dce2] xl:inline">Welcome to Lovely Baby Products</span>
            <span className="hidden items-center gap-2 text-[#f3edf1] sm:inline-flex">
              <span className="grid size-6 place-items-center rounded-full bg-white/8 text-[#f7bfdc]">
                <Icon name="award" size={14} />
              </span>
              <span>25+ Years of Manufacturing Excellence</span>
            </span>
            <a
              href="tel:+919315990450"
              className="group mx-auto inline-flex min-h-7 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 text-white transition duration-200 hover:border-[#f2bdd8] hover:bg-white/10 hover:text-[#ffd5e9] sm:mx-0"
              aria-label="Call Lovely Baby Products at +91 93159 90450"
            >
              <span className="relative grid size-5 place-items-center text-[#f7bfdc]">
                <span className="absolute size-5 animate-ping rounded-full border border-[#f7bfdc]/40" aria-hidden="true" />
                <Icon name="phone" size={13} />
              </span>
              <span className="tabular-nums">+91 93159 90450</span>
            </a>
            <span className="hidden items-center gap-2 text-[#e5dce2] md:inline-flex">
              <span className="grid size-6 place-items-center rounded-full bg-white/8 text-[#f7bfdc]">
                <Icon name="flag" size={14} />
              </span>
              <span>Made in India</span>
            </span>
          </div>
        </div>
        <div
          className={`${wrap} flex min-h-18 items-center justify-between gap-2 sm:gap-4 lg:min-h-22 lg:gap-7`}
        >
          <div className="flex min-w-0 items-center gap-1 min-[390px]:gap-2">
            <button
              className={`${iconButton} -ml-2 border border-transparent lg:hidden`}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={overlay?.type === 'menu'}
              onClick={() => open('menu')}
            >
              <Icon name="menu" />
            </button>
            <a
              className="group inline-flex shrink-0 items-center gap-2.5"
              href={href('/')}
              aria-label="Lovely Baby Products home"
            >
              <Photo
                name="official-logo"
                alt=""
                className="size-12.25 rounded-full object-contain transition duration-300 group-hover:scale-[1.03] lg:size-17"
                eager
              />
              <span className="hidden min-[470px]:block">
                <span className="block font-heading text-base leading-tight font-bold tracking-[-0.02em] transition group-hover:text-berry lg:text-xl">
                  Lovely Baby Products
                </span>
                <span className="mt-1 hidden text-xs font-medium text-muted sm:block lg:text-sm">
                  Indian manufacturer since 2000
                </span>
              </span>
            </a>
          </div>
          <button
            className="group hidden min-h-12 max-w-125 flex-1 items-center gap-3 rounded-xl border border-[#e5dce2] bg-[#faf8fa] px-4 text-left text-sm text-muted shadow-sm transition duration-200 hover:border-[#d7b7c6] hover:bg-white hover:shadow-[0_6px_18px_rgba(66,38,55,0.08)] focus-visible:border-berry lg:flex"
            type="button"
            onClick={() => open('search')}
          >
            <span className="grid size-8 place-items-center rounded-lg bg-white text-berry shadow-[0_2px_8px_rgba(66,38,55,.08)] transition group-hover:scale-105">
              <Icon name="search" size={17} />
            </span>
            <span className="truncate">Search for tricycles, cradles and more</span>
          </button>
          <div className="flex shrink-0 items-center sm:gap-2">
            <button
              className={`${iconButton} lg:hidden`}
              type="button"
              aria-label="Search"
              onClick={() => open('search')}
            >
              <Icon name="search" />
            </button>
            <div className="group relative hidden lg:block">
              <button
                className={`${iconButton} lg:w-auto lg:gap-2 lg:rounded-xl lg:px-3 hover:bg-petal hover:text-berry`}
                type="button"
                aria-label={authUser ? 'Account menu' : 'Sign in or sign up'}
                aria-haspopup="menu"
                onClick={() => {
                  navigate(authUser ? '/account' : '/login')
                }}
              >
                {authUser ? (
                  <span
                    className="grid size-7 place-items-center rounded-full bg-petal text-xs font-bold text-berry ring-1 ring-[#e6cbd8]"
                    aria-hidden="true"
                  >
                    {authUser.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                ) : (
                  <Icon name="user" />
                )}
                <span className="hidden text-sm font-semibold xl:inline">
                  {authUser
                    ? authUser.role === 'admin'
                      ? 'Admin'
                      : `Hi, ${authUser.name.split(' ')[0]}`
                    : 'Sign in / Sign up'}
                </span>
              </button>
              <div
                className="invisible absolute top-full right-0 z-50 w-62.5 translate-y-2 pt-2 opacity-0 transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
                role="menu"
              >
                <div className="overflow-hidden rounded-2xl border border-[#eadfe5] bg-white p-2 text-ink shadow-[0_16px_40px_rgba(66,38,55,.16)]">
                  {authUser && (
                    <div className="mb-1 border-b border-[#f0e8ee] px-3 py-3">
                      <p className="truncate text-sm font-bold">{authUser.name}</p>
                      <p className="mt-0.5 truncate text-xs text-muted">{authUser.email}</p>
                    </div>
                  )}
                  {[
                    [authUser ? 'My Account' : 'Login', authUser ? '/account' : '/login', 'user'],
                    ['Your Orders', '/orders', 'box'],
                    ['Track Order', '/track', 'truck'],
                    ['Wishlist', '/wishlist', 'heart'],
                    ['Cart', '/cart', 'bag'],
                    ...(authUser?.role === 'admin' ? [['Admin Dashboard', '/account', 'box']] : []),
                  ].map(([text, path, icon]) => (
                    <a
                      key={text}
                      href={href(path)}
                      role="menuitem"
                      className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-ink transition hover:bg-petal hover:text-berry"
                    >
                      <Icon name={icon} size={18} />
                      <span>{text}</span>
                      {text === 'Wishlist' && wishlist.length > 0 && (
                        <span className="ml-auto rounded-full bg-petal px-2 py-0.5 text-xs text-berry">
                          {wishlist.length}
                        </span>
                      )}
                      {text === 'Cart' && cartCount > 0 && (
                        <span className="ml-auto rounded-full bg-petal px-2 py-0.5 text-xs text-berry">
                          {cartCount}
                        </span>
                      )}
                    </a>
                  ))}
                  {authUser && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={signOut}
                      className="mt-1 flex min-h-11 w-full items-center gap-3 rounded-lg border-t border-[#f0e8ee] px-3 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      <Icon name="close" size={18} />
                      Sign out
                    </button>
                  )}
                </div>
              </div>
            </div>
            <button
              className={`${iconButton} lg:hidden`}
              type="button"
              aria-label={authUser ? 'Account' : 'Sign in or sign up'}
              onClick={() => {
                navigate(authUser ? '/account' : '/login')
              }}
            >
              {authUser ? (
                <span
                  className="grid size-7 place-items-center rounded-full bg-petal text-xs font-bold text-berry ring-1 ring-[#e6cbd8]"
                  aria-hidden="true"
                >
                  {authUser.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              ) : (
                <Icon name="user" />
              )}
            </button>
            <button
              className={`${iconButton} lg:w-auto lg:gap-2 lg:rounded-xl lg:px-3 hover:bg-petal hover:text-berry`}
              type="button"
              aria-label={`Wishlist, ${wishlist.length} products`}
              onClick={() => {
                navigate('/wishlist')
              }}
            >
              <Icon name="heart" />
              <span className="hidden text-sm font-semibold xl:inline">Wishlist</span>
              {count(wishlist.length)}
            </button>
            <button
              className={`${iconButton} bg-petal lg:w-auto lg:gap-2 lg:rounded-xl lg:pr-5 lg:pl-3 hover:bg-[#f4d9e6] hover:text-berry`}
              type="button"
              aria-label={`Cart, ${cartCount} items`}
              onClick={() => {
                navigate('/cart')
              }}
            >
              <Icon name="bag" />
              <span className="hidden text-sm font-semibold xl:inline">Cart</span>
              {count(cartCount)}
            </button>
          </div>
        </div>
        <div className="hidden border-t border-[#f0e8ee] bg-white lg:block">
          <div className={`${wrap} flex min-h-14 items-center justify-between gap-3`}>
            <nav className="flex items-center gap-1 xl:gap-2" aria-label="Main navigation">
              {nav.map(([label, path]) => (
                <a
                  key={path}
                  href={href(path)}
                  aria-current={route === path ? 'page' : undefined}
                  className={`relative inline-flex min-h-14 items-center whitespace-nowrap px-3 text-sm font-semibold transition duration-200 first:pl-0 hover:text-berry xl:px-4 xl:first:pl-0 after:absolute after:right-3 after:bottom-0 after:left-3 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-berry after:transition-transform after:duration-200 hover:after:scale-x-100 xl:after:right-4 xl:after:left-4 ${route === path || (path === '/shop' && page === 'product') ? 'text-berry after:scale-x-100' : 'text-[#403843]'}`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <a
              href={href('/track')}
              aria-current={page === 'track' ? 'page' : undefined}
              className="group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-[#eadde5] px-3.5 text-sm font-semibold text-berry transition duration-200 hover:border-berry hover:bg-petal"
            >
              <Icon name="truck" size={18} />
              Track Order
              <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      <main ref={mainRef} id="main-content" tabIndex={-1} className="min-h-[50vh] outline-none">
        {!page && (
          <>
            <section className={`${wrap} pt-4 sm:pt-6`}>
              <div
                className="group/hero relative grid overflow-hidden rounded-3xl border border-[#f1dde6] bg-[linear-gradient(135deg,#fff9fb,#fcecf2)] shadow-[0_18px_50px_rgba(66,38,55,.08)] md:min-h-107.5 md:grid-cols-[46%_54%] lg:rounded-4xl xl:min-h-125.5"
                onMouseEnter={() => setHeroPaused(true)}
                onMouseLeave={() => setHeroPaused(false)}
                onFocus={() => setHeroPaused(true)}
                onBlur={() => setHeroPaused(false)}
              >
                <div className="relative z-10 flex flex-col items-start justify-center px-5 py-9 sm:px-9 md:py-11 lg:px-10 xl:px-13">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#edc9da] bg-white/90 px-3 py-2 text-sm font-semibold text-berry shadow-sm">
                    <span className="grid size-6 place-items-center rounded-full bg-petal">
                      <Icon name="award" size={15} />
                    </span>
                    {heroSlides[heroIndex].kicker}
                  </span>
                  <h1 className="mt-5 text-[clamp(2.35rem,4.85vw,4.5rem)] leading-[1.02] font-bold tracking-[-.06em]">
                    {heroSlides[heroIndex].title}
                    <br />
                    <span className="text-brand-text">{heroSlides[heroIndex].highlight}</span>
                  </h1>
                  <p className="mt-5 max-w-105 text-base leading-7 text-muted sm:text-lg">
                    {heroSlides[heroIndex].copy}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3">
                    <a href={href('/shop')} className={`${primary} min-h-13! px-5! shadow-[0_10px_24px_rgba(192,8,96,.18)] transition hover:-translate-y-0.5`}>
                      Explore Products <Icon name="arrow" size={17} />
                    </a>
                    <a href={href('/wholesale/dealer')} className={`${secondary} min-h-13! px-5! transition hover:-translate-y-0.5`}>
                      Become a Dealer
                    </a>
                  </div>
                </div>
                <div className="relative min-h-70 overflow-hidden sm:min-h-85 md:min-h-0">
                  {heroSlides.map((slide, index) => (
                    <img
                      key={slide.name}
                      src={publicAsset(`/media/${slide.name}.jpg`)}
                      alt={slide.alt}
                      className={`absolute inset-0 h-full w-full object-cover ${slide.position} transition-all duration-700 ease-out ${
                        index === heroIndex
                          ? 'scale-100 opacity-100'
                          : 'pointer-events-none scale-[1.035] opacity-0'
                      }`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  ))}
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(252,240,244,.42),transparent_28%),linear-gradient(0deg,rgba(36,29,41,.12),transparent_28%)]" />
                  <div className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full border border-white/60 bg-[#241d29]/45 p-1.5 backdrop-blur-md sm:right-6 sm:bottom-6">
                    {heroSlides.map((slide, index) => (
                      <button
                        key={slide.name}
                        type="button"
                        aria-label={`Show banner ${index + 1}`}
                        aria-current={index === heroIndex ? 'true' : undefined}
                        onClick={() => setHeroIndex(index)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          index === heroIndex ? 'w-8 bg-white' : 'w-2.5 bg-white/55 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Previous banner"
                  onClick={() => setHeroIndex((heroIndex - 1 + heroSlides.length) % heroSlides.length)}
                  className="absolute top-1/2 left-3 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/90 text-ink shadow-lg transition duration-200 hover:bg-white hover:text-berry md:opacity-0 md:group-hover/hero:opacity-100 md:focus:opacity-100"
                >
                  <Icon name="left" size={19} />
                </button>
                <button
                  type="button"
                  aria-label="Next banner"
                  onClick={() => setHeroIndex((heroIndex + 1) % heroSlides.length)}
                  className="absolute top-1/2 right-3 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/90 text-ink shadow-lg transition duration-200 hover:bg-white hover:text-berry md:opacity-0 md:group-hover/hero:opacity-100 md:focus:opacity-100"
                >
                  <Icon name="arrow" size={19} />
                </button>
              </div>
            </section>

            <section
              className={`${wrap} grid gap-3 pt-6 sm:gap-4 sm:pt-8 lg:grid-cols-3`}
              aria-label="The Lovely Baby story at a glance"
            >
              {promos.map((promo) => (
                <a
                  key={promo.title}
                  href={href(promo.link)}
                  className={`${promo.bg} group relative isolate flex min-h-38.5 items-center overflow-hidden rounded-2xl border border-white/70 p-5 shadow-[0_8px_24px_rgba(66,38,55,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(66,38,55,.12)] sm:p-6`}
                >
                  <Photo
                    name={promo.image}
                    alt=""
                    className={`absolute inset-y-0 right-0 -z-20 h-full w-[43%] ${promo.position} object-cover transition duration-500 group-hover:scale-105`}
                  />
                  <div
                    className={`${promo.bg} absolute inset-y-0 left-0 -z-10 w-[67%]`}
                    style={{ maskImage: 'linear-gradient(to right, black 82%, transparent)' }}
                  />
                  <div className="w-[64%] pr-2">
                    <span className={`${promo.ink} mb-3 grid size-9 place-items-center rounded-xl bg-white/90 shadow-sm transition duration-300 group-hover:scale-105 group-hover:rotate-3`}>
                      <Icon name={promo.icon} size={18} />
                    </span>
                    <p className={`mb-1.5 text-[10px] font-bold tracking-[0.16em] uppercase ${promo.ink}`}>
                      {promo.eyebrow}
                    </p>
                    <h2 className="font-heading text-[17px] leading-tight font-bold transition duration-300 group-hover:translate-x-1 sm:text-[19px]">
                      {promo.title}
                    </h2>
                    <p className="mt-2 max-w-47.5 text-sm leading-5 text-muted">{promo.text}</p>
                  </div>
                  <span
                    className={`absolute right-4 bottom-4 grid size-9 translate-y-2 place-items-center rounded-full bg-white/95 ${promo.ink} opacity-0 shadow-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100`}
                    aria-hidden="true"
                  >
                    <Icon name="arrow" size={16} />
                  </span>
                </a>
              ))}
            </section>

            <section className={`${wrap} pt-12 pb-15 lg:pt-15 lg:pb-18`}>
              <Heading
                label="Find their next favorite"
                title="Shop by Category"
                copy="From first rides to peaceful naps, discover a collection for every little milestone."
              />
              <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {categories.map((category, index) => (
                  <article
                    key={category.slug}
                    className={`category-card ${category.tone} group overflow-hidden rounded-[1.35rem] border border-black/[0.035] shadow-[0_10px_30px_rgba(66,38,55,.07)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_22px_44px_rgba(66,38,55,.15)]`}
                    style={{ animationDelay: `${index * 90}ms` }}
                  >
                    <a href={href(`/shop/${category.slug}`)} className="block focus:outline-none">
                      <div className="relative overflow-hidden">
                        <Photo
                          name={category.image}
                          alt={category.title}
                          className={`aspect-[1.22] w-full ${category.position} object-cover transition duration-700 ease-out group-hover:scale-[1.075]`}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(36,29,41,.16))]" />
                        <span className="absolute top-4 left-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-ink uppercase shadow-sm backdrop-blur-sm">
                          {index === 3 ? 'Just added' : `0${index + 1}`}
                        </span>
                      </div>
                      <div className="flex min-h-28 items-center justify-between gap-3 px-5 py-4">
                        <div>
                          <h3 className="font-heading text-lg font-bold tracking-tight transition duration-300 group-hover:translate-x-1">
                          {category.title}
                          </h3>
                          <span className={`mt-2 inline-flex items-center gap-2 text-sm font-bold ${category.accent}`}>
                            Explore Collection
                            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                          </span>
                        </div>
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/85 shadow-[0_5px_14px_rgba(66,38,55,.10)] transition duration-400 group-hover:rotate-[-8deg] group-hover:scale-110">
                          <Icon name="arrow" size={18} />
                        </span>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </section>

            <section className="bg-petal py-13 lg:py-17">
              <div className={wrap}>
                <Heading
                  label="The Lovely collection"
                  title="Featured Products"
                  copy="Thoughtfully designed products for growing families."
                />
                {productGrid(products)}
                <div className="mt-8 text-center">
                  <a className={secondary} href={href('/shop')}>
                    View All Products <Icon name="arrow" size={17} />
                  </a>
                </div>
              </div>
            </section>

            <LargeProductBanner mode="home" />
            <Story home />
            <Features />
            <Wholesale home />
            <Reviews />
          </>
        )}

        {(!page || page === 'gallery') && (
          <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fdf4f7_0%,#fffafa_52%,#f2f6ef_100%)] py-12 lg:py-15">
            <div className="pointer-events-none absolute -top-24 left-[8%] size-64 rounded-full bg-[#efbed3]/20 blur-3xl" />
            <div className="pointer-events-none absolute right-[5%] bottom-[-8rem] size-72 rounded-full bg-[#bad7c2]/20 blur-3xl" />
            <div className={wrap}>
              <Heading
                label="The Lovely Baby gallery"
                title="Follow Our Journey"
                copy="A look at the products, playtime and people that inspire our work."
              />
              <div className="grid auto-rows-[230px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:grid-cols-4 lg:auto-rows-[280px] lg:grid-cols-12">
                {gallery.map((item, index) => (
                  <button
                    key={item[0]}
                    type="button"
                    className={`gallery-enter group relative overflow-hidden rounded-[1.35rem] border border-white/70 text-left text-white shadow-[0_14px_34px_rgba(66,38,55,.10)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(66,38,55,.18)] ${
                      index === 0
                        ? 'col-span-2 row-span-2 sm:col-span-2 lg:col-span-5 lg:row-span-2'
                        : index === 3
                          ? 'col-span-2 sm:col-span-2 lg:col-span-4'
                          : 'col-span-1 sm:col-span-1 lg:col-span-3'
                    }`}
                    aria-label={`Enlarge photo: ${item[1]}`}
                    onClick={() => setOverlay({ type: 'gallery', item })}
                    style={{ animationDelay: `${index * 90}ms` }}
                  >
                    <Photo
                      name={item[0]}
                      alt={item[1]}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,29,41,.02)_35%,rgba(36,29,41,.72)_100%)]" />
                    <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3 translate-y-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold tracking-[0.14em] text-white/75 uppercase">{item[2]}</p>
                        <p className="mt-1 line-clamp-2 text-sm font-bold leading-5 sm:text-base">{item[1]}</p>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/50 bg-white/20 backdrop-blur-md transition duration-300 group-hover:rotate-6 group-hover:bg-white group-hover:text-berry">
                        <Icon name="maximize" size={17} />
                      </span>
                    </div>
                    <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full border border-white/50 bg-[#241d29]/25 backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-berry">
                      <Icon name="instagram" size={16} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {page === 'shop' && (
          <>
            <PageIntro
              label="The Lovely collection"
              title={currentCategory?.title || 'Shop All Products'}
              copy="Discover baby tricycles, cradles and ride-ons for every little journey."
              image={currentCategory?.image || 'tricycle'}
              tone={currentCategory?.slug === 'cradles' ? 'blue' : currentCategory?.slug === 'ride-ons' ? 'gold' : 'green'}
            />
            <LargeProductBanner mode="shop" />
            <section className={`${wrap} py-7 sm:py-9 lg:py-12`}>
              <div className="mb-6 rounded-2xl border border-[#eee3e8] bg-[#fffdfd] p-3 shadow-[0_8px_26px_rgba(66,38,55,.045)] sm:p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0" aria-label="Product categories">
                    {[{ title: 'All Products', slug: '' }, ...categories].map((item) => (
                      <a
                        key={item.slug}
                        href={href(`/shop${item.slug ? `/${item.slug}` : ''}`)}
                        aria-current={(sub || '') === item.slug ? 'page' : undefined}
                        className={`inline-flex min-h-11 shrink-0 items-center rounded-xl border px-4 text-sm font-semibold transition ${(sub || '') === item.slug ? 'border-berry bg-berry text-white shadow-[0_8px_18px_rgba(192,8,96,.16)]' : 'border-[#eadfe5] bg-white text-muted hover:border-[#dfb6c9] hover:bg-petal hover:text-berry'}`}
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                  <label className="flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-xl border border-[#eadfe5] bg-white px-3 text-sm font-semibold lg:justify-start">
                    <span className="text-muted">Sort by</span>
                    <select
                      className="h-10 min-w-38 cursor-pointer border-0 bg-transparent pr-7 text-sm font-bold text-ink outline-none"
                      value={sort}
                      onChange={(event) => setSort(event.target.value)}
                    >
                      <option value="featured">Featured</option>
                      <option value="low">Price: Low to high</option>
                      <option value="high">Price: High to low</option>
                      <option value="name">Name: A to Z</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] text-berry uppercase">Our collection</p>
                  <h2 className="mt-1 font-heading text-xl font-bold tracking-tight sm:text-2xl">
                    {currentCategory?.title || 'All Products'}
                  </h2>
                </div>
                <p className="shrink-0 rounded-full bg-petal px-3 py-1.5 text-xs font-bold text-muted">
                  {collection.length} {collection.length === 1 ? 'product' : 'products'}
                </p>
              </div>
              {productGrid(collection)}
            </section>
          </>
        )}

        {page === 'product' && currentProduct && (
          <section className={`${wrap} pt-3 pb-24 md:pb-10 lg:pt-6 lg:pb-15`}>
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-x-1.5 rounded-xl border border-[#f0e7ed] bg-[#fffafa] px-3 py-1 text-sm text-muted sm:px-4"
            >
              <a
                className="inline-flex min-h-11 items-center font-semibold hover:text-berry"
                href={href('/')}
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                className="inline-flex min-h-11 items-center font-semibold hover:text-berry"
                href={href(`/shop/${currentProduct.category}`)}
              >
                {categories.find((item) => item.slug === currentProduct.category)?.title}
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{currentProduct.name}</span>
            </nav>
            <div className="grid items-start gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
              <div className="md:sticky md:top-6"><ProductGallery product={displayProduct || currentProduct} /></div>
              <ProductInfo
                key={currentProduct.id}
                full
                product={displayProduct || currentProduct}
                saved={wishlist.includes(currentProduct.id)}
                onSave={() => toggle(currentProduct)}
                onAdd={(amount) => add(currentProduct, amount)}
                onBuy={(amount) => {
                  add(currentProduct, amount)
                  navigate('/cart')
                }}
              />
            </div>
            <ProductTabs product={displayProduct || currentProduct} />
            <h2 className="mt-11 mb-5 text-2xl font-bold">You might also like</h2>
            {productGrid(products.filter((product) => product.id !== currentProduct.id).slice(0, 3))}
            <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#eadfe5] bg-white/95 p-3 shadow-[0_-10px_30px_rgba(66,38,55,.10)] backdrop-blur md:hidden">
              <div className="mx-auto flex max-w-[1440px] items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs text-muted">{currentProduct.name}</p>
                  <strong className="text-base">{currentProduct.price ? money(currentProduct.price) : 'Enquiry only'}</strong>
                </div>
                {currentProduct.price ? (
                  <button type="button" className={`${primary} min-h-11 rounded-xl`} onClick={() => add(currentProduct, 1)}>
                    <Icon name="bag" size={17} /> Add to Cart
                  </button>
                ) : (
                  <a className={`${primary} min-h-11 rounded-xl`} href={href(`/wholesale/${currentProduct.category}`)}>Enquire</a>
                )}
              </div>
            </div>
          </section>
        )}

        {page === 'about' && (
          <>
            <AboutIntro />
            <Story />
            <Features />
          </>
        )}

        {page === 'wholesale' && (
          <>
            <PageIntro
              label="Wholesale / B2B"
              title={
                sub === 'catalogue'
                  ? 'Wholesale Catalogue'
                  : sub === 'dealer'
                    ? 'Become a Dealer'
                    : 'Trade Partnerships'
              }
              copy="Explore opportunities to stock Lovely Baby Products and grow your business."
              image="ride-on"
              tone="gold"
            />
            <Wholesale mode={sub} />
          </>
        )}

        {page === 'contact' && (
          <>
            <PageIntro
              label="Get in touch"
              title="Contact Us"
              copy="Have a product question or want to discuss a business partnership? Start here."
              image="sage"
              tone="blue"
            />
            <section className={`${wrap} grid gap-7 py-10 lg:grid-cols-[.8fr_1.2fr] lg:py-15`}>
              <div className="rounded-2xl bg-petal p-6 sm:p-8">
                <span className="mb-4 grid size-12 place-items-center rounded-full bg-white text-berry">
                  <Icon name="mail" />
                </span>
                <h2 className="text-2xl font-bold">How can we help?</h2>
                <p className="mt-3 leading-7 text-muted">
                  Use the preview form to try a general enquiry. For dealerships, distribution or
                  catalogue requests, use the wholesale enquiry form.
                </p>
                <a href={href('/wholesale')} className={`${secondary} mt-5`}>
                  Wholesale Enquiries <Icon name="arrow" size={17} />
                </a>
              </div>
              <EnquiryForm kind="contact" />
            </section>
          </>
        )}

        {(page === 'login' || page === 'signup') && (
          <section className={`${wrap} grid min-h-155 items-center py-10 lg:grid-cols-2 lg:py-16`}>
            <div className="hidden h-full min-h-130 rounded-l-3xl bg-[linear-gradient(135deg,#f6dce7,#eadff4)] lg:flex lg:flex-col lg:justify-end lg:p-10">
              <div className="max-w-md">
                <Icon name="sparkle" size={38} />
                <h2 className="mt-5 font-heading text-4xl font-bold leading-tight">Little moments deserve lovely care.</h2>
                <p className="mt-4 leading-7 text-muted">Sign in securely with a one-time code sent to your email.</p>
              </div>
            </div>
            <div className="mx-auto w-full max-w-md rounded-3xl border border-[#eadfe5] bg-white p-6 shadow-[0_20px_50px_rgba(66,38,55,.08)] sm:p-8 lg:rounded-l-none">
              <Kicker>{page === 'signup' ? 'Create account' : 'Welcome back'}</Kicker>
              <h1 className="mt-3 font-heading text-3xl font-bold">
                {page === 'signup' ? 'Sign up with email' : 'Sign in with email'}
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted">
                {page === 'signup'
                  ? 'Create your account in seconds. No password required.'
                  : 'We will send a secure 6-digit code to your email.'}
              </p>

              {page === 'signup' ? (
                <form className="mt-6 grid gap-4" onSubmit={registerWithEmail}>
                  <label className="grid gap-2 text-sm font-semibold" htmlFor="signup-name-page">
                    Full name
                    <input id="signup-name-page" className={field} type="text" autoComplete="name" required value={authName} onChange={(event) => setAuthName(event.target.value)} />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold" htmlFor="signup-email-page">
                    Email address
                    <input id="signup-email-page" className={field} type="email" autoComplete="email" required value={authEmail} onChange={(event) => setAuthEmail(event.target.value)} />
                  </label>
                  <button className={`${primary} min-h-12 w-full`} type="submit" disabled={authLoading}>
                    {authLoading ? 'Creating account...' : 'Create account'}
                  </button>
                  {authError && <p className="text-sm font-semibold text-red-700">{authError}</p>}
                  <p className="text-center text-sm text-muted">
                    Already have an account? <a className="font-bold text-berry hover:underline" href={href('/login')}>Sign in</a>
                  </p>
                </form>
              ) : (
                <form className="mt-6 grid gap-4" onSubmit={authStep === 'email' ? requestLoginOtp : verifyLoginOtp}>
                  {authStep === 'email' ? (
                    <>
                      <label className="grid gap-2 text-sm font-semibold" htmlFor="login-email-page">
                        Email address
                        <input id="login-email-page" className={field} type="email" autoComplete="email" required value={authEmail} onChange={(event) => setAuthEmail(event.target.value)} />
                      </label>
                      <button className={`${primary} min-h-12 w-full`} type="submit" disabled={authLoading}>
                        {authLoading ? 'Sending OTP...' : 'Send sign-in OTP'}
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="rounded-xl bg-petal p-3 text-sm leading-6 text-muted">
                        Enter the code sent to <strong className="text-ink">{authEmail}</strong>.
                      </p>
                      <label className="grid gap-2 text-sm font-semibold" htmlFor="login-otp-page">
                        6-digit OTP
                        <input
                          id="login-otp-page"
                          className="min-h-14 rounded-lg border border-[#ded7df] px-3 text-center text-xl font-bold tracking-[0.4em]"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          required
                          value={authOtp}
                          onChange={(event) => setAuthOtp(event.target.value.replace(/\D/g, '').slice(0, 6))}
                        />
                      </label>
                      <button className={`${primary} min-h-12 w-full`} type="submit" disabled={authLoading}>
                        {authLoading ? 'Signing in...' : 'Verify and sign in'}
                      </button>
                      <button type="button" className="min-h-11 text-sm font-bold text-berry" onClick={() => { setAuthStep('email'); setAuthOtp('') }}>
                        Use another email
                      </button>
                    </>
                  )}
                  {authError && <p className="text-sm font-semibold text-red-700">{authError}</p>}
                  <p className="text-center text-sm text-muted">
                    New to Lovely Baby? <a className="font-bold text-berry hover:underline" href={href('/signup')}>Create account</a>
                  </p>
                </form>
              )}
            </div>
          </section>
        )}

        {page === 'account' && (
          authUser?.role === 'admin' ? (
            <section className={`${wrap} py-10 lg:py-16`}>
              <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
                <aside className="h-fit rounded-2xl border border-[#eadfe5] bg-white p-4">
                  <div className="flex items-center gap-3 border-b border-[#eadfe5] pb-4">
                    <span className="grid size-11 place-items-center rounded-full bg-petal text-sm font-bold text-berry">
                      {authUser.name?.charAt(0).toUpperCase() || 'A'}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{authUser.name}</p>
                      <p className="text-xs font-bold uppercase tracking-wider text-berry">Administrator</p>
                    </div>
                  </div>
                  <nav className="mt-3 grid gap-1" aria-label="Admin dashboard">
                    {[
                      ['shop', 'Products', '/shop'],
                      ['box', 'Orders', '/orders'],
                      ['heart', 'Wishlist', '/wishlist'],
                      ['bag', 'Cart', '/cart'],
                    ].map(([icon, label, path]) => (
                      <a key={label} href={href(path)} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-petal hover:text-berry">
                        <Icon name={icon} size={18} /> {label}
                      </a>
                    ))}
                  </nav>
                  <button type="button" className="mt-4 min-h-11 w-full rounded-lg text-sm font-bold text-red-700 hover:bg-red-50" onClick={signOut}>
                    Sign out
                  </button>
                </aside>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-berry">Admin dashboard</p>
                  <h1 className="mt-2 font-heading text-3xl font-bold">Welcome, {authUser.name}</h1>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      ['box', 'Orders', 'View and manage', '/orders'],
                      ['shop', 'Products', 'Open catalogue', '/shop'],
                      ['heart', 'Wishlist', 'Saved products', '/wishlist'],
                      ['bag', 'Cart', 'Shopping session', '/cart'],
                    ].map(([icon, label, copy, path]) => (
                      <a key={label} href={href(path)} className="group rounded-2xl border border-[#eadfe5] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#dfbdd0] hover:shadow-[0_12px_30px_rgba(66,38,55,.08)]">
                        <span className="grid size-10 place-items-center rounded-xl bg-petal text-berry"><Icon name={icon} size={20} /></span>
                        <h2 className="mt-4 font-heading text-lg font-bold">{label}</h2>
                        <p className="mt-1 text-sm text-muted">{copy}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-berry">Open <Icon name="arrow" size={15} /></span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ) : (
          <section className={`${wrap} py-10 lg:py-16`}>
            {authUser ? (
              <div className="mx-auto max-w-2xl rounded-3xl border border-[#eadfe5] p-6 text-center sm:p-8">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-petal text-berry"><Icon name="user" size={28} /></span>
                <h1 className="mt-4 font-heading text-3xl font-bold">{authUser.name}</h1>
                <p className="mt-1 text-muted">{authUser.email}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <a className={`${secondary} justify-center`} href={href('/orders')}><Icon name="box" size={18} /> Orders</a>
                  <a className={`${secondary} justify-center`} href={href('/wishlist')}><Icon name="heart" size={18} /> Wishlist</a>
                  <a className={`${secondary} justify-center`} href={href('/cart')}><Icon name="bag" size={18} /> Cart</a>
                </div>
                <button type="button" className="mt-6 min-h-11 text-sm font-bold text-red-700" onClick={signOut}>Sign out</button>
              </div>
            ) : (
              <div className="mx-auto max-w-2xl rounded-3xl border border-[#eadfe5] p-6 text-center sm:p-8">
                <h1 className="text-2xl font-bold">Sign in to view your account</h1>
                <a className={`${primary} mt-5`} href={href('/login')}>Sign in</a>
              </div>
            )}
          </section>
          )
        )}

        {page === 'orders' && (
          <>
            <PageIntro
              label="Your account"
              title="Your orders"
              copy="Orders created in this preview are visible for the current session only. Nothing is paid for or shipped."
            />
            <section className={`${wrap} py-8 lg:py-12`}>
              {orders.length === 0 && (
                <div className="mb-5 rounded-2xl border border-[#eadfe5] p-5 sm:p-7">
                  <Icon name="box" size={25} />
                  <h2 className="mt-3 text-xl font-semibold">No preview orders yet</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Add a product to your cart and complete the preview checkout, or try tracking
                    the sample order below.
                  </p>
                  <a className={`${primary} mt-4`} href={href('/shop')}>
                    Explore products
                  </a>
                </div>
              )}
              <div className="grid gap-4">
                {[...orders, exampleOrder].map((order) => (
                  <article
                    key={order.id}
                    className={`rounded-2xl border border-[#eadfe5] p-5 sm:p-7 ${order.id === sub ? 'bg-petal' : 'bg-white'}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold">
                          {order.id} {order.id === exampleOrder.id && '· Sample order'}
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                          {dateLabel(order.date)} · {stages[order.stage]}
                        </p>
                      </div>
                      <a className={secondary} href={href(`/track/${order.id}`)}>
                        <Icon name="truck" size={18} /> Track Order
                      </a>
                    </div>
                    <ul className="mt-4 border-y border-[#eadfe5] py-2 text-sm">
                      {order.items.map((item) => (
                        <li
                          className="flex flex-wrap justify-between gap-2 py-1"
                          key={item.product.id}
                        >
                          <span>
                            {item.quantity} × {item.product.name}
                          </span>
                          <span>{money(item.quantity * item.product.price)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm font-semibold">
                      Demo total:{' '}
                      {money(
                        order.items.reduce(
                          (sum, item) => sum + item.quantity * item.product.price,
                          0,
                        ),
                      )}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'track' && <OrderTracking key={sub || 'tracking'} id={sub} orders={orders} />}

        {page === 'wishlist' && (
          <>
            <PageIntro
              label="Saved for later"
              title="Your wishlist"
              copy={`${wishlist.length} ${wishlist.length === 1 ? 'product is' : 'products are'} saved in this preview session.`}
            />
            <section className={`${wrap} py-8 lg:py-12`}>
              {wishlist.length ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {products.filter((product) => wishlist.includes(product.id)).map((product) => (
                    <article key={product.id} className="overflow-hidden rounded-2xl border border-[#eadfe5] bg-white">
                      <a href={href(`/product/${product.id}`)}>
                        <Photo name={product.image} alt={product.name} className="aspect-[1.35] w-full object-cover" eager />
                      </a>
                      <div className="p-5">
                        <h2 className="font-heading text-lg font-semibold">{product.name}</h2>
                        <p className="mt-1 text-sm text-muted">{product.price ? money(product.price) : 'Enquire for pricing'}</p>
                        <div className="mt-4 grid gap-2">
                          {product.price > 0 && (
                            <button type="button" className={primary} onClick={() => add(product)}>
                              <Icon name="bag" size={18} /> Add to Cart
                            </button>
                          )}
                          <button
                            type="button"
                            className="min-h-11 text-sm font-semibold text-muted hover:text-berry"
                            onClick={() => toggle(product)}
                          >
                            Remove from wishlist
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mx-auto max-w-xl rounded-3xl bg-petal px-6 py-12 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-white text-berry">
                    <Icon name="heart" size={26} />
                  </span>
                  <h2 className="mt-4 text-2xl font-bold">No favourites yet</h2>
                  <p className="mt-2 text-muted">Tap the heart on products you want to remember.</p>
                  <a className={`${primary} mt-5`} href={href('/shop')}>Explore Products</a>
                </div>
              )}
            </section>
          </>
        )}

        {page === 'cart' && (
          <>
            <PageIntro
              label="Shopping bag"
              title="Your cart"
              copy="Review the items you have added before creating a preview order."
            />
            <section className={`${wrap} grid items-start gap-6 py-8 lg:grid-cols-[1fr_360px] lg:py-12`}>
              {cartCount ? (
                <>
                  <div className="divide-y divide-[#eadfe5] rounded-2xl border border-[#eadfe5]">
                    {products.filter((product) => cart[product.id] > 0).map((product) => (
                      <article key={product.id} className="flex gap-4 p-4 sm:p-5">
                        <a href={href(`/product/${product.id}`)} className="shrink-0">
                          <Photo name={product.image} alt={product.name} className="size-24 rounded-xl object-cover sm:size-32" />
                        </a>
                        <div className="min-w-0 flex-1">
                          <h2 className="font-heading text-lg font-semibold">{product.name}</h2>
                          <p className="mt-1 text-sm text-muted">{money(product.price)}</p>
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <div className="flex items-center rounded-lg border border-[#dfced7]">
                              <button type="button" className={iconButton} aria-label="Decrease quantity" onClick={() => quantity(product.id, -1)}>
                                <Icon name="minus" size={16} />
                              </button>
                              <span className="min-w-8 text-center text-sm font-semibold">{cart[product.id]}</span>
                              <button type="button" className={iconButton} aria-label="Increase quantity" onClick={() => quantity(product.id, 1)}>
                                <Icon name="plus" size={16} />
                              </button>
                            </div>
                            <button type="button" className="min-h-11 text-sm font-semibold text-muted hover:text-berry" onClick={() => quantity(product.id, -cart[product.id])}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                  <aside className="rounded-2xl bg-petal p-5 sm:p-6">
                    <h2 className="text-xl font-bold">Order summary</h2>
                    <div className="mt-4 flex justify-between gap-3 border-t border-[#e7d5df] pt-4 font-semibold">
                      <span>Demo subtotal</span><span>{money(cartTotal)}</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted">No payment or delivery charges are collected in this preview.</p>
                    <button type="button" className={`${primary} mt-5 w-full`} onClick={() => setCheckout((previous) => !previous)}>
                      {checkout ? 'Hide Checkout' : 'Preview Checkout'}
                    </button>
                    {checkout && (
                      <div className="mt-3 rounded-lg bg-white p-4 text-sm leading-6 text-muted">
                        <p>Create a demo order for {cartCount} {cartCount === 1 ? 'item' : 'items'}.</p>
                        <button type="button" className={`${secondary} mt-3 w-full`} onClick={placePreviewOrder}>
                          Create Demo Order
                        </button>
                      </div>
                    )}
                  </aside>
                </>
              ) : (
                <div className="lg:col-span-2 mx-auto max-w-xl rounded-3xl bg-petal px-6 py-12 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-white text-berry"><Icon name="bag" size={26} /></span>
                  <h2 className="mt-4 text-2xl font-bold">Your cart is empty</h2>
                  <p className="mt-2 text-muted">Explore the collection to find a sample product.</p>
                  <a className={`${primary} mt-5`} href={href('/shop')}>Continue Shopping</a>
                </div>
              )}
            </section>
          </>
        )}

        {((page &&
          ![
            'shop',
            'product',
            'about',
            'wholesale',
            'contact',
            'gallery',
            'orders',
            'track',
            'wishlist',
            'cart',
            'login',
            'signup',
            'account',
          ].includes(page)) ||
          (page === 'product' && !currentProduct)) && (
          <PageIntro
            label="Page not found"
            title="We couldn’t find that page"
            copy="Return home to explore the Lovely Baby collection."
          />
        )}
        {page && <MiniProductBanner page={page} />}
      </main>

      <footer>
        <div className="relative overflow-hidden border-y border-[#eadde5] bg-[linear-gradient(135deg,#fbf2f6_0%,#fffafc_55%,#f2eef8_100%)]">
          <div className="newsletter-glow pointer-events-none absolute -top-20 right-[10%] size-52 rounded-full bg-[#efbed3]/30 blur-3xl" />
          <div className={`${wrap} relative grid gap-6 py-8 md:grid-cols-[1fr_minmax(340px,.78fr)] md:items-center md:py-10`}>
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-berry uppercase">
                <span className="h-px w-7 bg-berry" /> Stay connected
              </p>
              <p className="mt-3 font-heading text-2xl leading-tight font-bold tracking-[-0.025em] text-ink sm:text-3xl">
                Bringing Happiness to Every Little Journey.
              </p>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                Follow new arrivals, product stories and thoughtful ideas for little journeys.
              </p>
            </div>
            <Newsletter />
          </div>
        </div>
        <div className="bg-[#241d29] text-white">
          <div
            className={`${wrap} grid grid-cols-2 gap-x-5 gap-y-9 py-10 sm:gap-x-8 lg:grid-cols-[1.55fr_.7fr_.8fr_.9fr] lg:py-14`}
          >
            <div className="col-span-2 lg:col-span-1">
              <a href={href('/')} className="group inline-flex items-center gap-3">
                <Photo
                  name="official-logo"
                  alt=""
                  className="size-16 rounded-full bg-white p-1 object-contain shadow-[0_8px_24px_rgba(0,0,0,.16)] transition duration-300 group-hover:scale-105"
                  eager
                />
                <span className="font-heading text-lg font-semibold leading-tight transition group-hover:text-[#ffd4e5]">Lovely Baby Products</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-7 text-[#dfd5dc]">
                Indian manufacturer of baby tricycles, cradles and children’s products since 2000.
              </p>
              <div className="mt-5 space-y-3 text-sm leading-6 text-[#f3edf1]">
                <a
                  href="mailto:sales@lovelybabyproducts.in"
                  className="group flex items-start gap-2.5 transition hover:translate-x-1 hover:text-white"
                >
                  <Icon name="mail" size={18} />
                  <span>sales@lovelybabyproducts.in</span>
                </a>
                <p className="max-w-sm">
                  2094, Phase, 2, Sector 38, Rai, Sonipat, Haryana 131029
                </p>
              </div>
              <a
                href={href('/gallery')}
                className="mt-5 inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-[#776778] px-3.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-[#dfb0c6] hover:bg-[#fff]/10 hover:text-white"
              >
                <img
                  src="/Logo%20Instagram%20PNG%20Transparent%20With%20Clear%20Background%20ID%20475592%20_%20TopPNG.png"
                  alt=""
                  className="size-6 object-contain"
                />
                Instagram Gallery
              </a>
            </div>
            {[
              [
                'Shop',
                [
                  ['All Products', '/shop'],
                  ['Baby Tricycles', '/shop/tricycles'],
                  ['Baby Cradles', '/shop/cradles'],
                  ['Kids Ride-Ons', '/shop/ride-ons'],
                ],
              ],
              [
                'Customer Care',
                [
                  ['Your Orders', '/orders'],
                  ['Track Order', '/track'],
                  ['Contact Us', '/contact'],
                ],
              ],
              [
                'Company',
                [
                  ['About Us', '/about'],
                  ['Wholesale / B2B', '/wholesale'],
                  ['Request Catalogue', '/wholesale/catalogue'],
                ],
              ],
            ].map(([label, links]) => (
              <div key={label}>
                <h2 className="font-heading text-sm font-semibold tracking-[0.08em] uppercase">{label}</h2>
                <ul className="mt-3 space-y-1">
                  {links.map(([text, path]) => (
                    <li key={path}>
                      <a
                        href={href(path)}
                        className="inline-flex min-h-10 items-center text-sm text-[#dfd5dc] transition duration-200 hover:translate-x-1 hover:text-white"
                      >
                        {text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#4a3d4d]">
            <div className={`${wrap} flex flex-col gap-2 py-5 text-sm text-[#d7ccd5] sm:flex-row sm:items-center sm:justify-between`}>
              <p>© {new Date().getFullYear()} Lovely Baby Products. All rights reserved.</p>
              <p className="inline-flex items-center gap-2 font-medium text-white">
                <Icon name="flag" size={16} /> Made in India
              </p>
            </div>
          </div>
        </div>
      </footer>

      {overlay && (
        <Dialog
          key={overlay.type}
          title={overlayTitle}
          onClose={() => setOverlay(null)}
          wide={overlay.type === 'gallery'}
        >
          {overlay.type === 'menu' && (
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {[...nav, ['Your Orders', '/orders'], ['Track Order', '/track']].map(
                ([label, path]) => (
                  <a
                    key={path}
                    className={`flex min-h-12 items-center justify-between rounded-lg px-3 font-semibold ${route === path ? 'bg-petal text-berry' : 'hover:bg-petal'}`}
                    aria-current={route === path ? 'page' : undefined}
                    href={href(path)}
                    onClick={() => setOverlay(null)}
                  >
                    {label}
                    <Icon name="arrow" size={17} />
                  </a>
                ),
              )}
              <p className="mt-3 border-t border-[#eedfe7] pt-4 text-sm text-muted">
                Indian manufacturer since 2000
              </p>
            </nav>
          )}

          {overlay.type === 'search' && (
            <>
              <label className="grid gap-2 text-sm font-semibold">
                Product name or category
                <input
                  type="search"
                  className={field}
                  autoFocus
                  placeholder="Try tricycle or cradle"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              {!search.trim() && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {categories.slice(0, 3).map((item) => (
                    <a
                      key={item.slug}
                      href={href(`/shop/${item.slug}`)}
                      onClick={() => setOverlay(null)}
                      className="inline-flex min-h-11 items-center rounded-full bg-petal px-3 text-sm font-semibold text-berry hover:underline"
                    >
                      {item.title}
                    </a>
                  ))}
                </div>
              )}
              <h3 aria-live="polite" className="mt-5 mb-1 text-sm font-bold">
                {search.trim()
                  ? `${searchResults.length} ${searchResults.length === 1 ? 'result' : 'results'}`
                  : 'Explore the collection'}
              </h3>
              {searchResults.length ? (
                searchResults.map((product) => listItem(product))
              ) : (
                <p className="mt-3 text-sm text-muted">
                  No matches. Try a product category such as “tricycles”.
                </p>
              )}
            </>
          )}

          {overlay.type === 'account' && (
            <>
              {authUser ? (
                <div className="rounded-2xl bg-petal p-5">
                  <Icon name="user" size={25} />
                  <h3 className="mt-2 text-lg font-semibold">{authUser.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{authUser.email}</p>
                </div>
              ) : (
                <>
                  <div className="mb-4 grid grid-cols-2 rounded-xl bg-[#f7eff3] p-1">
                    <button
                      type="button"
                      className={`min-h-10 rounded-lg text-sm font-bold transition ${
                        authMode === 'signin' ? 'bg-white text-berry shadow-sm' : 'text-muted'
                      }`}
                      onClick={() => {
                        setAuthMode('signin')
                        setAuthStep('email')
                        setAuthError('')
                      }}
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      className={`min-h-10 rounded-lg text-sm font-bold transition ${
                        authMode === 'signup' ? 'bg-white text-berry shadow-sm' : 'text-muted'
                      }`}
                      onClick={() => {
                        setAuthMode('signup')
                        setAuthStep('email')
                        setAuthError('')
                      }}
                    >
                      Sign up
                    </button>
                  </div>
                  <form
                    className="grid gap-3"
                    onSubmit={
                      authMode === 'signup'
                        ? registerWithEmail
                        : authStep === 'email'
                          ? requestLoginOtp
                          : verifyLoginOtp
                    }
                  >
                  {authMode === 'signup' && (
                    <label className="grid gap-2 text-sm font-semibold" htmlFor="signup-name">
                      Full name
                      <input
                        id="signup-name"
                        className="min-h-11 rounded-lg border border-[#dccfd7] px-3 font-normal"
                        type="text"
                        autoComplete="name"
                        required
                        value={authName}
                        onChange={(event) => setAuthName(event.target.value)}
                      />
                    </label>
                  )}
                  {authStep === 'email' ? (
                    <>
                      <label className="grid gap-2 text-sm font-semibold" htmlFor="login-email">
                        Email address
                        <input
                          id="login-email"
                          className="min-h-11 rounded-lg border border-[#dccfd7] px-3 font-normal"
                          type="email"
                          autoComplete="email"
                          required
                          value={authEmail}
                          onChange={(event) => setAuthEmail(event.target.value)}
                        />
                      </label>
                      <button className="button-primary min-h-11" type="submit" disabled={authLoading}>
                        {authLoading
                          ? authMode === 'signup'
                            ? 'Creating account...'
                            : 'Sending...'
                          : authMode === 'signup'
                            ? 'Create account'
                            : 'Send sign-in OTP'}
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="text-sm leading-6 text-muted">
                        Enter the 6-digit code sent to {authEmail}.
                      </p>
                      <label className="grid gap-2 text-sm font-semibold" htmlFor="login-otp">
                        Sign-in OTP
                        <input
                          id="login-otp"
                          className="min-h-11 rounded-lg border border-[#dccfd7] px-3 text-center text-lg tracking-[0.35em]"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          required
                          value={authOtp}
                          onChange={(event) => setAuthOtp(event.target.value.replace(/\D/g, '').slice(0, 6))}
                        />
                      </label>
                      <button className="button-primary min-h-11" type="submit" disabled={authLoading}>
                        {authLoading ? 'Signing in...' : 'Verify and sign in'}
                      </button>
                      <button
                        className="text-sm font-semibold text-berry"
                        type="button"
                        onClick={() => {
                          setAuthStep('email')
                          setAuthOtp('')
                          setAuthError('')
                        }}
                      >
                        Use another email
                      </button>
                    </>
                  )}
                  {authError && <p className="text-sm font-semibold text-red-700">{authError}</p>}
                </form>
                </>
              )}
              <div className="mt-3 divide-y divide-[#eedfe7]">
                {authUser && (
                  <button
                    className="flex min-h-14 w-full items-center gap-3 text-sm font-semibold text-red-700"
                    type="button"
                    onClick={signOut}
                  >
                    <Icon name="close" />
                    Sign out
                  </button>
                )}
                {[
                  ['box', 'Your Orders', '/orders'],
                  ['truck', 'Track Order', '/track'],
                ].map(([icon, label, path]) => (
                  <a
                    key={path}
                    className="flex min-h-14 items-center gap-3 text-sm font-semibold hover:text-berry"
                    href={href(path)}
                    onClick={() => setOverlay(null)}
                  >
                    <Icon name={icon} />
                    {label}
                    <span className="ml-auto">
                      <Icon name="arrow" size={17} />
                    </span>
                  </a>
                ))}
                {['wishlist', 'cart'].map((type) => (
                  <button
                    key={type}
                    className="flex min-h-14 w-full items-center gap-3 text-sm font-semibold capitalize hover:text-berry"
                    type="button"
                    onClick={() => open(type)}
                  >
                    <Icon name={type === 'wishlist' ? 'heart' : 'bag'} />
                    {type}
                    <span className="ml-auto">
                      <Icon name="arrow" size={17} />
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {overlay.type === 'wishlist' &&
            (wishlist.length ? (
              products
                .filter((product) => wishlist.includes(product.id))
                .map((product) =>
                  listItem(
                    product,
                    <div className="flex flex-wrap items-center gap-x-4">
                      {product.price > 0 && (
                        <button
                          type="button"
                          className="min-h-11 text-sm font-semibold text-berry hover:underline"
                          onClick={() => add(product)}
                        >
                          Add to Cart
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="min-h-11 text-sm font-semibold text-muted hover:underline"
                        onClick={() => toggle(product)}
                      >
                        Remove
                      </button>
                    </div>,
                  ),
                )
            ) : (
              <div className="rounded-2xl bg-petal p-5">
                <Icon name="heart" size={26} />
                <h3 className="mt-2 text-lg font-semibold">Keep your favourites close</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Tap the heart on a product to save it here.
                </p>
                <a
                  href={href('/shop')}
                  onClick={() => setOverlay(null)}
                  className={`${primary} mt-4`}
                >
                  Explore Products
                </a>
              </div>
            ))}

          {overlay.type === 'cart' &&
            (cartCount ? (
              <>
                {products
                  .filter((product) => cart[product.id] > 0)
                  .map((product) =>
                    listItem(
                      product,
                      <div className="mt-2 flex flex-wrap items-center gap-1">
                        <button
                          type="button"
                          className={`${iconButton} border border-[#eedfe7]`}
                          aria-label={`Decrease quantity for ${product.name}`}
                          onClick={() => quantity(product.id, -1)}
                        >
                          <Icon name="minus" size={16} />
                        </button>
                        <span
                          className="min-w-7 text-center text-sm font-semibold"
                          aria-label={`Quantity ${cart[product.id]}`}
                        >
                          {cart[product.id]}
                        </span>
                        <button
                          type="button"
                          className={`${iconButton} border border-[#eedfe7]`}
                          aria-label={`Increase quantity for ${product.name}`}
                          onClick={() => quantity(product.id, 1)}
                        >
                          <Icon name="plus" size={16} />
                        </button>
                        <button
                          type="button"
                          className="min-h-11 px-2 text-sm text-muted hover:text-berry"
                          onClick={() => quantity(product.id, -cart[product.id])}
                        >
                          Remove
                        </button>
                      </div>,
                    ),
                  )}
                <div className="mt-6 rounded-2xl bg-petal p-4">
                  <div className="flex justify-between gap-3 font-semibold">
                    <span>Demo subtotal</span>
                    <span>{money(cartTotal)}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    No payment, address, or delivery required.
                  </p>
                  <button
                    className={`${primary} mt-4 w-full`}
                    type="button"
                    aria-expanded={checkout}
                    onClick={() => setCheckout((previous) => !previous)}
                  >
                    {checkout ? 'Hide Checkout Preview' : 'Preview Checkout'}
                  </button>
                  {checkout && (
                    <div className="mt-3 rounded-lg border border-[#eadde5] bg-white p-3 text-sm leading-6 text-muted">
                      <p>
                        Create a preview order for {cartCount} {cartCount === 1 ? 'item' : 'items'}{' '}
                        and try tracking it. No real order will be placed.
                      </p>
                      <button
                        type="button"
                        className={`${secondary} mt-3 w-full`}
                        onClick={placePreviewOrder}
                      >
                        Create Demo Order <Icon name="arrow" size={17} />
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="rounded-2xl bg-petal p-5">
                <Icon name="bag" size={26} />
                <h3 className="mt-2 text-lg font-semibold">Your cart is empty</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Explore the collection to find a sample product.
                </p>
                <a
                  href={href('/shop')}
                  onClick={() => setOverlay(null)}
                  className={`${primary} mt-4`}
                >
                  Continue Shopping
                </a>
              </div>
            ))}

          {overlay.type === 'gallery' && (
            <>
              <div className="relative overflow-hidden rounded-[1.35rem] bg-[#f8f5f7]">
                <Photo
                  name={overlay.item[0]}
                  alt={overlay.item[1]}
                  className="max-h-[72vh] w-full object-contain"
                  eager
                />
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  {overlay.item[2] && <p className="text-[10px] font-bold tracking-[0.14em] text-berry uppercase">{overlay.item[2]}</p>}
                  <p className="mt-1 font-heading text-lg font-bold text-ink">{overlay.item[1]}</p>
                </div>
                <p className="shrink-0 text-xs text-muted">Lovely Baby Gallery</p>
              </div>
            </>
          )}

          <div
            role="status"
            className={
              notice
                ? 'sticky bottom-0 mt-4 flex items-center gap-2 rounded-lg bg-[#2b2030] px-4 py-3 text-sm font-medium text-white shadow-lg'
                : 'sr-only'
            }
          >
            {notice && (
              <>
                <Icon name="check" size={18} />
                {notice}
              </>
            )}
          </div>
        </Dialog>
      )}

      {!overlay && (
        <div
          role="status"
          className={
            notice
              ? 'fixed right-4 bottom-4 left-4 z-40 flex items-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-md sm:left-auto'
              : 'sr-only'
          }
        >
          {notice && (
            <>
              <Icon name="check" size={18} />
              {notice}
            </>
          )}
        </div>
      )}
    </>
  )
}
