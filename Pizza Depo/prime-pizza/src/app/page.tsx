import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import OrderNowBanner from "@/components/OrderNowBanner";
import MenuSection from "@/components/MenuSection";
import PrimePerks from "@/components/PrimePerks";
import FundraisingSection from "@/components/FundraisingSection";
import EmailSignup from "@/components/EmailSignup";
import InstagramFeed from "@/components/InstagramFeed";
import Footer from "@/components/Footer";
import AnnouncementModal from "@/components/AnnouncementModal";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSlider />
      <OrderNowBanner />
      <MenuSection />
      <PrimePerks />
      <FundraisingSection />
      <EmailSignup />
      <InstagramFeed />
      <Footer />
      <AnnouncementModal />
    </main>
  );
}
