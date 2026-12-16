import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { PageIntro } from '@/components/PageIntro'
import { Button } from '@/components/Button'
import { Border } from '@/components/Border'
import { ContactBlock } from '@/components/ContactBlock'
import {
  PortfolioCategories,
  type Piece,
  type PortfolioCategory,
} from '@/components/PortfolioGallery'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Portfolio',
  description:
    'See the work. Sermon series, announcements, kids, youth, social media, cards and print, banners and signage, and logos and branding designed by Emily Farmer for churches across the country.',
  path: '/portfolio',
})

function titleCase(slug: string): string {
  return slug
    .split('-')
    .map((w) => (w.length <= 2 ? w : w[0].toUpperCase() + w.slice(1)))
    .join(' ')
}

// Notes shown under a piece when it is opened full size, keyed by file slug.
const CAPTIONS: Record<string, string> = {
  'kids-frontier-station': 'This is VBS branding.',
}

// Tall pieces that need a taller tile than their section's default, keyed by
// file slug, so they show at a readable size without clicking.
const TILE_ASPECT: Record<string, string> = {
  'cards-youth-sundays-banner': 'aspect-[3/4]',
  'cards-youth-leadership-center-banner': 'aspect-[3/4]',
}

// Build the Piece list for a category from bare file slugs (without the
// /portfolio/ prefix or extension). `label` is the per-tile caption; `altLead`
// is woven into each alt string.
function build(
  files: string[],
  label: string,
  altLead: string,
  ext = 'webp',
): Piece[] {
  return files.map((file) => {
    const name = titleCase(file.replace(/^[a-z]+-/, '').replace(/-/g, ' '))
    return {
      src: `/portfolio/${file}.${ext}`,
      alt: `${altLead}: ${name}`,
      category: label,
      ...(CAPTIONS[file] ? { caption: CAPTIONS[file] } : {}),
      ...(TILE_ASPECT[file] ? { aspectClass: TILE_ASPECT[file] } : {}),
    }
  })
}

