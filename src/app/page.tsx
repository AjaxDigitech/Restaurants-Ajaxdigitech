import { TopBar } from "@/components/TopBar";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { PortfolioPageClient } from "@/components/PortfolioPageClient";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main id="main">
        <PortfolioPageClient />
      </main>
      <Footer />
    </>
  );
}
