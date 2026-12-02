import "../../../(main)/articles/chotyry-roky-v-mori-frehaty/frigates.css";
import type { Metadata } from "next";
import Link from "next/link";
import { AutoFrame } from "@/components/AutoFrame";
import { XPost } from "@/components/XPost";
import {
  requireVisibleArticle,
  formatDate,
  getAllArticles,
} from "@/lib/articles";

const metadata: Metadata = {
  title:
    "Steregushchiy, Gremyashchiy and Derzkiy. How Russia Has Spent a Quarter Century Building Failing Corvettes — PLITKA Analytics",
  description:
    "Project 20380, 20385 and 20386 corvettes: how Russia built its flagship near-sea warship series, why it splintered into three unfinished designs, and how Ukrainian drones burned Boikiy in Kronshtadt and sank Merkuriy in Benghazi in 2026.",
  openGraph: {
    images: ["/articles/korvety-20380/cover.jpg"],
  },
};

const SLUG = "corvettes-project-20380";

export async function generateMetadata(): Promise<Metadata> {
  requireVisibleArticle(SLUG, "en");
  return metadata;
}

export default function Page() {
  requireVisibleArticle(SLUG, "en");
  const related = getAllArticles("en")
    .filter((a) => a.slug !== SLUG)
    .slice(0, 3);

  return (
    <main data-screen-label="Story · Project 20380 Corvettes">
      {/* ============ ARTICLE HEAD ============ */}
      <div className="article-head">
        <span className="eyebrow article-head__eyebrow">Investigation</span>
        <h1>
          Steregushchiy, Gremyashchiy and Derzkiy. How Russia Has Spent a
          Quarter Century Building Failing Corvettes
        </h1>
        <p className="article-head__metaline">28 min read</p>
        <p className="article-head__dek">
          Why the class meant to launch the “revival” of Russian shipbuilding
          splintered into three unfinished designs — and is now being destroyed
          by Ukrainian drones
        </p>
      </div>

      {/* ============ LEDE ============ */}
      <div className="lede-block">
        <div className="lede-block__img">
          <img
            src="/articles/korvety-20380/cover.jpg"
            alt="Project 20380 corvette Merkuriy (pennant number 535) with its pyramidal Zaslon radar mast at sea"
          />
        </div>

        <p className="lede">
          The Great Russian Encyclopedia calls Project 20380 the first major
          naval shipbuilding programme after the collapse of the USSR — the one
          with which “the revival of domestic shipbuilding practically began.”
          Russia planned to mass-produce the design as the workhorse protecting
          its coastlines across all four fleets, combining anti-ship missiles, a
          surface-to-air missile system and anti-submarine warfare weapons
          <a className="ref" href="#ref-1">
            [1]
          </a>
          <a className="ref" href="#ref-2">
            [2]
          </a>
          .
        </p>

        <p className="lede">
          In 2026, Ukraine struck two Russian corvettes of this class far from
          the front line. Both ships were knocked out in the very first attack.
        </p>

        <p>
          We set out to examine what this warship series actually is — and why
          these vessels catch fire so easily.
        </p>
      </div>

      {/* ============ INFOGRAPHIC ============ */}
      <div className="infographic-embed">
        <AutoFrame
          src="/embeds/korvety-20380-timeline-en.html?noscroll"
          title="Project 20380, 20385 and 20386 corvettes: from keel-laying to loss"
          fallbackHeight={1000}
        />
      </div>
      <div className="infographic-mobile-note">
        <p className="infographic-mobile-note__text">
          The interactive timeline works on desktop only — open this page on a
          computer or on a tablet in landscape.
        </p>
      </div>

      {/* ============ ARTICLE BODY ============ */}
      <div className="article-body">
        {/* ===================== § 01 ===================== */}
        <h2>
          <span className="h2-num">§ 01</span>“Korvet-1” and Other Serial
          Numbers
        </h2>

        <h3>Project 20380</h3>

        <p>
          Project 20380 was designed by the Saint Petersburg naval bureau Almaz
          under the codename “Korvet-1.” It was intended to replace Soviet
          Project 1124 (Grisha-class) small anti-submarine ships
          <a className="ref" href="#ref-3">
            [3]
          </a>
          , fighting surface vessels, submarines and aircraft in coastal waters
          while also patrolling maritime borders and escorting convoys — in
          short, serving as an all-round near-sea defender
          <a className="ref" href="#ref-1">
            [1]
          </a>
          .
        </p>

        <div className="ministats">
          <div className="ministats__c">
            <div className="ministats__v">
              104.5<small>m</small>
            </div>
            <div className="ministats__k">Length</div>
          </div>
          <div className="ministats__c">
            <div className="ministats__v">
              1,800<small>t</small>
            </div>
            <div className="ministats__k">Std. displacement</div>
          </div>
          <div className="ministats__c">
            <div className="ministats__v">
              27<small>kt</small>
            </div>
            <div className="ministats__k">Top speed</div>
          </div>
          <div className="ministats__c">
            <div className="ministats__v">
              4,000<small>nm</small>
            </div>
            <div className="ministats__k">Range at 14 kt</div>
          </div>
          <div className="ministats__c">
            <div className="ministats__v">
              15<small>days</small>
            </div>
            <div className="ministats__k">Endurance</div>
          </div>
          <div className="ministats__c">
            <div className="ministats__v">
              100<small>crew</small>
            </div>
            <div className="ministats__k">Complement</div>
          </div>
        </div>
        <p className="aside-note">
          Claimed specifications of Project 20380 per the Great Russian
          Encyclopedia
          <a className="ref" href="#ref-1">
            [1]
          </a>
          . Other reference works list full-load displacement at 2,200–2,250
          tonnes and maximum draught including the bow sonar bulb at 7.95 metres
          <a className="ref" href="#ref-2">
            [2]
          </a>
          <a className="ref" href="#ref-4">
            [4]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/steregushchiy-2009-commons.webp"
            alt="Lead Project 20380 corvette Steregushchiy (pennant 530) moored in 2009: 100 mm bow gun, Kortik-M CIWS, forward radar mast with dome and separate aft mast"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Lead corvette Steregushchiy in 2009 in her early two-mast
            configuration.
          </figcaption>
        </figure>

        <p>
          Unlike several Western corvettes, such as Germanyʼs K130 class,
          Project 20380 was designed with a strong emphasis on submarine
          hunting. It carries three sonar suites, including a towed array
          <a className="ref" href="#ref-4">
            [4]
          </a>
          . Those sensors are paired with compact Paket-NK torpedoes — which
          double as anti-torpedo interceptors — and a Ka-27PL anti-submarine
          helicopter housed in an aft hangar, a first for Russian warships of
          this size
          <a className="ref" href="#ref-1">
            [1]
          </a>
          <a className="ref" href="#ref-5">
            [5]
          </a>
          .
        </p>

        <p>
          Anti-surface firepower on the baseline Project 20380 was limited to
          two quadruple launchers for Kh-35U Uran anti-ship missiles
          <a className="ref" href="#ref-1">
            [1]
          </a>
          . The original design had no vertical launch cells for Kalibr
          land-attack cruise missiles
          <a className="ref" href="#ref-6">
            [6]
          </a>
          <a className="ref" href="#ref-4">
            [4]
          </a>
          .
        </p>

        <p>
          The lead ship, Steregushchiy, received only the older Kortik-M
          gun-and-missile close-in air-defence system because the new Redut
          surface-to-air missile complex was not yet ready. Subsequent ships in
          the class received a 12-cell vertical launcher for Redut
          <a className="ref" href="#ref-1">
            [1]
          </a>
          <a className="ref" href="#ref-4">
            [4]
          </a>
          .
        </p>

        <p>
          Propulsion consists of four Kolomna diesel engines driving shafts
          through gearboxes made by Saint Petersburgʼs Zvezda plant
          <a className="ref" href="#ref-2">
            [2]
          </a>
          <a className="ref" href="#ref-7">
            [7]
          </a>
          . Designers deliberately avoided gas turbines — then produced
          exclusively by the Ukrainian plant Zorya-Mashproekt in Mykolaiv — in
          favour of domestic diesels. That choice shielded Project 20380 from
          the post-2014 propulsion crisis that stalled other Russian warship
          classes
          <a className="ref" href="#ref-4">
            [4]
          </a>
          .
        </p>

        <p>
          The steel hull was paired with a multilayer fibreglass and
          carbon-fibre superstructure fabricated by the Sredne-Nevsky Shipyard
          <a className="ref" href="#ref-8">
            [8]
          </a>
          <a className="ref" href="#ref-9">
            [9]
          </a>
          . The composite structure was meant to save weight and cut radar
          cross-section. State news agency TASS described the material as a
          slow-burning, radar-absorbing fibreglass — an “innovative” solution
          for the Russian Navy
          <a className="ref" href="#ref-10">
            [10]
          </a>
          .
        </p>

        <p>
          Lead ship Steregushchiy took more than six years to build and was
          commissioned on 28 February 2008
          <a className="ref" href="#ref-1">
            [1]
          </a>
          . Between 2011 and 2014, Severnaya Verf delivered three more corvettes
          to the Baltic Fleet: Soobrazitelny, Boikiy and Stoykiy
          <a className="ref" href="#ref-3">
            [3]
          </a>
          .
        </p>

        <p>
          A second production line opened in Russiaʼs Far East at the Amur
          Shipyard in Komsomolsk-on-Amur. Its first corvette, Sovershennyy, was
          laid down in June 2006 but did not join the Pacific Fleet until eleven
          years later, in July 2017
          <a className="ref" href="#ref-1">
            [1]
          </a>
          . The yardʼs press service admitted it was the enterpriseʼs first
          surface warship in sixty years, making teething troubles unavoidable
          <a className="ref" href="#ref-11">
            [11]
          </a>
          .
        </p>

        <p>
          The first six ships of the class (four built in Saint Petersburg and
          the first two on the Amur) carried separate rotating radars: the
          Furke-2 search radar, the Monument-A targeting radar and the Puma
          fire-control radar
          <a className="ref" href="#ref-4">
            [4]
          </a>
          <a className="ref" href="#ref-12">
            [12]
          </a>
          . Starting with Retivyy (later renamed Merkuriy) at Severnaya Verf and
          Aldar Tsydenzhapov on the Amur, builders switched to the Zaslon
          multifunction radar suite with fixed flat-panel arrays integrated into
          a single pyramidal mast — effectively launching a modernised Project
          20380 sub-series
          <a className="ref" href="#ref-1">
            [1]
          </a>
          <a className="ref" href="#ref-13">
            [13]
          </a>
          .
        </p>

        <figure className="fig fig--bleed">
          <img
            src="/articles/korvety-20380/20380-kreslennia-bort.webp"
            alt="Side profile drawing of a Project 20380 corvette with scale bar showing bow gun, superstructure mast, hangar and aft flight deck"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Profile drawing of the corvette Steregushchiy.
          </figcaption>
        </figure>

        <h3>Project 20385</h3>

        <p>
          The Russian Navyʼs rush to fit Kalibr cruise missiles onto every class
          of warship spread rapidly. In 2011 Russia unveiled Project 20385,
          meant to turn the coastal corvette into a cruise-missile carrier. Two
          metres longer than 20380 (106.3 metres), it replaced the Uran
          launchers with an eight-cell UKSK 3S14 vertical launch system capable
          of firing Kalibr, Oniks or prospective Tsirkon missiles
          <a className="ref" href="#ref-1">
            [1]
          </a>
          <a className="ref" href="#ref-14">
            [14]
          </a>
          .
        </p>

        <p>
          The Redut air-defence launcher was moved aft and expanded from 12 to
          16 cells
          <a className="ref" href="#ref-14">
            [14]
          </a>
          . The integrated tower mast housing Zaslon was originally designed
          specifically for Project 20385, eliminating the separate aft mast
          above the helicopter hangar
          <a className="ref" href="#ref-12">
            [12]
          </a>
          <a className="ref" href="#ref-15">
            [15]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/20385-shchogla-zaslon-render.webp"
            alt="Design render of the Project 20385 integrated tower mast with flat Zaslon radar arrays on its facets"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Design render of the Zaslon integrated tower mast for Project 20385.
          </figcaption>
        </figure>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/gremyashchiy-brunei-2025.webp"
            alt="Lead Project 20385 corvette Gremyashchiy moored in Brunei in December 2025: 100 mm A-190 bow gun, bridge and pyramidal tower mast with flat radar panels"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Lead Project 20385 corvette Gremyashchiy in Brunei, December 2025:
            the pyramidal Zaslon mast and A-190 bow gun.
          </figcaption>
        </figure>

        <p>
          Severnaya Verf received the contract for the first two Project 20385
          corvettes for the Pacific Fleet back on 27 March 2006. Under a 2011
          addendum, the shipyard was supposed to build eight more by 2020
          <a className="ref" href="#ref-16">
            [16]
          </a>
          .
        </p>

        <p>
          The design leaned heavily on Western components. Main propulsion
          relied on German MTU diesels paired with Renk gearboxes; European
          suppliers also provided controllable-pitch propellers and active fin
          stabilisers
          <a className="ref" href="#ref-14">
            [14]
          </a>
          .
        </p>

        <p>
          After Russiaʼs occupation of Crimea and the 2014 Western sanctions,
          German suppliers pulled out. The propellers, shaft lines and
          stabilisers for the lead ship, Gremyashchiy, had already been
          delivered — the MTU engines had not
          <a className="ref" href="#ref-14">
            [14]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/gremyashchiy-uksk-brunei-2025.webp"
            alt="Raised deck module with eight rectangular hatches in two rows of four aboard corvette Gremyashchiy moored in Brunei"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Eight-cell vertical launch system — likely the UKSK 3S14 for Kalibr
            missiles — aboard Gremyashchiy in Brunei, December 2025.
          </figcaption>
        </figure>

        <p>
          In January 2015, the Russian Defence Ministry announced that instead
          of further Project 20385 ships, Severnaya Verf would lay down two more
          vessels of the older Project 20380 — Retivyy (the future Merkuriy) and
          Strogiy
          <a className="ref" href="#ref-17">
            [17]
          </a>
          <a className="ref" href="#ref-13">
            [13]
          </a>
          . By May that year, the yardʼs marketing director, Leonid Kuzmin,
          conceded that the two Project 20385 vessels already under construction
          would likely remain the only ships of their class
          <a className="ref" href="#ref-18">
            [18]
          </a>
          .
        </p>

        <p>
          Replacing the German diesels fell to the Kolomna plant. Its chief
          designer, Valery Ryzhov, admitted in June 2015 that Russia had never
          before manufactured diesel engines rated at 7,500 kW
          <a className="ref" href="#ref-18">
            [18]
          </a>
          . Even so, the plant pressed ahead, and by May 2016 two Russian
          1DDA-12000 propulsion units were installed aboard Gremyashchiy
          <a className="ref" href="#ref-19">
            [19]
          </a>
          .
        </p>

        <p>
          Russian naval specialists describe that substitution as a forced
          compromise. Engine beds had to be cut away and re-machined for the
          Kolomna units, reversing clutches on the gearboxes had to be disabled
          because the German controllable-pitch propellers were already fitted,
          and top speed dropped by roughly 2.6 knots compared with the 27.6
          knots projected with MTU engines.
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/20385-mashynne-viddilennia-3d.webp"
            alt="3D CAD model of the Project 20385 engine room showing diesel units, reduction gearboxes and shaft lines"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            3D model of the Project 20385 engine room in the Tribon CAD system.
          </figcaption>
        </figure>

        <p>
          Laid down in February 2012, Gremyashchiy did not enter Pacific Fleet
          service until 29 December 2020
          <a className="ref" href="#ref-1">
            [1]
          </a>
          . The second Saint Petersburg ship, Provornyy, was laid down in July
          2013, only for a December 2021 pier fire to gut its entire
          superstructure
          <a className="ref" href="#ref-16">
            [16]
          </a>
          . After a replacement superstructure was fitted, the ship was
          re-launched in June 2024, and Navy Commander-in-Chief Alexander
          Moiseyev promised commissioning in 2026
          <a className="ref" href="#ref-20">
            [20]
          </a>
          . As of November 2026, Provornyy has still not joined the fleet.
        </p>

        <p>
          In December 2020, Moscow tried to revive Project 20385 production in
          the Far East, signing a contract with the Amur Shipyard for two
          Project 20380 and four Project 20385 corvettes slated for Pacific
          Fleet delivery between 2024 and 2028
          <a className="ref" href="#ref-21">
            [21]
          </a>
          .
        </p>

        <p>
          By November 2026, the yard had delivered none of the six ships. The
          four Project 20385 vessels were laid down between 2021 and 2023, while
          on 23 October 2026 only the first ship of the contract — Project 20380
          Groznyy — was rolled out of the covered building hall. Pacific Fleet
          commander Viktor Liina promised to bring it into service “in the
          coming years”
          <a className="ref" href="#ref-22">
            [22]
          </a>
          .
        </p>

        <h3>Project 20386</h3>

        <p>
          Project 20386 was conceived as a next-generation corvette to replace
          both earlier classes. The Defence Ministry signed the design contract
          with Almaz on 17 April 2014
          <a className="ref" href="#ref-23">
            [23]
          </a>
          . According to Russian naval commentator Alexander Timokhin, the
          enthusiasm for modularity followed Navy Commander-in-Chief Viktor
          Chirkovʼs 2013 visit to the United States, where he was shown the US
          Navyʼs Littoral Combat Ships (LCS)
          <a className="ref" href="#ref-24">
            [24]
          </a>
          .
        </p>

        <p>
          The new warship grew to 109 metres in length and 3,400 tonnes
          displacement
          <a className="ref" href="#ref-1">
            [1]
          </a>
          . Instead of all-diesel propulsion, it adopted a combined plant of two
          M90FR gas turbines and two electric motors meant to deliver 30 knots
          and a 5,000-nautical-mile range
          <a className="ref" href="#ref-25">
            [25]
          </a>
          <a className="ref" href="#ref-26">
            [26]
          </a>
          . Its headline feature was a bay beneath the flight deck for swappable
          20- and 40-foot mission containers carrying anti-submarine, missile,
          mine-countermeasure, unmanned or even medical modules
          <a className="ref" href="#ref-1">
            [1]
          </a>
          <a className="ref" href="#ref-27">
            [27]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/model-20386-army-2016.webp"
            alt="Cutaway scale model of the stern of a Project 20386 corvette at the Army-2016 exhibition showing a Ka-27 helicopter on a below-deck hangar lift and yellow modular mission bay frames"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Design model of the Project 20386 stern at Army-2016: below-deck
            hangar lift and modular container bay.
          </figcaption>
        </figure>

        <p>
          Criticism inside Russia began while the prototype was still on the
          slipway. To free up the stern for containers, designers tucked the
          helicopter into an under-deck hangar served by an elevator, as on much
          larger vessels. In practice, the fleet was left with a stark
          trade-off: either a 40-foot mission container on the lift, or a
          helicopter.
        </p>

        <p>
          Propulsion proved equally flawed. Instead of quiet, low-speed electric
          propulsion motors, the ship received weak high-speed motors driving a
          noisy reduction gearbox. Their combined 4,400 horsepower was judged
          insufficient for hunting submarines with a towed sonar array, forcing
          the ship onto its gas turbines at a steep penalty in range
          <a className="ref" href="#ref-24">
            [24]
          </a>
          . Worse still, the M90FR turbines and 6RP gearboxes are built on the
          same production lines as machinery for Russiaʼs larger Project 22350
          frigates — meaning serial Project 20386 corvettes would cannibalise
          frigate capacity
          <a className="ref" href="#ref-24">
            [24]
          </a>
          .
        </p>

        <p>
          Meanwhile, the corvetteʼs price approached that of a frigate.
          Estimates by Izvestiya and the Jamestown Foundation put the lead
          Project 20386 at 29–30 billion roubles against roughly 18 billion for
          a baseline Project 20380
          <a className="ref" href="#ref-28">
            [28]
          </a>
          <a className="ref" href="#ref-29">
            [29]
          </a>
          , even though it carried far less strike firepower than Project 20385
          <a className="ref" href="#ref-24">
            [24]
          </a>
          . Naval commentator Maxim Klimov in Voyennoye Obozreniye called the
          design a “scam” whose requirements had been pushed through over the
          heads of Navy specialists
          <a className="ref" href="#ref-30">
            [30]
          </a>
          .
        </p>

        <p>
          In October 2016, Deputy Navy Commander-in-Chief Viktor Bursuk still
          spoke of building “more than a dozen” ships
          <a className="ref" href="#ref-31">
            [31]
          </a>
          . The lead vessel was laid down on 28 October 2016 as Derzkiy. By
          February 2019 the yard reported only 12% technical completion, and in
          April Defence Minister Sergei Shoigu announced the ship would be
          renamed Merkuriy after the famed 1829 brig
          <a className="ref" href="#ref-32">
            [32]
          </a>
          .
        </p>

        <p>
          On 23 April 2019, its hull blocks were joined in a ceremony attended
          by Vladimir Putin. In March 2021, the unfinished vessel was quietly
          put into the water in a “technical launch” simply to clear building
          hall space; by then it was already viewed as a stalled project
          <a className="ref" href="#ref-23">
            [23]
          </a>
          .
        </p>

        <p>
          In October 2021, the Navy stripped it of the Merkuriy name and
          reassigned the title to the Project 20380 corvette Retivyy fitting out
          nearby — the very ship that would sink in Benghazi five years later
          <a className="ref" href="#ref-1">
            [1]
          </a>
          . The unfinished 20386 reverted to Derzkiy.
        </p>

        <p>
          “There were certain financing issues with this ship. During
          construction the customer developed new ideas for how to use it. That
          is why these metamorphoses happen,” Alexei Rakhmanov, head of the
          United Shipbuilding Corporation (USC), told Kommersant in December
          2021
          <a className="ref" href="#ref-33">
            [33]
          </a>
          .
        </p>

        <p>
          On 31 May 2023, industry outlet MediaPaluba reported, citing RIA
          Novosti, that construction had been frozen and the design was being
          reworked
          <a className="ref" href="#ref-34">
            [34]
          </a>
          . On 7 July, TASS quoted a defence-industry source more bluntly: there
          would be no serial Project 20386 production, the programme was closed
          due to high cost and too many unproven solutions, and Derzkiy would be
          finished to a revised design
          <a className="ref" href="#ref-35">
            [35]
          </a>
          .
        </p>

        <p>
          No official update on completing Derzkiy has appeared since 2023.
          Maritime agency PortNews did not even list it among Severnaya Verfʼs
          active naval orders as of November 2026
          <a className="ref" href="#ref-36">
            [36]
          </a>
          . Russia has nothing to replace Projects 20380 and 20385 — and the
          unfinished hull remains stranded in Saint Petersburg without weapons
          or engines, slowly deteriorating.
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/derzkiy-20386-nedobudova.webp"
            alt="Unfinished Project 20386 hull moored alongside a Severnaya Verf quay: bare primer-red steel hull with no superstructure, weapons or masts next to a shipyard crane"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            The unfinished Derzkiy alongside Severnaya Verf: bare steel hull
            with no superstructure, weapons or masts.
          </figcaption>
        </figure>

        {/* ===================== § 02 ===================== */}
        <h2>
          <span className="h2-num">§ 02</span>Shipbuilding Failures
        </h2>

        <p>
          Project 20380 corvettes were meant to be self-reliant combatants able
          to defend themselves and their convoys against aircraft and missiles
          while absorbing battle damage. In practice, their primary air-defence
          system failed to work for years, and their “slow-burning” composite
          superstructure turned into the shipʼs greatest vulnerability.
        </p>

        <h3>Air defence</h3>

        <p>
          Development of a next-generation land- and sea-based air-defence
          family to succeed the S-300 began back in the 1990s. The naval
          variant, designated Redut, was meant to equip most new Russian surface
          combatants. As often happens with ambitious Russian defence
          programmes, the finished system slipped behind schedule. Unable to
          wait, the Navy fitted the lead Project 20380 ship, Steregushchiy, with
          the older Kortik-M close-in system.
        </p>

        <p>
          Subsequent ships did receive early Redut launchers, but every test
          firing in 2012 ended in failure
          <a className="ref" href="#ref-37">
            [37]
          </a>
          . In 2014, Soobrazitelny managed to down two anti-ship target
          missiles. Writing in Nezavisimoye Voyennoye Obozreniye, journalist
          Alexander Mozgovoy pointed out that both intercepts occurred at short
          ranges under 15 kilometres — hardly a success
          <a className="ref" href="#ref-38">
            [38]
          </a>
          .
        </p>

        <p>
          Even those short-range shots required the artillery fire-control radar
          Puma to assist the shipʼs Furke-2 search radar. Out at 40–50
          kilometres — where the 9M96 missiles were supposed to engage — Puma
          lacked the reach, while Furke, as Mozgovoy put it, “doesnʼt work
          properly,” struggling to feed target data. That raised the obvious
          question of whether Russiaʼs new frigates would also be accepted
          without functioning air defence
          <a className="ref" href="#ref-38">
            [38]
          </a>
          .
        </p>

        <p>
          Specialist accounts pinpointed the technical flaw: Furke can track
          targets, but cannot transmit mid-course radio-correction commands to
          missiles in flight. Routing guidance commands through the artillery
          Puma radar was a stopgap to produce at least a minimal test result —
          one that only exposed how unready the baseline system remained.
        </p>

        <p>
          Not until 15 July 2016 was the failure acknowledged officially.
          Lieutenant General Anatoly Gulyayev, head of the Russian Defence
          Ministryʼs Main Armaments Directorate, stated on Single Military
          Acceptance Day:
        </p>

        <div className="qtbox">
          <div className="qtbox__lang">Quote · translated from Russian</div>
          <p className="qtbox__quote">
            “To date, under the Poliment-Redut programme, no positive result has
            been achieved in firing the surface-to-air guided missiles developed
            by the Fakel enterprise for Project 20380 corvettes and Project
            22350 frigates.”
          </p>
          <div className="qtbox__cite">
            Anatoly Gulyayev, Head of the Main Armaments Directorate, Russian
            MoD · 15.07.2016
            <a className="ref" href="#ref-39">
              [39]
            </a>
          </div>
        </div>

        <p>
          The Defence Ministry suspended trials, in part because crews had
          “expended all target drones and missiles allocated for testing”
          <a className="ref" href="#ref-39">
            [39]
          </a>
          . By then, Soobrazitelny, Boikiy and Stoykiy had already been serving
          in the Baltic for years with effectively non-functional primary air
          defence
          <a className="ref" href="#ref-3">
            [3]
          </a>
          .
        </p>

        <p>
          In 2019, state broadcaster RT reported that the glitch linking radar
          and SAM had been resolved
          <a className="ref" href="#ref-37">
            [37]
          </a>{" "}
          — by replacing the radar.
        </p>

        <p>
          In December 2020, the lead Project 20385 corvette Gremyashchiy
          underwent final state trials in the Baltic. The Russian Defence
          Ministry announced that the ship had intercepted a simulated anti-ship
          missile using Redut missiles and gunfire
          <a className="ref" href="#ref-40">
            [40]
          </a>
          , with targeting now handled by the new Zaslon radar suite
          <a className="ref" href="#ref-41">
            [41]
          </a>
          .
        </p>

        <p>
          Independent analysts were unconvinced. Reviewing the MoDʼs own firing
          footage, commentators noted from the optical sight readout that the
          RM-15 target drone was flying at roughly 100 metres altitude, yet the
          9M96 missile only intercepted it 9 kilometres out. The radar should
          have detected the target at 44–48 kilometres — the edge of the{" "}
          <span
            className="term"
            data-def="The maximum distance at which a radar can detect a low-flying target before it disappears behind the Earthʼs curvature."
          >
            radar horizon
          </span>
          . Real anti-ship missiles skim far lower than 100 metres
          <a className="ref" href="#ref-41">
            [41]
          </a>
          .
        </p>

        <p>
          Even promotional figures for Zaslon contradict each other. A
          manufacturerʼs brochure circulated on specialist forums claimed
          detection of a high-altitude target with a 1-square-metre radar
          cross-section out to 75 kilometres, and low-flying targets at 0.9–0.95
          of the radar horizon
          <a className="ref" href="#ref-41">
            [41]
          </a>
          .
        </p>

        <p>
          State arms exporter Rosoboronexport, by contrast, promises 200
          kilometres in active mode and 300 in passive mode in its brochure for
          Project 20382 Tiger, the export variant of 20380. Tellingly, the
          paragraph describing Tigerʼs mission in that same brochure begins with
          the words “Karakurt ensures effective defence” — apparently
          copy-pasted from a booklet for the Karakurt small missile ship
          <a className="ref" href="#ref-42">
            [42]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/zaslon-stend-armiya-2021.webp"
            alt="Exhibition stand for the Zaslon multifunction radar complex at Army-2021 showing a scale tower mast with coloured flat antenna panels and ship models"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Zaslon developerʼs exhibition stand at the Army-2021 defence forum.
          </figcaption>
        </figure>

        <p>
          In the end, the Russian Navy accepted an entire series of corvettes
          lacking a proven primary radar — backed by a contractor that may never
          bring the system to full maturity over the shipsʼ service lives
          <a className="ref" href="#ref-24">
            [24]
          </a>
          . As of 2026, the combat readiness of the Project 20380/20385 radar
          and air-defence suite remains unconfirmed.
        </p>

        <h3>The “slow-burning” superstructure</h3>

        <p>
          The corvettesʼ superstructures are built from multilayer composite
          panels by the Sredne-Nevsky Shipyard. Although marketed as
          flame-retardant, on 17 December 2021 at 18:22 just such a
          superstructure caught fire aboard Provornyy at Severnaya Verfʼs
          fitting-out pier
          <a className="ref" href="#ref-9">
            [9]
          </a>
          <a className="ref" href="#ref-43">
            [43]
          </a>
          .
        </p>

        <p>
          It took 168 firefighters more than 15 hours to subdue the blaze,
          leaving three rescuers with burns. The corvetteʼs superstructure was
          destroyed by fire
          <a className="ref" href="#ref-44">
            [44]
          </a>
          <a className="ref" href="#ref-45">
            [45]
          </a>
          <a className="ref" href="#ref-46">
            [46]
          </a>
          .
        </p>

        <p>
          The shipyard maintained that fire insulation between the deck and
          superstructure saved the steel hull, and that no electronics had yet
          been installed inside. The burnt structure was stripped off and a new
          one ordered
          <a className="ref" href="#ref-47">
            [47]
          </a>
          , arriving in November 2022
          <a className="ref" href="#ref-14">
            [14]
          </a>
          . Russian commentators claimed as late as summer 2024 that even at its
          re-launch, plywood mock-ups stood in place of Zaslon radar panels on
          Provornyyʼs mast — a claim with no independent confirmation.
          Unofficial damage estimates reached 22 billion roubles, according to
          Defence Express
          <a className="ref" href="#ref-46">
            [46]
          </a>
          <a className="ref" href="#ref-48">
            [48]
          </a>
          .
        </p>

        <p>
          On operational corvettes, almost the entire electronics suite sits
          inside that composite superstructure. On early Project 20380 ships,
          the bridge and tower mast house the Furke-2 search radar, Monument-A
          targeting radar, navigation sets and the TK-25 electronic warfare
          suite
          <a className="ref" href="#ref-48">
            [48]
          </a>
          .
        </p>

        <p>
          On modernised ships, the Zaslon tower mast consolidates eight flat
          radar arrays and part of the electronic warfare fit into a single
          structure, replacing Furke-2, Monument-A and Puma all at once
          <a className="ref" href="#ref-12">
            [12]
          </a>
          .
        </p>

        <figure className="fig fig--bleed">
          <img
            src="/articles/korvety-20380/gromkiy-335-jmod-2021.webp"
            alt="Side view of corvette Gromkiy (pennant 335) at sea with a forward domed mast and a separate pointed mast above the aft superstructure"
            style={{ width: "100%", display: "block" }}
          />
          <img
            src="/articles/korvety-20380/aldar-tsydenzhapov-339-jmod-2021.webp"
            alt="Side view of corvette Aldar Tsydenzhapov (pennant 339) at sea with a single pyramidal Zaslon tower mast and no aft mast over the hangar"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Top: Gromkiy with two masts. Bottom: Aldar Tsydenzhapov with the
            Zaslon tower mast, October 2021.
          </figcaption>
        </figure>

        <p>
          On both early and modernised ships, the primary sensors and command
          post are concentrated in one composite block. In our assessment, that
          superstructure proved to be the classʼs fatal weak point. Boikiy was
          an early unit without Zaslon; in June 2026 Ukrainian drones hit it
          directly in the bridge and mast area
          <a className="ref" href="#ref-48">
            [48]
          </a>
          , and the superstructure burned to the deck.
        </p>

        <h3>The shipyards</h3>

        <p>
          Only two yards build the entire series: Severnaya Verf in Saint
          Petersburg and the Amur Shipyard in Komsomolsk-on-Amur. Both have
          missed deadlines for years, and the Saint Petersburg yard is buried
          under lawsuits from military and civilian customers alike.
        </p>

        <p>
          In October 2026, Russiaʼs Defence Ministry filed suit in the Moscow
          Arbitration Court seeking 957.2 million roubles in penalties from
          Severnaya Verf
          <a className="ref" href="#ref-36">
            [36]
          </a>
          <a className="ref" href="#ref-49">
            [49]
          </a>
          .
        </p>

        <p>
          Court filings do not specify which warship triggered the claim. Parent
          group USC declined to comment, while corporate registry SPARK lists
          the case as a dispute over breach of contractual obligations
          <a className="ref" href="#ref-49">
            [49]
          </a>
          .
        </p>

        <p>
          Earlier, courts had already awarded the ministry 2.5 billion roubles
          against Severnaya Verf for late delivery of the Project 22350 frigate
          Admiral Golovko
          <a className="ref" href="#ref-36">
            [36]
          </a>
          . Contracted for November 2015, the frigate was not accepted by the
          Navy until December 2023 — eight years late.
        </p>

        <p>
          Civilian clients are suing too. In April 2026, the Saint Petersburg
          Arbitration Court began hearing claims from fishing conglomerate
          Norebo totalling 24.2 billion roubles — more than the yardʼs entire
          2025 annual revenue, according to Pervyi Tekhnicheskiy
          <a className="ref" href="#ref-50">
            [50]
          </a>
          .
        </p>

        <p>
          Among Severnaya Verfʼs stalled naval builds, Project 20380 Strogiy has
          gone the longest without official news. Laid down on 20 February 2015
          alongside Retivyy (the future Merkuriy), it did not even receive its
          composite superstructure from Sredne-Nevsky until June 2020.
        </p>

        <p>
          In November 2026 — nearly twelve years after keel-laying — PortNews
          omitted Strogiy altogether from its list of Severnaya Verfʼs active
          naval orders, naming only the frigate Admiral Flota Gromov and the
          Project 20385 corvette Provornyy
          <a className="ref" href="#ref-36">
            [36]
          </a>
          .
        </p>

        <p>
          Rumours in Russian naval circles hold that Strogiy will never be
          completed, possibly following a fire near Severnaya Verf on 5 August
          2026. That day local outlet Peterburgskiy Dnevnik reported a blaze
          quickly extinguished near the yard
          <a className="ref" href="#ref-51">
            [51]
          </a>
          , while local broadcaster Piter.tv described 80 square metres of oil
          and paint containers burning, forcing the evacuation of 95 workers
          with no ship damage. There is no confirmation that the fire touched
          Strogiy, though it remains the only explanation offered for the total
          silence around the ship.
        </p>

        <p>
          On the Pacific side, the Amur Shipyard took between five and eleven
          years each to build its first four Project 20380 corvettes
          (Sovershennyy, Gromkiy, Aldar Tsydenzhapov and Rezkiy), handing over
          one ship every 18 to 36 months from 2017 to 2023.
        </p>

        <p>
          Under the December 2020 contract for six additional corvettes, the
          first — Groznyy — was due to enter service in 2024. Instead, it was
          rolled out of the shed only on 23 October 2026 and still faces transit
          to Vladivostok for fitting out and sea trials. Notably, at the rollout
          ceremony the ship bore pennant number 551 — a Baltic Fleet number, not
          a Pacific Fleet one
          <a className="ref" href="#ref-22">
            [22]
          </a>
          .
        </p>

        <p>
          The second Amur Project 20380, Bravyy, and all four Far Eastern
          Project 20385 corvettes (Buinyy, Razumnyy, Bystryy and the new
          Retivyy) remained on the slipways as of November 2026. Six years after
          signing the contract, the Pacific Fleet has not received a single
          vessel.
        </p>

        <p>
          While both shipyards bogged down in litigation and delays, the few
          corvettes that did make it into service found themselves operating far
          from home waters in roles they were never designed for.
        </p>

        {/* ===================== § 03 ===================== */}
        <h2>
          <span className="h2-num">§ 03</span>Service
        </h2>

        <p>
          On paper, Project 20380 corvettes were built to defend Russiaʼs near
          seas: coastlines, home bases and littoral approaches. In 2025–2026,
          however, the Baltic unitsʼ main job became escorting sanctioned
          shadow-fleet tankers and military transports through the Danish
          Straits, the English Channel and the Mediterranean.
        </p>

        <h3>Merkuriy: the homeless Black Sea corvette</h3>

        <p>
          Merkuriy was the first to end up far from home. Laid down in 2015 as
          Retivyy, it inherited the Merkuriy name from the failing Project 20386
          in October 2021 and was commissioned into the Black Sea Fleet on 13
          May 2023 — the fleetʼs 240th anniversary
          <a className="ref" href="#ref-13">
            [13]
          </a>
          . With Turkey keeping the Bosphorus closed to warships under the
          Montreux Convention, it never once saw Sevastopol or the Black Sea
          <a className="ref" href="#ref-52">
            [52]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/merkury-535-2022.webp"
            alt="Project 20380 corvette Merkuriy (pennant 535) with pyramidal Zaslon mast and dress ship flags on the Neva River in Saint Petersburg"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Corvette Merkuriy with its Zaslon tower mast in Saint Petersburg,
            July 2022.
          </figcaption>
        </figure>

        <p>
          In August 2023, the corvette sailed from the Baltic into the Atlantic
          and spent fifteen months operating in the Mediterranean out of Tartus,
          Syria
          <a className="ref" href="#ref-53">
            [53]
          </a>
          <a className="ref" href="#ref-52">
            [52]
          </a>
          . In November 2024 it called at Algeria and returned to the Baltic,
          escorting the tanker General Skobelev through the Great Belt. On 26
          November off Bornholm, Merkuriy fired signal flares toward a German
          Navy Sea Lynx helicopter from frigate F223, forcing the pilot to break
          off
          <a className="ref" href="#ref-54">
            [54]
          </a>
          .
        </p>

        <p>
          In May 2025, Merkuriy was unexpectedly transferred north: social media
          photographs showed the corvette in Severomorsk with a floating crane
          positioned over its vertical launch cells
          <a className="ref" href="#ref-55">
            [55]
          </a>
          . The following year it returned to the Mediterranean — for the last
          time.
        </p>

        <h3>Boikiy: spoofed signals and a missing anchor</h3>

        <p>
          Boikiy took up shadow-fleet escort duty in June 2025, shepherding the
          UK-sanctioned tanker Selva (also known as Naxos) and the UK- and
          EU-sanctioned Sierra (formerly Suvorovskiy Prospekt) through the
          English Channel.
        </p>

        <p>
          During these escorts, the corvette masked its identity. According to
          The Insider, Boikiy broadcast a generic MMSI identifier over the
          Automatic Identification System (AIS). As a result, maritime trackers
          displayed it as navigation buoys jumping instantaneously from the
          Chinese coast or the Persian Gulf straight to the entrance of the
          English Channel
          <a className="ref" href="#ref-56">
            [56]
          </a>
          .
        </p>

        <p>
          The Royal Navy shadowed it through the Channel regardless: destroyer
          HMS Duncan picked up the corvette off Ushant on 20 June, handing over
          to offshore patrol vessel HMS Mersey off the Isle of Wight the next
          day. A Royal Navy press release drily noted that Boikiy was returning
          from the Gulf of Guinea and had lost one of its anchors since its
          previous encounter with British ships a month earlier
          <a className="ref" href="#ref-57">
            [57]
          </a>
          .
        </p>

        <p>
          By July 2025, Boikiy was back in the Great Belt and English Channel,
          escorting the tanker General Skobelev and Oboronlogistika freighter
          Sparta as they evacuated military hardware from Tartus
          <a className="ref" href="#ref-56">
            [56]
          </a>
          . In September it re-entered the Mediterranean alongside the transport
          Sparta IV.
        </p>

        <p>
          Boikiy did not return to Baltiysk until January 2026 alongside General
          Skobelev, shadowed through the Channel once more by HMS Mersey, HMS
          Severn and a Wildcat helicopter
          <a className="ref" href="#ref-58">
            [58]
          </a>
          . Russiaʼs Baltic Fleet claimed the ship had logged more than 43,000
          nautical miles over its nine-month deployment, calling in Guinea,
          Algeria and Egypt
          <a className="ref" href="#ref-59">
            [59]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/boikiy-hms-mersey-severn-2026.webp"
            alt="Royal Navy patrol ships HMS Mersey and HMS Severn steaming through heavy chop in the English Channel, with Russian corvette Boikiy visible on the horizon to the left"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            Royal Navy patrol vessels HMS Mersey and HMS Severn shadowing
            corvette Boikiy in the English Channel, January 2026.
          </figcaption>
        </figure>

        <p>
          As early as summer 2025, Naval News warned that relentless long-range
          escort missions would accelerate wear and tear on Russiaʼs small
          corvette fleet and force the ships into queues at overstretched repair
          yards
          <a className="ref" href="#ref-60">
            [60]
          </a>
          . For Boikiy, that queue led straight into a Kronshtadt dry dock in
          February 2026. It would be its final mooring.
        </p>

        <h3>Soobrazitelny: flares at a helicopter and a medal</h3>

        <p>
          With Boikiy laid up in dry dock, pennant 531 Soobrazitelny took over
          as the primary Baltic and Channel escort. In March 2026, HMS Mersey —
          under Lieutenant Commander Dan Wardell — shadowed Soobrazitelny and
          the sanctioned tanker Anatoly Kolodkin westward for 48 hours until the
          tanker headed out into the Atlantic and the corvette turned back
          <a className="ref" href="#ref-61">
            [61]
          </a>
          .
        </p>

        <figure className="fig">
          <img
            src="/articles/korvety-20380/soobrazitelny-hms-mersey-2026.webp"
            alt="Royal Navy patrol ship HMS Mersey (pennant P283) in the foreground with Russian corvette Soobrazitelny astern in the English Channel"
            style={{ width: "100%", display: "block" }}
          />
          <figcaption>
            HMS Mersey shadowing corvette Soobrazitelny in the English Channel,
            March 2026.
          </figcaption>
        </figure>

        <p>
          Over the summer and autumn of 2026, the corvette triggered three
          confrontations off Denmark and Germany. On 25 June, 30 kilometres
          southeast of Bornholm, Soobrazitelny — sailing with AIS turned off —
          closed to roughly 200 metres of the Danish unmanned surface vessel
          Stormborn X-Wave 01 during radar trials in a low-coverage coastal zone
          <a className="ref" href="#ref-62">
            [62]
          </a>
          <a className="ref" href="#ref-63">
            [63]
          </a>
          .
        </p>

        <p>
          The corvette launched a quadcopter that buzzed the drone boat at close
          range. “It was a wild experience. Suddenly it just appeared right next
          to us — the Russians steered straight at us,” drone operator Simon
          Hvid told Danish broadcaster TV2
          <a className="ref" href="#ref-62">
            [62]
          </a>
          .
        </p>

        <p>
          Five days later, on 30 June, Greenpeace activists from Germany,
          Denmark, Sweden and Ukraine were photographing the sanctioned tanker
          Kira K out of Primorsk inside Germanyʼs exclusive economic zone.
          According to Greenpeace Nordic investigations lead Maik Marahrens,
          Soobrazitelny closed from the east at high speed and hailed them over
          radio: “Here speaks Russian warship 531, stay away from the Kira K!”
          <a className="ref" href="#ref-64">
            [64]
          </a>
          . Greenpeace noted that between March and June 2026, 42 of 136
          shadow-fleet tankers altered course past Germanyʼs Rügen island, with
          31 entering Germanyʼs 12-mile territorial waters
          <a className="ref" href="#ref-64">
            [64]
          </a>
          .
        </p>

        <p>
          On 14 September 2026, in international waters off Gedser, Denmark, a
          Royal Danish Air Force Fennec helicopter was carrying out routine
          photographic monitoring of the corvette. Soobrazitelny fired two red
          signal flares toward the aircraft, echoing Merkuriyʼs 2024 encounter
          with the German Sea Lynx. Danish Defence reported that one flare
          passed close to the helicopter; neither aircraft nor crew was harmed
          <a className="ref" href="#ref-65">
            [65]
          </a>
          <a className="ref" href="#ref-66">
            [66]
          </a>
          <a className="ref" href="#ref-67">
            [67]
          </a>
          .
        </p>

        <p>
          Copenhagen summoned the Russian ambassador, and Danish Prime Minister
          Mette Frederiksen called the crewʼs actions “reckless”
          <a className="ref" href="#ref-65">
            [65]
          </a>
          . Russiaʼs Defence Ministry countered that the helicopter had ignored
          radio hails, and Defence Minister Andrei Belousov decorated
          Soobrazitelnyʼs captain with the Medal for Combat Merit for “skilful
          and decisive actions in preventing a provocation”
          <a className="ref" href="#ref-65">
            [65]
          </a>
          <a className="ref" href="#ref-66">
            [66]
          </a>
          .
        </p>

        <h3>Stoykiy: around Africa and deck machine guns against drones</h3>

        <p>
          The third Baltic corvette, pennant 545 Stoykiy, illustrated the other
          side of Russiaʼs surface-ship shortage. In late November 2025 it
          transited the English Channel and sailed all the way around Africa. In
          January 2026 it joined the Will for Peace 2026 exercises off South
          Africa alongside China and Iran, called in the Seychelles in February,
          and moored at Iranʼs Bandar Abbas on 18 February
          <a className="ref" href="#ref-68">
            [68]
          </a>
          .
        </p>

        <p>
          Chinese ships never showed up for the joint drills with Iran, so
          Stoykiy spent a single night in port and ran a brief exercise without
          even launching its helicopter
          <a className="ref" href="#ref-68">
            [68]
          </a>
          <a className="ref" href="#ref-69">
            [69]
          </a>
          . According to The Maritime Executive, most of the Iranian vessels
          that sailed alongside it were sunk days later, by which time the
          Russian corvette was already hurrying up the Red Sea toward Tartus. By
          late March 2026, Stoykiy was the sole warship flying the Russian naval
          ensign anywhere in the Mediterranean
          <a className="ref" href="#ref-68">
            [68]
          </a>
          .
        </p>

        <p>
          Back in the Baltic, the ship received a wartime retrofit: photographs
          surfaced in July 2026 showing extra 12.7 mm Kord and 7.62 mm PKM
          machine guns mounted on Stoykiyʼs decks for defence against uncrewed
          surface vessels
          <a className="ref" href="#ref-70">
            [70]
          </a>
          . In early November, Stoykiy escorted two successive military-cargo
          convoys out of Baltiysk through the Danish Straits: first the
          freighters ANASTASIIA and ASCALON with tanker Yelnya, and days later
          LADY D, LADY R and MAIA-1
          <a className="ref" href="#ref-71">
            [71]
          </a>
          .
        </p>

        <p>
          Neither extra machine guns on deck nor operating thousands of
          kilometres from the Black Sea spared the class from Ukrainian strikes.
        </p>

        {/* ===================== § 04 ===================== */}
        <h2>
          <span className="h2-num">§ 04 · Destruction</span>How Boikiy and
          Merkuriy Burned
        </h2>

        <h3>Boikiy</h3>

        <p>
          After its nine-month deployment, Boikiy entered scheduled refit in
          February 2026 inside the Veleshchinsky dry dock at the Kronshtadt
          Marine Plant on Kotlin Island — roughly 20 kilometres west of Saint
          Petersburg and about 900 kilometres from Ukraineʼs border.
        </p>

        <p>
          At 06:35 on 3 June 2026 — the opening morning of the Saint Petersburg
          International Economic Forum — long-range drones from the 1st Separate
          Centre of Ukraineʼs Unmanned Systems Forces struck the ship
          <a className="ref" href="#ref-72">
            [72]
          </a>
          <a className="ref" href="#ref-73">
            [73]
          </a>
          .
        </p>

        <p>
          Published footage recorded at least two impacts amidships, in the
          bridge and tower-mast area
          <a className="ref" href="#ref-73">
            [73]
          </a>
          <a className="ref" href="#ref-48">
            [48]
          </a>
          . Russian Telegram channel Dosye Shpiona posted video of the dry-dock
          fire in which an off-camera voice says, “Hit in the dock, port side,
          the mast is blown off,” while the channel reported one fatality
          <a className="ref" href="#ref-74">
            [74]
          </a>
          .
        </p>

        <p>
          Ironically, the worst damage came not from the warheads themselves but
          from the fire that raced through the composite superstructure. Dousing
          the ship from multiple hydrants finished off the electronics and
          accelerated corrosion of the overheated steelwork
          <a className="ref" href="#ref-48">
            [48]
          </a>
          .
        </p>

        <XPost
          id="2064754954573881531"
          user="MT_Anderson"
          caption="Satellite imagery of the Kronshtadt dry dock after the 3 June 2026 strike: Boikiyʼs superstructure and mast are destroyed, with burn-through and hull warping aft. The analyst assesses the ship as likely beyond repair."
          fallback="Post by OSINT analyst MT Anderson dated 10 June 2026 with satellite imagery of corvette Boikiy in Kronshtadt dry dock showing a gutted superstructure, collapsed mast and aft structural deformation."
        />

        <p>
          On 10 June, OSINT analyst MT Anderson published high-resolution
          satellite imagery showing a completely gutted superstructure, the mast
          collapsed inward, burn marks extending aft to the helicopter deck, and
          buckled steel plating around the exhaust outlets. The ship is likely
          beyond economic repair
          <a className="ref" href="#ref-75">
            [75]
          </a>
          .
        </p>

        <h3>Merkuriy</h3>

        <p>
          In autumn 2026, after completing maintenance in Severodvinsk, Merkuriy
          sailed out of the Kola Bay and relieved Stoykiy off the Skagerrak to
          escort the first convoy group of transports ANASTASIIA and ASCALON.
        </p>

        <p>
          According to our own AIS analysis, cargo vessels ANASTASIIA and
          ASCALON departed Baltiysk in late October, last transmitted near
          Gibraltar on the evening of 13 November, and then sailed dark toward
          eastern Libya
          <a className="ref" href="#ref-76">
            [76]
          </a>
          <a className="ref" href="#ref-77">
            [77]
          </a>
          . In the port of Benghazi — controlled by Khalifa Haftarʼs eastern
          administration — Merkuriy lay moored alongside the northern mole for
          several days
          <a className="ref" href="#ref-78">
            [78]
          </a>
          .
        </p>

        <p>
          During the night of 22 November 2026, Ukrainian uncrewed surface
          vessels delivered a fatal blow. The next day, Ukrainian President
          Volodymyr Zelensky confirmed a joint operation by Ukraineʼs Security
          Service (SBU) and Defence Forces: seven Ukrainian naval drones sank
          Merkuriy, destroyed its embarked Ka-27 helicopter and damaged the
          Russian weapons freighter MV ANGARA
          <a className="ref" href="#ref-79">
            [79]
          </a>
          .
        </p>

        <p>
          An SBU statement specified that the drone boats were transported into
          the theatre and launched from a “mother ship” roughly 2,400 kilometres
          from the front line
          <a className="ref" href="#ref-80">
            [80]
          </a>
          . Video footage showed a massive blast triggering uncontrolled missile
          launches from the shipʼs 12 vertical cells
          <a className="ref" href="#ref-76">
            [76]
          </a>
          . Hours later, Vantor satellite imagery showed the corvette capsized
          on its side and submerged alongside the pier.
        </p>

        <XPost
          id="2124565206143803752"
          user="byjepstein"
          caption="Before-and-after Vantor satellite imagery of Benghazi port on 22 November 2026: most of corvette Merkuriy has capsized and sunk, with debris and smoke visible along the pier."
          fallback="Post by journalist Jake Epstein dated 22 November 2026 sharing Vantor satellite imagery of Benghazi harbour before and after the attack on corvette Merkuriy."
        />

        <p>
          Russiaʼs Defence Ministry offered no comment, while Kremlin spokesman
          Dmitry Peskov referred questions to the military
          <a className="ref" href="#ref-80">
            [80]
          </a>
          . An unofficial reconstruction circulating on Russian Telegram
          channels described an attack by up to six naval drones at 03:10 UTC,
          two hits amidships and aft, abandonment of the ship at 04:40 and six
          wounded with no dead. Crew casualty claims remain independently
          unverified.
        </p>

        <p>
          Eastern Libyaʼs government condemned the attack as a “serious breach
          of national sovereignty” and announced a joint investigation with
          Russia, claiming the warship had entered Benghazi solely to refuel on
          its way home
          <a className="ref" href="#ref-80">
            [80]
          </a>
          . For the Russian Navy, it meant the loss of one of the newest
          corvettes in the series — a vessel built over eight years for a
          theatre it never once reached.
        </p>

        {/* ===================== EPILOGUE ===================== */}
        <hr className="section-break" />

        <p>
          A quarter century after Steregushchiyʼs keel was laid, the Russian
          Navy has received just ten corvettes. Eight more have been sitting at
          two shipyards for years, and not one of the six ships contracted with
          the Amur Shipyard in 2020 has entered service. Derzkiy, intended to
          replace both earlier classes, remains a bare incomplete hull — and the
          modernised Project 20386 series was cancelled before it ever began.
        </p>

        <p>
          Even the ships that reached the fleet did not turn out as designed.
          Their air-defence complex and radars still raise fundamental doubts
          over combat readiness, while every primary antenna and the command
          post sit packed inside a single composite superstructure that proved
          critically vulnerable.
        </p>

        <p>
          The series was troubled from the start, and now Ukrainian drones are
          finding and picking off the ships that do exist. Each loss will take
          Russia years to replace. Project 20380 corvettes are dying just as
          ingloriously as they served.
        </p>

        {/* ===================== SOURCES ===================== */}
        <section className="refs" id="sec-refs">
          <h3>Sources</h3>
          <ol>
            <li id="ref-1">
              Great Russian Encyclopedia — “Korvet proekta 20380 i ego
              modifikatsii” [Project 20380 corvette and its variants]. Claimed
              specifications.{" "}
              <a href="https://bigenc.ru/c/korvet-proekta-20380-i-ego-modifikatsii-e738db">
                bigenc.ru
              </a>
            </li>
            <li id="ref-2">
              TASS — “Guardians of the seas: Ten years of Russiaʼs formidable
              multi-purpose corvettes”, 27.02.2018. Claimed specifications.{" "}
              <a href="https://tass.com/defense/991785">tass.com</a>
            </li>
            <li id="ref-3">
              U.S. Naval Institute, Proceedings — “Russiaʼs Steregushchiy-Class
              Frigates”, January 2023.{" "}
              <a href="https://www.usni.org/magazines/proceedings/2023/january/russias-steregushchiy-class-frigates">
                usni.org
              </a>
            </li>
            <li id="ref-4">
              Militarnyi — “Urazhenyi korvet ‘Boikyi’: osoblyvosti rosiiskykh
              dovhobudiv proiektu 20380” [Struck corvette Boikiy: features of
              Russiaʼs long-running Project 20380 builds], 04.06.2026.{" "}
              <a href="https://militarnyi.com/uk/blogs/urazhenyj-korvet-bojkyj-osoblyvosti-rosijskyh-dovgobudiv-proyektu-20380/">
                militarnyi.com
              </a>
            </li>
            <li id="ref-5">
              Army Recognition — “Live Paket-NK Torpedo Launched from Russian
              Navy Corvette Boiky During ASW Exercise”, 08.07.2015. Claimed
              data.{" "}
              <a href="https://armyrecognition.com/archives/archives-naval-defense/naval-defense-2015/live-paket-nk-torpedo-launched-from-russian-navy-corvette-boiky-during-asw-exercise">
                armyrecognition.com
              </a>
            </li>
            <li id="ref-6">
              Navy Lookout — “No safe harbour: Ukrainian drones strike Russian
              warship in the Baltic for the first time”, 05.06.2026.{" "}
              <a href="https://www.navylookout.com/no-safe-harbour-ukrainian-drones-strike-russian-warship-in-the-baltic-for-the-first-time/">
                navylookout.com
              </a>
            </li>
            <li id="ref-7">
              PortNews — “Zvezda firm manufactures a reverse gear unit for the
              Boikiy patrol ship”, 25.03.2010. Citing Zvezda press release.{" "}
              <a href="https://en.portnews.ru/news/121469">en.portnews.ru</a>
            </li>
            <li id="ref-8">
              Naval News — “Russiaʼs 8th Steregushchiy-class Corvette Taking
              Shape”, 12.05.2020.{" "}
              <a href="https://www.navalnews.com/naval-news/2020/05/russias-8th-steregushchiy-class-corvette-taking-shape/">
                navalnews.com
              </a>
            </li>
            <li id="ref-9">
              Delovoy Peterburg — “Korvet ‘Provornyy’ perestroyat posle pozhara
              na Severnoy verfi” [Corvette Provornyy to be rebuilt after
              Severnaya Verf fire], 20.12.2021.{" "}
              <a href="https://www.dp.ru/a/2021/12/20/Korvet_Provornij_dostro">
                dp.ru
              </a>
            </li>
            <li id="ref-10">
              TASS — “Russia to close its advanced stealth corvette project —
              source”, 07.07.2023. Claimed data.{" "}
              <a href="https://tass.com/defense/1643715">tass.com</a>
            </li>
            <li id="ref-11">
              Pervyi Tekhnicheskiy (www1.ru) — “Za 60 let ne sdali ni odnogo
              nadvodnogo boyevogo korablya: korvet ‘Sovershennyy’ otkryl schyot
              na Amurskom sudostroitelnom zavode v 2017 godu”, 20.07.2025,
              citing Amur Shipyard press service.{" "}
              <a href="https://www1.ru/articles/2025/07/20/za-60-let-ne-sdali-ni-odnogo-nadvodnogo-boevogo-korablia-korvet-soversennyi-otkryl-scet-na-amursko.html">
                www1.ru
              </a>
            </li>
            <li id="ref-12">
              Naval News, Tomasz Grotnik — “Russiaʼs Black Sea Fleet Gets New
              Corvette… Kind of”, 17.05.2023.{" "}
              <a href="https://www.navalnews.com/naval-news/2023/05/russias-black-sea-fleet-gets-new-corvette-kind-of/">
                navalnews.com
              </a>
            </li>
            <li id="ref-13">
              bmpd — “Korvet ‘Merkuriy’ vvedyon v stroy VMF Rossii” [Corvette
              Merkuriy commissioned into the Russian Navy], 14.05.2023.{" "}
              <a href="https://bmpd.livejournal.com/4698721.html">
                bmpd.livejournal.com
              </a>
            </li>
            <li id="ref-14">
              Naval News, Tomasz Grotnik — “Russia launches second
              Gremyashchy-class corvette”, 24.06.2024.{" "}
              <a href="https://www.navalnews.com/naval-news/2024/06/russia-launches-second-gremyashchy-class-corvette/">
                navalnews.com
              </a>
            </li>
            <li id="ref-15">
              Army Recognition — “Russian corvette Provorny previously damaged
              gets new stealth infrastructure”, 16.11.2022.{" "}
              <a href="https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2022/russian-corvette-provorny-previously-damaged-gets-new-stealth-infrastructure">
                armyrecognition.com
              </a>
            </li>
            <li id="ref-16">
              bmpd — “Spushchen na vodu korvet ‘Provornyy’ proekta 20385”
              [Project 20385 corvette Provornyy launched], 19.06.2024.{" "}
              <a href="https://bmpd.livejournal.com/4835395.html">
                bmpd.livejournal.com
              </a>
            </li>
            <li id="ref-17">
              Navy Recognition — “Russia To Lay Down Two New Project 20380
              Corvettes Instead of Improved Version Project 20385”, 30.01.2015,
              citing TASS.{" "}
              <a href="https://armyrecognition.com/archives/archives-naval-defense/naval-defense-2015/russia-to-lay-down-two-new-project-20380-corvettes-instead-of-improved-version-project-20385">
                armyrecognition.com
              </a>
            </li>
            <li id="ref-18">
              GlobalSecurity — “Project 20385 Gremyaschy class corvette —
              Program”. Compilation of Russian media reports.{" "}
              <a href="https://www.globalsecurity.org/military/world/russia/20385-program.htm">
                globalsecurity.org
              </a>
            </li>
            <li id="ref-19">
              Army Recognition — “First Project 20385 Corvette Gremyaschy has
              been fitted with Russian-made engines”, 25.05.2016, citing TASS.{" "}
              <a href="https://armyrecognition.com/archives/archives-naval-defense/naval-defense-2016/first-project-20385-corvette-gremyaschy-has-been-fitted-with-russian-made-engines">
                armyrecognition.com
              </a>
            </li>
            <li id="ref-20">
              PortNews — “Glavkom VMF: Korvet ‘Provornyy’ nachnyot sluzhbu v
              2026 godu” [Navy C-in-C: Corvette Provornyy to enter service in
              2026], 18.06.2024.{" "}
              <a href="https://portnews.ru/news/364346/">portnews.ru</a>
            </li>
            <li id="ref-21">
              bmpd — “Amurskiy sudostroitelnyy zavod poluchil kontrakt na shest
              korvetov proektov 20380 i 20385” [Amur Shipyard wins contract for
              six Project 20380 and 20385 corvettes], 16.12.2020.{" "}
              <a href="https://bmpd.livejournal.com/4211752.html">
                bmpd.livejournal.com
              </a>
            </li>
            <li id="ref-22">
              bmpd — “Korvet ‘Groznyy’ vyveden iz ellinga Amurskogo
              sudostroitelnogo zavoda” [Corvette Groznyy rolled out of Amur
              Shipyard building hall], 27.10.2026.{" "}
              <a href="https://bmpd.livejournal.com/5012527.html">
                bmpd.livejournal.com
              </a>
            </li>
            <li id="ref-23">
              bmpd — “Tekhnicheskiy spusk golovnogo korveta ‘Merkuriy’ proekta
              20386” [Technical launch of lead Project 20386 corvette Merkuriy],
              04.04.2021.{" "}
              <a href="https://bmpd.livejournal.com/4287083.html">
                bmpd.livejournal.com
              </a>
            </li>
            <li id="ref-24">
              Voyennoye Obozreniye, Alexander Timokhin — “Tekhnicheskiy spusk:
              ‘korvet’ proekta 20386 ubrali iz ellinga”, 07.04.2021. Authorʼs
              commentary.{" "}
              <a href="https://web.archive.org/web/2022/https://topwar.ru/181672-tehnicheskij-spusk-korvet-proekta-20386-ubrali-iz-jellinga-chtoby-ne-meshal.html">
                topwar.ru (archive)
              </a>
            </li>
            <li id="ref-25">
              Army Recognition — “Russian Navy Hopes to get Three Project 20386
              Corvette / LCS by 2025”, 27.11.2017. Claimed data.{" "}
              <a href="https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2017/russian-navy-hopes-to-get-three-project-20386-corvette-lcs-by-2025">
                armyrecognition.com
              </a>
            </li>
            <li id="ref-26">
              RBC — “‘Rostec’ razrabotal noveyshiye dvigateli dlya voyennykh
              fregatov” [Rostec develops new engines for naval frigates],
              23.06.2021.{" "}
              <a href="https://www.rbc.ru/rbcfreenews/60d2912f9a794709ef67047e">
                rbc.ru
              </a>
            </li>
            <li id="ref-27">
              Naval News — “Russian Navy to Begin Trials of Modular Systems for
              Surface Vessels”, 03.08.2020.{" "}
              <a href="https://www.navalnews.com/naval-news/2020/08/russian-navy-to-begin-trials-of-modular-systems-for-surface-vessels/">
                navalnews.com
              </a>
            </li>
            <li id="ref-28">
              Izvestiya, Ilya Kramnik — “Poblizhe k beregu: kak izmenitsya
              sostav VMF Rossii”, 12.09.2018.{" "}
              <a href="https://iz.ru/787950/ilia-kramnik/poblizhe-k-beregu-kak-izmenitsia-sostav-vmf-rossii">
                iz.ru
              </a>
            </li>
            <li id="ref-29">
              Jamestown Foundation, Eurasia Daily Monitor — “Russia Cancels
              Stealth Corvette Project After Prototype Launched”, 18.07.2023.{" "}
              <a href="https://jamestown.org/?p=96448">jamestown.org</a>
            </li>
            <li id="ref-30">
              Voyennoye Obozreniye, Maxim Klimov — “Proekt 20386: ‘veselo
              veselye — tyazhelo pokhmelye’”, 22.06.2021. Authorʼs commentary.{" "}
              <a href="https://web.archive.org/web/20260422141337/https://topwar.ru/184158-prozhekt-20386-veselo-vesele-tjazhelo-pohmele.html">
                topwar.ru (archive)
              </a>
            </li>
            <li id="ref-31">
              GlobalSecurity — “Derzkii Project 20386 Corvette — Program”.
              Statement by V. Bursuk dated 30.10.2016.{" "}
              <a href="https://www.globalsecurity.org/military/world/russia/20386-program.htm">
                globalsecurity.org
              </a>
            </li>
            <li id="ref-32">
              RBC — “Vmesto ‘Derzkogo’ flot popolnit nazvannyy v chest briga
              ‘Merkuriy’ korvet”, 09.04.2019, citing Russian MoD.{" "}
              <a href="https://www.rbc.ru/rbcfreenews/5cac810a9a79474b0c656d73">
                rbc.ru
              </a>
            </li>
            <li id="ref-33">
              Kommersant — interview with USC CEO Alexei Rakhmanov, 28.12.2021.{" "}
              <a href="https://www.kommersant.ru/doc/5153181">kommersant.ru</a>
            </li>
            <li id="ref-34">
              MediaPaluba — “Stroyashchiysya na ‘Severnoy verfi’ korvet proekta
              20386 planiruyut pereproektirovat”, 31.05.2023, citing RIA
              Novosti.{" "}
              <a href="https://paluba.media/news/50214">paluba.media</a>
            </li>
            <li id="ref-35">
              MediaPaluba — “Programmu postroyki korvetov proekta 20386
              planiruyut zakryt”, 07.07.2023, citing TASS.{" "}
              <a href="https://paluba.media/news/52423">paluba.media</a>
            </li>
            <li id="ref-36">
              PortNews — “Minoborony khochet vzyskat s ‘Severnoy verfi’ 957 mln
              rubley neustoyki” [MoD seeks 957M roubles penalty from Severnaya
              Verf], 10.11.2026.{" "}
              <a href="https://t.me/PortNews_ru/14617">t.me/PortNews_ru</a>
            </li>
            <li id="ref-37">
              RT — “Obespechit porazheniye ‘Tomagavkov’: na chto sposoben
              noveyshiy korabelnyy kompleks PVO ‘Poliment-Redut’”, 12.02.2019.
              Russian state media; claimed data.{" "}
              <a href="https://russian.rt.com/russia/article/601707-poliment-redut-ispytaniya-vmf">
                russian.rt.com
              </a>
            </li>
            <li id="ref-38">
              Nezavisimoye Voyennoye Obozreniye, Alexander Mozgovoy — “Polnyy
              vperyod! K razbitomu korytu?”, 20.02.2015.{" "}
              <a href="https://web.archive.org/web/2016/http://nvo.ng.ru/concepts/2015-02-20/10_vpered.html">
                nvo.ng.ru (archive)
              </a>
            </li>
            <li id="ref-39">
              Gazeta.Ru, E. Zgirovskaya — report on suspension of Poliment-Redut
              missile trials, 15.07.2016.{" "}
              <a href="https://web.archive.org/web/2016/https://www.gazeta.ru/army/2016/07/15/9693095.shtml">
                gazeta.ru (archive)
              </a>
            </li>
            <li id="ref-40">
              Army Recognition — “Russian Navy Gremyashchy corvette Project
              20385 conducts live-firing with Redut air defense missile system”,
              11.12.2020. Reprinting Russian MoD release.{" "}
              <a href="https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2020/russian-navy-gremyashchy-corvette-project-20385-conducts-live-firing-redut-air-defense-missile-system">
                armyrecognition.com
              </a>
            </li>
            <li id="ref-41">
              Voyennoye Obozreniye, Maxim Klimov — “Dyryavyy zontik flota.
              Tekhnicheskiy razbor strelb ‘Gremyashchego’”, 25.12.2020. Authorʼs
              commentary.{" "}
              <a href="https://web.archive.org/web/20260316184726/https://topwar.ru/178450-dyrjavyj-zontik-flot-tehnicheskij-razbor-strelb-gremjaschego.html">
                topwar.ru (archive)
              </a>
            </li>
            <li id="ref-42">
              Rosoboronexport — “Project 20382 Tiger” export brochure (PDF).
              Claimed specifications.{" "}
              <a href="https://web.archive.org/web/20240609135634/http://roe.ru/pdfs/pdf_6245.pdf">
                roe.ru (archive)
              </a>
            </li>
            <li id="ref-43">
              Fontanka — “Posle pozhara na ‘Severnoy verfi’ vozbudili ugolovnoye
              delo” [Criminal case opened after Severnaya Verf fire],
              18.12.2021.{" "}
              <a href="https://www.fontanka.ru/2021/12/18/70325525/">
                fontanka.ru
              </a>
            </li>
            <li id="ref-44">
              Interfax — “V Peterburge potushili pozhar na stroyashchemsya
              korable” [Fire extinguished on ship under construction in Saint
              Petersburg], 18.12.2021.{" "}
              <a href="https://www.interfax.ru/russia/810190">interfax.ru</a>
            </li>
            <li id="ref-45">
              Fontanka — “Demontazh i sushka. Na ‘Severnoy verfi’ rasskazali,
              chto budut delat so sgorevshim korvetom ‘Provornyy’”, 20.12.2021.{" "}
              <a href="https://www.fontanka.ru/2021/12/20/70328510/">
                fontanka.ru
              </a>
            </li>
            <li id="ref-46">
              Novaya Gazeta, Maxim Leonov — “Vozgoraniya sluchalis, no
              spravlyalis svoimi silami”, 21.12.2021. Account of fire cause from
              an anonymous shipyard worker.{" "}
              <a href="https://novayagazeta.ru/articles/2021/12/21/vozgoraniia-sluchalis-no-spravlialis-svoimi-silami">
                novayagazeta.ru
              </a>
            </li>
            <li id="ref-47">
              Interfax — “Korvet ‘Provornyy’ dostroyat posle pozhara” [Corvette
              Provornyy to be completed after fire], 20.12.2021.{" "}
              <a href="https://www.interfax.ru/russia/810390">interfax.ru</a>
            </li>
            <li id="ref-48">
              Defence Express — “Korvet ‘Boikyi’ Baltiiskoho flotu RF pislia
              udaru SBS ZSU mozhlyvo zapysuvaty u znyshcheni” [Baltic Fleet
              corvette Boikiy can likely be written off after USF strike],
              04.06.2026.{" "}
              <a href="https://defence-ua.com/photo/korvet_bojkij_baltijskogo_flotu_rf_pislja_udaru_sbs_zsu_mozhlivo_zapisuvati_u_znischeni_rozbir_suputnikovih_znimkiv-459.html">
                defence-ua.com
              </a>
            </li>
            <li id="ref-49">
              Pervyi Tekhnicheskiy (www1.ru) — “Yeshchyo odin isk pochti na
              milliard: spor mezhdu Minoborony RF i ‘Severnoy verfyu’
              rassmotryat v Arbitrazhnom sude Moskvy”, 18.10.2026, citing
              Fontanka and SPARK.{" "}
              <a href="https://www1.ru/news/2026/10/18/eshhe-odin-isk-pocti-na-milliard-spor-mezdu-minoborony-rf-i-severnoi-verfiu-rassmotriat-v-arbitraznom-sude-moskvy.html">
                www1.ru
              </a>
            </li>
            <li id="ref-50">
              Pervyi Tekhnicheskiy (www1.ru) — “‘Severnaya verf’ poluchila iski
              na 24 mlrd rubley na fone planov rosta v 15 raz”, 19.04.2026,
              citing Delovoy Peterburg.{" "}
              <a href="https://www1.ru/news/2026/04/19/severnaia-verf-poluchila-iski-na-24-mlrd-rublei-na-fone-planov-rosta-v-15-raz.html">
                www1.ru
              </a>
            </li>
            <li id="ref-51">
              Peterburgskiy Dnevnik — report on extinguishing fire near
              Severnaya Verf, 05.08.2026. Russian regional outlet; claimed data.{" "}
              <a href="https://spbdnevnik.ru/news/2026-08-05/vozgoranie-u-severnoy-verfi-likvidirovali">
                spbdnevnik.ru
              </a>
            </li>
            <li id="ref-52">
              Europäische Sicherheit &amp; Technik (ESuT), Hans Uwe Mergener and
              Michael Nitz — “Russische Korvette ‘Merkuriy’ zurück aus dem
              Mittelmeer”, 02.12.2024.{" "}
              <a href="https://esut.de/2024/12/meldungen/55132/2-200-tonnen-quecksilber-russische-korvette-merkuriy-zurueck-in-der-ostsee/">
                esut.de
              </a>
            </li>
            <li id="ref-53">
              Army Recognition — “Portugal Navyʼs tracks Russia Navy corvette
              Merkury in Atlantic Ocean”, 21.08.2023.{" "}
              <a href="https://armyrecognition.com/news/navy-news/2023/portugal-navy-s-tracks-russia-navy-corvette-merkury-in-atlantic-ocean">
                armyrecognition.com
              </a>
            </li>
            <li id="ref-54">
              The Wall Street Journal — “Brush With Russia in Baltic Points to
              New Flashpoint in NATO-Moscow Shadow War”, 15.12.2024.{" "}
              <a href="https://web.archive.org/web/20261004232406/https://www.wsj.com/world/europe/brush-with-russia-in-baltic-points-to-new-flashpoint-in-nato-moscow-shadow-war-08b5b182">
                wsj.com (archive)
              </a>
            </li>
            <li id="ref-55">
              MarineForum, Michael Nitz — “Units of the Russian Navy are
              currently showing brisk activity”, 23.05.2025.{" "}
              <a href="https://marineforum.online/en/units-of-the-russian-navy-are-currently-showing-brisk-activity/">
                marineforum.online
              </a>
            </li>
            <li id="ref-56">
              The Insider — “Russian Navy corvette escorts MoD-owned ships
              through Baltic and English Channel towards the Mediterranean”,
              08.07.2025.{" "}
              <a href="https://theins.ru/en/news/282883">theins.ru</a>
            </li>
            <li id="ref-57">
              Royal Navy — “Russian Navy warships shadowed by Royal Navy in UK
              waters”, 25.06.2025.{" "}
              <a href="https://www.royalnavy.mod.uk/news/2025/june/25/20250625-russian-navy-warships-shadowed-by-royal-navy-in-uk-waters">
                royalnavy.mod.uk
              </a>
            </li>
            <li id="ref-58">
              Royal Navy — “Royal Navy intercepts Russian ships in the English
              Channel”, 23.01.2026.{" "}
              <a href="https://www.royalnavy.mod.uk/news/2026/january/23/20260123-royal-navy-intercepts-russian-ships-in-the-english-channel">
                royalnavy.mod.uk
              </a>
            </li>
            <li id="ref-59">
              USNI News — “Royal Navy Shadows Russian Warship, Oil Tanker
              Through English Channel”, 26.01.2026.{" "}
              <a href="https://news.usni.org/2026/01/26/royal-navy-shadows-russian-warship-oil-tanker-through-english-channel">
                news.usni.org
              </a>
            </li>
            <li id="ref-60">
              Naval News — “Russian Navy corvette escorts Shadow Fleet tankers
              in the English Channel”, 30.06.2025.{" "}
              <a href="https://www.navalnews.com/naval-news/2025/06/russian-navy-corvette-escorts-shadow-fleet-tankers-in-the-english-channel/">
                navalnews.com
              </a>
            </li>
            <li id="ref-61">
              Royal Navy — “Royal Navy tracks Russian vessels in UK waters”,
              19.03.2026.{" "}
              <a href="https://www.royalnavy.mod.uk/news/2026/march/19/20260319-royal-navy-tracks-russian-vessels-in-uk-waters">
                royalnavy.mod.uk
              </a>
            </li>
            <li id="ref-62">
              United24 Media — “Russian Warship Known for Escorting Shadow Fleet
              Tankers Intercepts Danish Sea Drone”, 21.07.2026, citing TV2.{" "}
              <a href="https://united24media.com/world/russian-warship-known-for-escorting-shadow-fleet-tankers-intercepts-danish-sea-drone-20937">
                united24media.com
              </a>
            </li>
            <li id="ref-63">
              Covert Shores, H I Sutton — “Danish Naval Drone Shows What
              European Navies Should Do”, 12.07.2026.{" "}
              <a href="https://www.hisutton.com/Stormborn-USV-Incident.html">
                hisutton.com
              </a>
            </li>
            <li id="ref-64">
              The Maritime Executive — “Russian Warship Orders Greenpeace to
              Stay Away from Sanctioned Tanker”, 01.07.2026.{" "}
              <a href="https://maritime-executive.com/article/russian-warship-orders-greenpeace-to-stay-away-from-sanctioned-tanker">
                maritime-executive.com
              </a>
            </li>
            <li id="ref-65">
              Meduza — “Denmark says a signal flare from a Russian warship
              passed close to one of its military helicopters over the Baltic
              Sea. Russia decorated the shipʼs commander”, 16.09.2026.{" "}
              <a href="https://meduza.io/en/news/2026/09/16/denmark-says-a-signal-flare-from-a-russian-warship-passed-close-to-one-of-its-military-helicopters-over-the-baltic-sea-russia-decorated-the-ship-s-commander">
                meduza.io
              </a>
            </li>
            <li id="ref-66">
              United24 Media — “Russia Awards Commander Whose Warship Fired
              Flares at Danish Military Helicopter”, 16.09.2026.{" "}
              <a href="https://united24media.com/world/russia-awards-commander-whose-warship-fired-flares-at-danish-military-helicopter-22611">
                united24media.com
              </a>
            </li>
            <li id="ref-67">
              YACHT — “Russian warship fires flares near Gedser”, 16.09.2026.{" "}
              <a href="https://www.yacht.de/en/travel-and-charter/denmark/baltic-sea-escalation-russian-corvette-fires-on-danish-helicopter/">
                yacht.de
              </a>
            </li>
            <li id="ref-68">
              The Maritime Executive — “Lone Russian Corvette Flies the St.
              Andrewʼs Flag in the Med”, 05.04.2026.{" "}
              <a href="https://maritime-executive.com/article/lone-russian-corvette-flies-the-st-andrew-s-flag-in-the-med">
                maritime-executive.com
              </a>
            </li>
            <li id="ref-69">
              The Maritime Executive — “Iranian and Russian Navies Carry Out
              Anti-Piracy Drills, Without China”, 19.02.2026.{" "}
              <a href="https://maritime-executive.com/article/iranian-and-russian-navies-carry-out-anti-piracy-drills-without-china">
                maritime-executive.com
              </a>
            </li>
            <li id="ref-70">
              Militarnyi — “Na korvet ‘Stoykiy’ vstanovyly kulemety vid morskykh
              droniv” [Machine guns against sea drones mounted on corvette
              Stoykiy], 29.07.2026.{" "}
              <a href="https://militarnyi.com/uk/news/korvet-vmf-rf-kulemety-vid-droniv/">
                militarnyi.com
              </a>
            </li>
            <li id="ref-71">
              Militarnyi — “Russian Corvette Stoykiy Began Escorting Shadow
              Fleet Convoys from the Baltic Sea”, 09.11.2026.{" "}
              <a href="https://militarnyi.com/en/news/russian-corvette-stoykiy-escorting-shadow-fleet-baltic-sea/">
                militarnyi.com
              </a>
            </li>
            <li id="ref-72">
              Telegram channel of Unmanned Systems Forces Commander Robert
              “Madyar” Brovdi — announcement of the strike on corvette Boikiy in
              Kronshtadt, 03.06.2026.{" "}
              <a href="https://t.me/robert_magyar/2432">t.me/robert_magyar</a>
            </li>
            <li id="ref-73">
              The Insider — “V Kronshtadte porazhyon rossiyskiy korvet ‘Boikiy’,
              kotoryy soprovozhdal suda rossiyskogo ‘tenevogo flota’ v
              La-Manshe”, 03.06.2026.{" "}
              <a href="https://theins.ru/news/293300">theins.ru</a>
            </li>
            <li id="ref-74">
              iStories (Vazhnyye Istorii) — “VSU povredili korabl Baltiyskogo
              flota v Kronshtadte”, 04.06.2026.{" "}
              <a href="https://istories.media/news/2026/06/04/vsu-povredili-korabl-baltiiskogo-flota-v-kronshtadte/">
                istories.media
              </a>
            </li>
            <li id="ref-75">
              Militarnyi — “Russian Corvette Boykiy Beyond Repair, Satellite
              Analysis Shows”, 11.06.2026.{" "}
              <a href="https://militarnyi.com/en/news/russian-corvette-boykiy-beyond-repair-satellite-analysis-shows/">
                militarnyi.com
              </a>
            </li>
            <li id="ref-76">
              The Maritime Executive — “Massive Ukrainian Attack on Russian
              Shipping in Benghazi”, 22.11.2026.{" "}
              <a href="https://maritime-executive.com/article/massive-attack-on-russian-shipping-in-benghazi">
                maritime-executive.com
              </a>
            </li>
            <li id="ref-77">
              PLITKA Analytics — original analysis of ANASTASIIA / ASCALON /
              ANGARA convoy routes, AIS data and Benghazi strike footage,
              November 2026.
            </li>
            <li id="ref-78">
              Naval News, H I Sutton — “Russian Warship Explosion in Libya
              Destroys Corvette Merkury”, 22–23.11.2026.{" "}
              <a href="https://www.navalnews.com/naval-news/2026/11/russian-warship-destroyed-in-huge-explosion-in-libya/">
                navalnews.com
              </a>
            </li>
            <li id="ref-79">
              Telegram channel of Ukrainian President Volodymyr Zelensky —
              statement on the sinking of corvette Merkuriy, 23.11.2026.{" "}
              <a href="https://t.me/V_Zelenskiy_official/21947">
                t.me/V_Zelenskiy_official
              </a>
            </li>
            <li id="ref-80">
              NBC News — “Ukraine sinks Russian warship off Libya in latest
              expansion of the war”, 23.11.2026.{" "}
              <a href="https://www.nbcnews.com/world/ukraine/ukraine-sinks-russian-warship-merkury-libya-naval-drones-war-rcna610822">
                nbcnews.com
              </a>
            </li>
            <li id="ref-81">
              Lenta.ru — “Korvet-‘nevidimku’ dlya VMF ostavili bez
              artustanovki”, 26.11.2012, citing Izvestiya.{" "}
              <a href="https://lenta.ru/news/2012/11/26/ships/">lenta.ru</a>
            </li>
            <li id="ref-82">
              RBC — “V Sankt-Peterburge likvidirovali pozhar na korvete
              ‘Provornyy’”, 18.12.2021.{" "}
              <a href="https://www.rbc.ru/rbcfreenews/61bdbc009a7947d4bb7294a9">
                rbc.ru
              </a>
            </li>
            <li id="ref-83">
              Delovoy Peterburg — “Posle pozhara na ‘Provornom’ u Severnoy verfi
              mogut zabrat chast zakazov”, 23.12.2021, citing TASS.{" "}
              <a href="https://www.dp.ru/a/2021/12/23/Posle_pozhara_na_Provorno">
                dp.ru
              </a>
            </li>
            <li id="ref-84">
              The Insider — “Russian warship escorts sanctioned ‘shadow fleet’
              tankers through the English Channel”, 23.06.2025.{" "}
              <a href="https://theins.press/en/news/282394">theins.press</a>
            </li>
            <li id="ref-85">
              The Maritime Executive — “Russian Navy Struggles to Maintain a
              Mediterranean Presence”, 29.09.2025.{" "}
              <a href="https://maritime-executive.com/article/russian-navy-struggles-to-maintain-a-mediterranean-presence">
                maritime-executive.com
              </a>
            </li>
            <li id="ref-86">
              The War Zone — “Russiaʼs Baltic Fleet Successfully Attacked By
              Ukrainian Drones”, 03.06.2026.{" "}
              <a href="https://www.twz.com/sea/russias-baltic-fleet-successfully-attacked-by-ukrainian-drones">
                twz.com
              </a>
            </li>
            <li id="ref-87">
              Army Recognition — “Severnaya verf shipyard receives Strogy
              corvette superstructure made for Russian Navy”, 08.06.2020, citing
              TASS.{" "}
              <a href="https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2020/severnaya-verf-shipyard-receives-strogy-corvette-superstructure-made-for-russian-navy">
                armyrecognition.com
              </a>
            </li>
          </ol>
        </section>
      </div>

      {/* ============ RELATED ARTICLES ============ */}
      {related.length > 0 && (
        <section className="section section--beige">
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">More articles</h2>
              <Link href="/en/articles" className="section__more">
                Archive →
              </Link>
            </div>
            <div className="grid-3">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  href={`/en/articles/${a.slug}`}
                  className={`card${a.leadImage ? " card--photo" : ""}`}
                >
                  {a.leadImage && (
                    <img src={a.leadImage} alt="" className="card__media" />
                  )}
                  <span className="card__date">{formatDate(a.date, "en")}</span>
                  <span className="card__title">{a.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
