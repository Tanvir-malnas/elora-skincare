import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import HeroBanner from '@/components/home/HeroBanner'
import BenefitsStrip from '@/components/home/BenefitsStrip'
import CategoryGrid from '@/components/home/CategoryGrid'
import BestsellersSection from '@/components/home/BestsellersSection'
import EditorialBanner from '@/components/home/EditorialBanner'
import SkinConcernsSection from '@/components/home/SkinConcernsSection'
import RoutineSection from '@/components/home/RoutineSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FAQSection from '@/components/home/FAQSection'
import NewsletterSection from '@/components/home/NewsletterSection'

export default function Home() {
  usePageTitle(PAGE_SEO.home.title, PAGE_SEO.home.description)

  return (
    <>
      <HeroBanner />
      <BenefitsStrip />
      <CategoryGrid />
      <BestsellersSection />
      <EditorialBanner />
      <SkinConcernsSection />
      <RoutineSection />
      <TestimonialsSection />
      <FAQSection />
      <NewsletterSection />
    </>
  )
}
