import Navbar from "@/components/Navbar";
import NedenApifortFullSection from "@/components/neden-apifort-full-section";
import FooterSection from "@/components/footer-section";

export default function NedenApifortPage() {
  return (
    <main className="min-h-screen bg-[#040816]">
      <Navbar />
      <NedenApifortFullSection />
      <FooterSection />
    </main>
  );
}
