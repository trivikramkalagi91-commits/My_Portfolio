import { AwardsVault } from "@/components/AwardsVault";
import { DispatchFooter } from "@/components/DispatchFooter";
import { EvidenceBoard } from "@/components/EvidenceBoard";
import { HeroCover } from "@/components/HeroCover";
import { Navbar } from "@/components/Navbar";
import { StoryTimeline } from "@/components/StoryTimeline";
import { SubjectCollage } from "@/components/SubjectCollage";
import { UpstreamReceipt } from "@/components/UpstreamReceipt";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#070606] text-[#f3ede2]">
      <Navbar />
      <HeroCover />
      <SubjectCollage />
      <EvidenceBoard />
      <AwardsVault />
      <UpstreamReceipt />
      <StoryTimeline />
      <DispatchFooter />
    </main>
  );
}
