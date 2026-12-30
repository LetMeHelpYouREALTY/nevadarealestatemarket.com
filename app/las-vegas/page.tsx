import type { Metadata } from "next";
import { MarketAreaIndex } from "@/components/market/MarketAreaIndex";
import { lasVegasCommunities } from "@/lib/market-communities/las-vegas";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { agentInfo } from "@/lib/site-config";
import { getHeroImageByKey } from "@/lib/hero-images";

export const metadata: Metadata = buildPageMetadata({
  title: "Las Vegas NV Real Estate | Neighborhoods & Homes For Sale",
  description:
    "Las Vegas Nevada real estate market and neighborhood guides. Centennial Hills, Spring Valley, Rhodes Ranch & more. Dr. Jan Duffy · " +
    agentInfo.phone,
  path: "/las-vegas",
  keywords: [
    "Las Vegas real estate",
    "Las Vegas homes for sale",
    "Las Vegas housing market",
  ],
});

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Nevada Market", url: "/nevada-real-estate-market" },
  { name: "Las Vegas", url: "/las-vegas" },
];

const faqs = [
  {
    question: "What is the Las Vegas median home price in 2026?",
    answer:
      "Las Vegas REALTORS® reported a $476,000 Southern Nevada single-family median for November 2026, down 2.7% year over year, with nearly a seven-month supply and 7,753 homes listed without offers.",
  },
  {
    question:
      "Which Las Vegas neighborhoods have parks, trails, and master-planned amenities?",
    answer:
      "Buyers often compare Summerlin, Henderson, Skye Canyon, Mountains Edge, and Centennial Hills for parks, trails, and master-planned amenities plus commute times.",
  },
];

export default function LasVegasPage() {
  return (
    <MarketAreaIndex
      path="/las-vegas"
      seoTitle="Las Vegas NV Real Estate Market"
      seoDescription="Las Vegas neighborhood guides, median prices, and market trends."
      breadcrumbs={breadcrumbs}
      faqs={faqs}
      hero={getHeroImageByKey("las-vegas")}
      title="Las Vegas, NV Real Estate"
      subtitle="From guard-gated golf communities to walkable urban living — every Las Vegas neighborhood has its own story."
      sectionTitle="Las Vegas Neighborhoods"
      sectionDescription="Each corridor has different price points, lifestyles, and appreciation patterns. Start with the community that matches your goals."
      areaPath="/las-vegas"
      communities={lasVegasCommunities}
      ctaTitle="Need Help Narrowing the Valley?"
      ctaDescription="Tell me your budget, commute, and lifestyle priorities — I'll shortlist the neighborhoods worth touring."
    />
  );
}
