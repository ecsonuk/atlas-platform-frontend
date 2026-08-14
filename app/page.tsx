import { api } from "@/lib/api";
import ArticleCard from "@/components/ArticleCard";
import MagazineHero from "@/components/MagazineHero";
import NewsGrid from "@/components/NewsGrid";
import BreakingNews from "@/components/BreakingNews";
import EditorialSection from "@/components/EditorialSection";
import FeaturedDeals from "@/components/FeaturedDeals";
import Newsletter from "@/components/Newsletter";
import SectionHeader from "@/components/homepage/SectionHeader";
import ArticleMeta from "@/components/homepage/ArticleMeta";
import FeaturedHero from "@/components/homepage/FeaturedHero";
import LatestNews from "@/components/homepage/LatestNews";
import CategorySection from "@/components/homepage/CategorySection";
import DealsStrip from "@/components/homepage/DealsStrip";

export default async function HomePage() {

const response: any = await api("/homepage");

const {
  hero,
  featured,
  breaking,
  latest,
  sections,
  featuredOffers,
  merchants,
} = response.data;

console.log(response.data);

return (
  <>

    <FeaturedHero
      hero={hero}
      side={featured}
    />

    <BreakingNews
      articles={breaking}
    />

    <LatestNews
      articles={latest}
    />

{sections.map((section: any) => (

  <CategorySection
    key={section.slug}
    title={section.title}
    subtitle={`Latest ${section.title} news and updates`}
    href={`/category/${section.slug}`}
    articles={section.articles}
  />

))}

<DealsStrip
  offers={featuredOffers}
/>

<Newsletter />

</>
  );
}
