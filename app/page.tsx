import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";
import { Button } from "@/components/ui/button";
import { StarsBackground } from "@/components/animate-ui/components/backgrounds/stars";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
      <div className="relative z-10 flex flex-col items-center gap-4 text-white">
        <SlidingNumber
          number={12345}
          className="text-6xl font-semibold tracking-normal sm:text-7xl"
        />

        <Button variant="outline">Button</Button>
      </div>
    </div>
  );
}