const CATEGORIES: PortfolioCategory[] = [
  {
    key: 'sermon-series',
    title: 'Sermon series',
    description:
      'Custom series art built around your church and your message, sized for ProPresenter, screens, print and social.',
    aspectClass: 'aspect-video',
    items: [
      ...build(
        [
          'sermon-series-asset',
          'sermon-off-the-rails',
          'sermon-malachi',
          'sermon-the-god-who-gives',
          'sermon-good-news',
          'sermon-come-and-see',
          'sermon-jesus-withdrew',
          'sermon-chapters',
          'sermon-brighter-days-ahead',
          'sermon-believe',
          'sermon-awaken',
          'sermon-reimagining-community',
          'sermon-joy-in-every-season',
          'sermon-matters-of-the-heart',
          'sermon-drive-in-church',
          'sermon-me-i-want-to-be',
          'sermon-reset',
          'sermon-this-is-church',
          'sermon-faq',
          'sermon-series-shot-4',
        ],
        'Sermon series',
        'Sermon series art',
      ),
      ...build(['sermon-come-and-see-watercolor'], 'Sermon series', 'Sermon series art'),
    ],
  },
  {
    key: 'announcements',
    title: 'Announcements',
    description:
      'Weekly screen and social graphics for everything happening at your church, formatted for every platform you use.',
    aspectClass: 'aspect-video',
    items: build(
      [
        'announcements-follow-the-leader',
        'announcements-eat-up',
        'announcements-serve',
        'announcements-christmas-at-one-church',
        'announcements-leadership-cohort',
        'announcements-pastoral-care-card',
        'announcements-school-supply-outreach',
        'announcements-womens-christmas-tea',
        'announcements-christmas-party',
        'announcements-community-food-box',
        'signage-holiday-food',
        'announcements-commvnity',
        'announcements-pursuit-mountain-climbing',
        'announcements-fall-fest',
        'announcements-indians-baseball-game',
        'announcements-baptism',
        'announcements-easter-services',
        'announcements-21-day-focus',
        'announcements-welcome-dinner',
        'announcements-men-made-strong',
        'announcements-food-pantry',
        'announcements-clothing-drive',
        'announcements-august-bbq',
        'announcements-garage',
        'announcements-slide-shot',
      ],
      'Announcement',
      'Announcement graphic',
    ),
  },
  {
    key: 'kids',
    title: 'Kids',
    description:
      'Bright, playful graphics for kids ministry, VBS and family events, from games to weekly screens.',
    aspectClass: 'aspect-video',
    items: build(
      [
        'youth-shot-4',
        'kids-tic-tac-go',
        'kids-taco-toss',
        'kids-4-way-traffic-jam',
        'kids-frontier-station',
        'kids-lego-drive',
        'kids-mega-football',
        'kids-no-thumbs-challenge',
        'kids-baby-bottle-fundraiser',
        'kids-mission-kids',
        'kids-parenting-disciples',
        'youth-shot-5',
        'kids-stack-em-cup-tower',
        'kids-unto-us-a-child-is-born',
        'kids-family-christmas-party',
      ],
      'Kids',
      'Kids ministry graphic',
    ),
  },
  {
    key: 'youth',
    title: 'Youth',
    description:
      'Bold graphics for student ministry, youth nights and mission trips, built to connect with teens.',
    aspectClass: 'aspect-video',
    items: build(
      [
        'youth-shot-2',
        'cards-youth-sundays-banner',
        'cards-youth-leadership-center-banner',
        'kids-youth-welcome-weeks',
        'kids-bridge-youth',
        'kids-10-40-experience',
        'kids-home-court',
        'youth-timothy',
        'youth-open-conversations',
        'youth-shot-1',
        'kids-counter-culture',
      ],
      'Youth',
      'Youth ministry graphic',
    ),
  },
  {
    key: 'social-media',
    title: 'Social media',
    description:
      'On-brand posts and story templates for every ministry, consistent across every platform.',
    aspectClass: 'aspect-square',
    items: [
      ...build(
        [
          'social-smp-26',
          'social-asset-1',
          'social-smp-28',
          'social-fathers-day',
          'social-first-fridays-beach',
          'social-21-days-prayer-fasting',
          'social-service-canceled',
          'social-sermons-apple-spotify',
          'social-one-church-podcast',
          'social-baptism-sunday',
          'social-easter',
          'social-joy-to-the-world',
          'social-circles',
          'social-good-friday',
          'social-1-peter',
          'social-summer-sundays',
          'social-asset-2',
          'social-smp-1',
          'social-smp-8',
          'social-smp-9',
          'social-smp-10',
          'social-smp-18',
          'social-christmas-night-of-worship',
          'social-smp-21',
          'social-smp-23',
          'social-first-fridays-palms',
          'social-smp-35',
          'social-small-groups',
          'social-smp-40',
        ],
        'Social media',
        'Social media graphic',
      ),
    ],
  },
  {
    key: 'cards-print',
    title: 'Cards and print',
    description:
      'Connect cards, welcome cards and print pieces, formatted for your printer at the right size.',
    aspectClass: 'aspect-[3/4]',
    items: build(
      [
        'cards-welcome-card-sunset',
        'cards-connect-card-soft-teal',
        'cards-connect-card-bold-black',
        'cards-find-purpose',
      ],
      'Cards & print',
      'Print design',
    ),
  },
  {
    key: 'banners-signage',
    title: 'Banners and signage',
    description:
      'Retractable banners and signs that help guests find their way, sized and ready for print.',
    aspectClass: 'aspect-[3/4]',
    items: build(
      [
        'cards-sunday-services-banner',
        'cards-one-church-service-banner',
        'cards-give-here',
        'cards-youth-sundays-banner',
        'cards-youth-leadership-center-banner',
      ],
      'Banners & signage',
      'Banner and signage design',
    ),
  },
  {
    key: 'logos-branding',
    title: 'Logos and branding',
    description:
      'Church logos, sub-brands and full identity systems built to last across every surface.',
    aspectClass: 'aspect-[4/3]',
    items: build(
      [
        'logos-biblical-counseling-training',
        'logos-santa-maria-young-adults',
        'logos-local-church',
        'logos-logo-1',
        'logos-logo-2',
        'logos-logo-4',
        'logos-logo-5',
        'logos-logo-8',
      ],
      'Logo & branding',
      'Logo design',
    ),
  },
]

export default function PortfolioPage() {
  return (
    <>
      <PageIntro eyebrow="Portfolio" title="See the work.">
        <p>
          Sermon series, announcements, kids, youth, social media, cards and print, banners and signage, and logos and branding. Click any piece to see it full size.
        </p>
      </PageIntro>

      <Container className="mt-16 sm:mt-24">
        <PortfolioCategories categories={CATEGORIES} />
      </Container>

      <Container className="mt-24 sm:mt-32">
        <Border className="pt-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl">
              See more in detail.
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Each church I work with gets a custom approach. Browse the case studies for the story behind each engagement.
            </p>
            <div className="mt-8">
              <Button href="/case-studies">Browse case studies</Button>
            </div>
          </div>
        </Border>
      </Container>

      <ContactBlock heading="Talk to Emily." source="portfolio">
        <p>
          Share your church name and email, and Emily will reach out to schedule an appointment.
        </p>
      </ContactBlock>
    </>
  )
}
