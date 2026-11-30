import { CurateWing } from "@/components/curate-wing";
import { Categories } from "@/components/sections/categories";
import { Developers } from "@/components/sections/developers";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Nav } from "@/components/sections/nav";
import { GoldenTicket } from "@/components/sections/ticket";
import { BookAndPatrons, VisitorInformation } from "@/components/sections/visit";
import { registry } from "@/lib/exhibits";

// A few from every category, so the strip shows the range.
const marquee = ["pull-chain", "take-a-number", "combination-lock", "vending-machine", "fortune-cookie", "rubber-stamp", "paper-plane", "launch-button", "filing-cabinet", "mail-slot", "gear-shift", "tape-measure", "admission-ticket", "price-tag"]
  .map((slug) => registry.find((m) => m.slug === slug)?.name)
  .filter((n): n is string => Boolean(n));

export default function Home() {
  return (
    <div id="top">
      <Nav />
      <main>
        <Hero />

        <div className="mq" aria-hidden="true">
          <div className="mq-in">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="mq-item">
                <span>{m}</span>
                <i />
              </span>
            ))}
          </div>
        </div>

        <Categories />

        <section className="wrap sec">
          <div className="room">
            <CurateWing />
          </div>
        </section>

        <Developers />
        <VisitorInformation />
        <BookAndPatrons />
        <GoldenTicket />
      </main>
      <Footer />
    </div>
  );
}
