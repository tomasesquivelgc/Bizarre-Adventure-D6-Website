import type { Route } from "./+types/home";
import { Link } from "react-router";
import { OnThisPage } from "../components/OnThisPage";
import { pageMeta } from "../seo";
import { B, BI, BIU, BU, I, IU, U } from "../components/Text";

export function meta({}: Route.MetaArgs) {
  return pageMeta({
    title: "Character Creation | BAD6 JoJo RPG",
    description:
      "Create a Stand user in Bizarre Adventures D6 (BAD6): stats, ranks, properties, and abilities for a JoJo tabletop RPG.",
    path: "/character-creation",
  });
}

const sections = [
  ["point-buy-tiers", "Point buy tiers"],
  ["bios", "Bios"],
  ["user-stats", "User Stats"],
  ["stand-stats", "Stand Stats"],
  ["rank-burns", "Rank Burns"],
  ["range-learning-ranks", "Range/Learning Ranks"],
  ["properties", "Properties"],
  ["abilities", "Abilities"],
  ["stand-types", "Stand Types"],
  ["alternative-character-options", "Alternative Character Options"],
  ["alternative-user-types", "Alternative User Types"],
  ["alternative-power-sources", "Alternative Power Sources"],
  ["alternative-source-range-stats", "Alternative Source Range Stats"],
] as const;

const rankTable =
  "mb-6 grid list-none gap-0 overflow-hidden rounded-xl border border-fg/14 bg-bg-lt/58 p-0 [&>li]:grid [&>li]:grid-cols-[4.75rem_minmax(8rem,0.8fr)_minmax(0,2fr)] [&>li]:items-baseline [&>li]:gap-3 [&>li]:border-b [&>li]:border-fg/12 [&>li]:px-4 [&>li]:py-3 [&>li:last-child]:border-b-0 [&>li>strong]:tabular-nums max-md:[&>li]:grid-cols-[4.75rem_1fr] max-md:[&>li_span:last-child]:col-start-2";

const rankTableWide =
  "mb-6 grid list-none gap-0 overflow-hidden rounded-xl border border-fg/14 bg-bg-lt/58 p-0 [&>li]:grid [&>li]:grid-cols-[4.75rem_minmax(0,1fr)] [&>li]:items-baseline [&>li]:gap-3 [&>li]:border-b [&>li]:border-fg/12 [&>li]:px-4 [&>li]:py-3 [&>li:last-child]:border-b-0";

export default function CharacterCreation() {
  return (
    <>
      <OnThisPage
        sections={sections}
        ariaLabel="Character creation sections"
        className="z-40 mx-auto mb-4 w-[calc(100%-2rem)] rounded-xl border border-fg/14 bg-bg-lt/72 p-4 md:w-gr-big lg:fixed lg:top-24 lg:left-[max(0.5rem,calc(19.1%-12.25rem))] lg:mb-0 lg:max-h-[calc(100vh-7rem)] lg:w-45 lg:overflow-y-auto [&_a]:rounded-md [&_a]:px-2 [&_a]:py-1.5 [&_a]:text-sm [&_a]:text-fg [&_a]:no-underline [&_a:hover]:bg-bg-hl [&_a:focus-visible]:bg-bg-hl [&_a:focus-visible]:outline-none [&_nav]:grid [&_nav]:gap-0.5 max-lg:[&_nav]:grid-cols-2"
      />
      <main id="character-content" className="mx-auto flex w-full flex-1 flex-col bg-bg pb-8 md:w-gr-big">
        <div className="w-full bg-bg-brown px-4 py-5 sm:py-6 md:px-[9%]">
          <h2 className="text-gr-h1">Character Creation</h2>
        </div>
      <div className="page-content mx-auto flex w-full flex-col px-4 pt-8 leading-[1.7] md:px-[9%]">
        <div className="min-w-0 [&_p]:mb-5 [&_p]:whitespace-pre-line [&_li]:whitespace-pre-line [&_ul]:mb-6 [&_ul]:grid [&_ul]:gap-3 [&_ul]:pl-5 [&_li::marker]:text-brand [&_ul_ul]:mt-3">
      <p>
        <U>Stats</U> determine the dice pool for their uses, and are different for Users and Stands.
        Each Stat has a rank from <B>E</B> to <B>A</B>, with niche instances of <B>Ø</B> (Always Failure), <B>∞</B> (10d6), and <B>S</B> (Special/Other, is not an A+)
        <br />
        <br />
        Stats cost <B>points</B>, and the total amount for Point Buys scales with the setting chosen.
        These pay for <U>User Stats</U>, <U>Stand Stats</U>, <U>Abilities</U>, and <U>Properties</U>.
        <br />
        <br />
        The <I>smaller</I> pool (<B>left</B>) is used for Users.
        <br />
        The <I>larger</I> pool (<B>right</B>) is used for Stands.
        <br />
        <br />
        Most games run on a Medium-range setting.
        <br />
        <B>1-2</B> points can be moved from one pool to the other.
        <br />
        Some settings <I>invert</I> them, using the large pool for Users and small pool for Stands.
      </p>
      <h3 id="point-buy-tiers" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-gr-h2 font-medium underline max-md:mt-10">Point buy tiers</h3>
      <ul className="mb-6 grid list-none gap-0 overflow-hidden rounded-xl border border-fg/14 bg-bg-lt/58 p-0 [&>li]:grid [&>li]:grid-cols-[minmax(7rem,0.7fr)_minmax(7rem,1fr)] [&>li]:items-baseline [&>li]:gap-3 [&>li]:border-b [&>li]:border-fg/12 [&>li]:px-4 [&>li]:py-3 [&>li:last-child]:border-b-0 [&>li>strong]:tabular-nums max-md:[&>li]:grid-cols-[1fr_1fr]" aria-label="Point buy tiers">
        <li><span>Sad</span><strong>12 / 12</strong></li>
        <li><span>Minion</span><strong>15 / 18</strong></li>
        <li><span>Low</span><strong>17 / 20</strong></li>
        <li><span>Medium-Low</span><strong>19 / 23</strong></li>
        <li><span>Medium</span><strong>21 / 25</strong></li>
        <li><span>Medium-High</span><strong>22 / 27</strong></li>
        <li><span>High</span><strong>23 / 30</strong></li>
        <li><span>Fabulous</span><strong>24 / 32</strong></li>
        <li><span>Over Heaven</span><strong>26 / 40</strong></li>
      </ul>
      <h3 id="bios" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-gr-h2 font-medium underline max-md:mt-10">Bios</h3>
      <div>
        <img
          src="/character_creation/bios.webp"
          alt="Two manga panels contrasting a glamorous pose with a disheveled one"
          className="mb-4 block w-full max-w-sm border-3 border-black lg:float-right lg:mb-3 lg:ml-4 lg:w-80 lg:max-w-none"
        />
        <p>
          Every character has <U>personality traits</U>, <U>history</U>, and a <U>philosophy</U>.
          The Moxie Advantage focuses on this section for its references.
          <br />
          <br />
          A backstory, traits, bubble map, art, anything you can <B>point</B> at.
          One can put in as much or as little detail as they desire.
          A more detailed Bio will have more chances to justify the Advantage.
          The Bio <I>grows</I> with the character themselves, as events unfold...
        </p>
        <div className="clear-both" />
      </div>
      <h3 id="user-stats" className="mt-12 scroll-mt-24 border-t border-fg/18 pt-4 text-gr-h2 font-medium underline max-md:mt-10">User Stats</h3>
      <ul className={rankTable} aria-label="User stat ranks">
        <li><B>E</B><span><B>1</B>d6 · 1 point</span><span>Very weak, possibly handicapped.</span></li>
        <li><B>D</B><span><B>2</B>d6 · 2 points</span><span>Substandard, lacking in that area.</span></li>
        <li><B>C</B><span><B>3</B>d6 · 3 points</span><span>Healthy, but nothing spectacular.</span></li>
        <li><B>B</B><span><B>4</B>d6 · 4 points</span><span>Adept, and it shows.</span></li>
        <li><B>A</B><span><B>5</B>d6 · 5 points</span><span>Talented, in a league of their own.</span></li>
      </ul>
      <ul className="list-none grid-cols-1! pl-0!">
        <li className="flex items-start gap-4">
          <img
            src="/character_creation/body.webp"
            alt="Kakyoin punching through an opponent"
            className="w-24 shrink-0 border-3 border-pink-300 sm:w-32"
          />
          <span>
            <B>Body</B> - <U>Physical fitness</U>. Stamina, strength, & control.
            <br />
            <I>High Body - Lisa Lisa, Forever, Tarkus</I>
            <br />
            <I>Low Body - Reimi, Coco Jumbo, Emporio</I>
          </span>
        </li>
        <li className="flex items-start gap-4">
          <img
            src="/character_creation/wit.webp"
            alt="Kakyoin lowering his sunglasses"
            className="w-24 shrink-0 border-3 border-blue-300 sm:w-32"
          />
          <span>
            <B>Wit</B> - <U>Quick & lateral thinking</U>. Acuity, reflex, & intuition.
            <br />
            <I>High Wit - Joseph, D'Arby, Jolyne</I>
            <br />
            <I>Low Wit - Whammu, Mista, Foo Fighters</I>
          </span>
        </li>
        <li className="flex items-start gap-4">
          <img
            src="/character_creation/reason.webp"
            alt="An arm with Baby Stand written on it"
            className="w-24 shrink-0 border-3 border-emerald-500 sm:w-32"
          />
          <span>
            <B>Reason</B> - <U>Deep & critical thinking</U>. Judgment, education, & deduction.
            <br />
            <I>High Reason - Risotto, Gyro, Gappy</I>
            <br />
            <I>Low Reason - Okuyasu, Narancia, Arabia Fats</I>
          </span>
        </li>
        <li className="flex items-start gap-4">
          <img
            src="/character_creation/menacing.webp"
            alt="Kakyoin with a cherry on his tongue"
            className="w-24 shrink-0 border-3 border-purple-700 sm:w-32"
          />
          <span>
            <B>Menacing</B> - <U>Force of personality</U>. Manipulation, empathy, & fabulousness.
            <br />
            <I>High Menacing - DIO, Josuke, Bucciarati</I>
            <br />
            <I>Low Menacing - Joshu, Shigechi, Abbacchio</I>
          </span>
        </li>
        <li className="flex items-start gap-4">
          <img
            src="/character_creation/pluck.webp"
            alt="A bloodied Kakyoin glaring forward"
            className="w-24 shrink-0 border-3 border-orange-600 sm:w-32"
          />
          <span>
            <B>Pluck</B> - <U>Fighting spirit</U>. Resolve, inspiration, & composure.
            <br />
            <I>High Pluck - Jonathan, Giorno, Pesci</I>
            <br />
            <I>Low Pluck - Hol Horse, Akira, Ghiaccio</I>
          </span>
        </li>
        <li className="flex items-start gap-4">
          <img
            src="/character_creation/luck.webp"
            alt="Kakyoin playing a video game"
            className="w-24 shrink-0 border-3 border-amber-300 sm:w-32"
          />
          <span>
            <B>Luck</B> - <U>Narrative bargaining chips</U>. Can be burnt for various nudges.
            <br />
            <I>High Luck - Dio Brando, Joestar Family, Diavolo</I>
            <br />
            <I>Low Luck - Danny, Masazo, Doppio</I>
          </span>
        </li>
      </ul>
      <h3 id="stand-stats" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-gr-h2 font-medium underline max-md:mt-10">Stand Stats</h3>
      <div>
        <ul className={rankTable} aria-label="Stand stat ranks">
          <li><B>E</B><span><B>1</B>d6 (1 point)</span><span>Depressingly low, could barely crush a soda can.</span></li>
          <li><B>D</B><span><B>2</B>d6 (2 points)</span><span>Okay, could carry a heavy load.</span></li>
          <li><B>C</B><span><B>3</B>d6 (3 points)</span><span>Average, able to do grave harm in the right scenario.</span></li>
          <li><B>B</B><span><B>4</B>d6 (4 points)</span><span>Dangerous, about as lethal as a gun.</span></li>
          <li><B>A</B><span><B>5</B>d6 (5 points)</span><span>Astonishing, could tear through layers of steel.</span></li>
          <li><B>Ø</B><span><B>Automatic Failure (0)</B> (-1 point)</span><span>Non-existent, unable to perform action.</span></li>
          <li><B>∞</B><span><B>10</B>d6 (13 points)</span><span>Off the charts, capable of the impossible.</span></li>
          <li><B>SPECIAL</B><span>(Variable)</span><span>Reserved for <B>deviations</B> that defy numerical measure or can shift. Represented as S (X), <B>X</B> being the Point Cost. <I>e.g. S (<B>3</B>) for a 3 Point cost.</I></span></li>
        </ul>

        <ul className="list-none grid-cols-1! pl-0!">
          <li className="flex items-start gap-4">
            <img
              src="/character_creation/power.webp"
              alt="Green emeralds bursting outward"
              className="w-24 shrink-0 border-3 border-red-600 sm:w-32"
            />
            <span>
              <B>Power</B> - The Stand's <B>destructive potential</B> & defense bypassing.
              <br />
              <I>High Power - Cream, Killer Queen, Green Day</I>
              <br />
              <I>Low Power - C-Moon, Pearl Jam, California King Bed</I>
            </span>
          </li>
          <li className="flex items-start gap-4">
            <img
              src="/character_creation/speed.webp"
              alt="A stand firing a spread of projectiles"
              className="w-24 shrink-0 border-3 border-blue-400 sm:w-32"
            />
            <span>
              <B>Speed</B> - The Stand's <B>alacrity</B> & activation rate.
              <br />
              <I>High Speed - Silver Chariot, Black Sabbath, Ball Breaker</I>
              <br />
              <I>Low Speed - Empress, Grateful Dead, Survivor</I>
            </span>
          </li>
          <li className="flex items-start gap-4">
            <img
              src="/character_creation/range.webp"
              alt="Highway Star racing alongside a car"
              className="w-24 shrink-0 border-3 border-yellow-400 sm:w-32"
            />
            <span>
              <B>Range</B> - The Stand's maximum effective <B>distance</B> from the User.
              <br />
              <I>High Range - Lovers, Harvest, Highway Star</I>
              <br />
              <I>Low Range - Anubis, Cheap Trick, Diver Down</I>
            </span>
          </li>
          <li className="flex items-start gap-4">
            <img
              src="/character_creation/durability.webp"
              alt="A heavily armored stand bracing itself"
              className="w-24 shrink-0 border-3 border-black sm:w-32"
            />
            <span>
              <B>Durability</B> - The Stand's <B>resistance</B> & manifestation duration.
              <br />
              <I>High Durability - Strength, Notorious B.I.G, 20th Century Boy</I>
              <br />
              <I>Low Durability - Purple Haze, King Crimson, Tubular Bells</I>
            </span>
          </li>
          <li className="flex items-start gap-4">
            <img
              src="/character_creation/precision.webp"
              alt="Emerald shards striking a bright point"
              className="w-24 shrink-0 border-3 border-violet-300 sm:w-32"
            />
            <span>
              <B>Precision</B> - The Stand's <B>accuracy</B> & ability focus.
              <br />
              <I>High Precision - Emperor, Moody Blues, Awaking III Leaves</I>
              <br />
              <I>Low Precision - Mandom, Sheer Heart Attack, Wonder Of U</I>
            </span>
          </li>
          <li className="flex items-start gap-4">
            <img
              src="/character_creation/learning.webp"
              alt="A silhouette moving through a glowing grid"
              className="w-24 shrink-0 border-3 border-gray-400 sm:w-32"
            />
            <span>
              <B>Learning</B> - The Stand's hidden <B>potential</B> & ability flexibility, can be burnt.
              <br />
              <I>High Learning - Tusk Act 1, Gold Experience, Stone Free</I>
              <br />
              <I>Low Learning - Tusk Act 3, Hermit Purple, Rolling Stones</I>
            </span>
          </li>
        </ul>
        <p className="text-center">
          <U><BI>Luck</BI>, <BI>Learning</BI> and <BI>Range</BI></U> measure in Ranks, not Dice.
          <br />
          <B>Ø/E/D/C/B/A/∞</B> = <B>0/1/2/3/4/5/15</B> Ranks.
        </p>
      </div>
      <h3 id="rank-burns" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-center text-gr-h2 font-medium underline max-md:mt-10">Rank Burns</h3>
      <p className="mb-0!">
        The <U>Luck</U> & <U>Learning</U> Ranks are a consumable resource for boons.
        <br />
        <B>Luck</B> burns are usually <U>temporary</U>, restored after the session ends.
        <br />
        <BU>Learning</BU> burns are a mix of <U>permanent</U> and <U>temporary</U> reductions.
        <br />
        <U>Permanent</U> Rank Burns end at <B>0</B> Ranks, a grade of <U>Ø</U> preventing more perma-burns.
        <br />
        <U>Temporary</U> Rank Burns use the <I>original</I> rank, rather than the reduced one.
        <br />
        Even after perma-burning from an <B>A</B> to a <B>Ø</B>, those 5 ranks still exist for temp burns.
      </p>
      <p className="mb-0! mt-5">
        <B>Adapt</B> is exclusive to Stand-Users, all other Learning uses are <U>universal</U>.
        <br />
        If a <U>Learning Burn</U> is <I>permanent</I>, add Advantages = Ranks Burnt to its Intro Scene.
      </p>
      <h4 id="luckBurn" className="mt-5 scroll-mt-24 font-normal underline text-xl">Luck Burn</h4>
      <p className="mb-0!">
        <B>Feint</B> (-<B>1</B> Temp) - <B>Edit</B> your Action/Reaction <I>after</I> <U>hearing the enemy&apos;s</U>, <U>pre-roll</U>.
        <br />
        <I>Instead of going for the left hook, I&apos;ll read their block and trip instead…</I>
        <br />
        <B>Fudge</B> (-<B>2</B> Temp) - Add a free <IU>Advantage</IU>, <U>pre-roll</U>.
        <br />
        <I>Fingers crossed. Cannot go over the total Advantage max of +3.</I>
        <br />
        <B>Flashback</B> (-<B>3</B> Temp) - The Narrator &quot;<B>forgot</B>&quot; a detail you choose and retcons it in.
        <br />
        <I>Maybe there <U>were</U> bullets in the gun... Maybe you <U>did</U> have a trap buried…</I>
        <br />
        <B>Mulligan</B> (-<B>4</B> Temp) - Add a free <U>Advantage</U>, <B>post-roll</B>.
        <br />
        <I>A little spice when nobody&apos;s looking… Advantage max of <B>+3</B> still applies.</I>
        <br />
        <B>Persist</B> (-<B>2</B> Perm) - <B>Try another</B> Action/Reaction <I>after</I> a <U>failed one</U> <B>post-roll</B>, as if it tied.
        <br />
        <I>Consequences of the initial fumble may change the scenario for the worse, but no hit.</I>
        <br />
        <B>Gambit</B> (<B>1/2</B>) - <I>Luck Cost</I> of anything = <B>0</B> if successful.
        <br />
        <I>See prior section on <Link to="/mechanics#gambits" className="text-link-blue underline">Gambits</Link> for more details.</I>
      </p>
      <h4 id="learningBurn" className="mt-5 scroll-mt-24 font-normal underline text-xl">Learning Burn</h4>
      <p className="mb-0!">
        <B>Loophole</B> (-<B>1</B> Perm) - Unlocks a new <B>aspect</B> of the main Ability, adding a <U>new line</U>.
        <br />
        These are rules or clauses added to existing abilities, answering niche &quot;what-ifs&quot;.
        <br />
        <I>e.g. Crazy Diamond can decide the piece that attracts during reconstruction.</I>
        <br />
        <B>Improvisation</B> (-<B>2</B> Perm) - The user creates a <B>minor</B> Ability or Property.
        <br />
        <I>e.g. Magician Red&apos;s life-sensing fire or Star Finger.</I>
        <br />
        <B>Invention</B> (-<B>3</B> Perm) - The user develops a <B>major</B> Ability.
        <br />
        <I>e.g. Gold Experience&apos;s Life Shot or Organ Transplant.</I>
        <br />
        <B>Evolution</B> (-<B>4</B> Perm) - The user creates a <B>new</B> mode or form.
        <br />
        <I>e.g. Go Beyond or Heavy Weather.</I>
        <br />
        <B>Adaptive</B> ___ (<B>-X+2</B> Temp) - Any of the above, but it goes away after the session ends.
        <br />
        <I><U>Stand Users only.</U> An Adaptive Invention would cost 5 Temp instead of 3 Permanent.</I>
      </p>
      <h3 id="range-learning-ranks" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-center text-gr-h2 font-medium underline max-md:mt-10">Range/Learning Ranks</h3>
      <div>
        <img
          src="/character_creation/range_learning_ranks.webp"
          alt="A stand stat radar chart marked with power, speed, range, durability, precision, and potential"
          className="mx-auto mb-4 block w-40 border-3 border-black lg:float-right lg:mx-0 lg:mb-2 lg:ml-4 lg:w-48"
        />
        <ul className={`${rankTable} md:max-lg:[&>li]:grid-cols-[4.75rem_1fr]! md:max-lg:[&>li_span:last-child]:col-start-2!`} aria-label="Range and learning ranks">
          <li><B>E</B><span>1 Rank</span><span>~ 2 Meters or below</span></li>
          <li><B>D</B><span>2 Ranks</span><span>~ 6M</span></li>
          <li><B>C</B><span>3 Ranks</span><span>~ 15 M</span></li>
          <li><B>B</B><span>4 Ranks</span><span>~ 45 M</span></li>
          <li><B>A</B><span>5 Ranks</span><span>~ 100 M or above</span></li>
          <li><B>Ø</B><span>0 Ranks</span><span>~ 0 M</span></li>
          <li><B>∞</B><span>15 Ranks/Infinite Ranks</span><span>~ No Maximum Range Limit</span></li>
        </ul>
        <p className="mb-0!">
          Tiles are 2 meters each. 10 meters = 5 Tiles, while Movement is ~8-12 Tiles.
        </p>
        <div className="clear-both" />
      </div>
      <h3 id="properties" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-center text-gr-h2 font-medium underline max-md:mt-10">Properties</h3>
      <p className="mb-0!">
        Some Stands have unique <B>physiologies</B> or <B>affinities</B>, neither ability nor type.
        <br />
        These <B>Properties</B> open the door to otherwise unrealistic actions.
        <br />
        They typically cost <B>1 - 3</B> points.
      </p>
      <div className="mt-4">
        <h4 className="mb-0! text-right underline text-xl">Property Costs</h4>
        <p className="mb-0! text-right"><B>1 Point</B> - An unrelated gift or attribute.
        <br />
        <I>e.g. Highway Star&apos;s scent tracking, Dark Blue Moon&apos;s swimming.</I>
        <br />
        <B>2 Points</B> - Supports the main Ability.
        <br />
        <I>e.g. Love Deluxe&apos;s growth, Silver Chariot&apos;s armor shed, Aerosmith&apos;s radar.</I>
        <br />
        <B>3 Points</B> - Hallmark attribute, strong synergy.
        <br />
        <I>e.g. Justice&apos;s fog form, Hierophant Green&apos;s barriers.</I></p>
      </div>
      <h3 id="abilities" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-center text-gr-h2 font-medium underline max-md:mt-10">Abilities</h3>
      <div>
        <img
          src="/character_creation/abilities.webp"
          alt="A cluster of stands, including a white-armored figure and a purple creature"
          className="mb-4 block w-full max-w-sm border-4 border-black lg:float-right lg:mb-3 lg:ml-4 lg:w-72 lg:max-w-none"
        />
        <p className="mb-0!">
          Stands have a unique <U>Ability</U>, which bends reality to its will.
          <br />
          An <U>ideal</U> Ability is esoteric, being very <U>versatile</U> <I>or</I> <U>hyperspecific</U>.
          <br />
          Abilities are closer to <I>laws</I> than special attacks.
          <br />
          They can&apos;t be resisted with mere force or willpower.
          <br />
          Most Stands cannot even be <I>approached</I> safely before solving their power&apos;s mystery.
        </p>
        <div className="clear-both" />
      </div>
      <div className="mt-5">
        <img
          src="/character_creation/abilities_2.webp"
          alt="A green-haired man kneeling in a forest beside a tiny house"
          className="mb-4 block w-44 border-3 border-green-800 lg:float-left lg:mb-3 lg:mr-4 lg:w-52"
        />
        <p className="mb-0!">
          <B>Pricing</B> is based on flexibility & power, which is up to Narrator discretion.
          <br />
          <U>Activation requirements</U>, <U>limits</U>, and <U>drawbacks</U> will <B>lower</B> an Ability&apos;s cost.
          <br />
          Users <I>intuitively know</I> in a high-powered Stand/Ability, equal flaws must exist.
          <br />
          Some Abilities/Properties are actively <B>detrimental</B>, <U>adding extra points</U> instead.
        </p>
        <p className="mb-0! mt-5">
          Player Stands should be limited to 6 Point abilities & <U>below</U>.
          <br />
          If multiple Abilities/Properties exist, limit the sum to ~8 points.
          <br />
          This limit doesn&apos;t apply to anything gained from <Link to="#learningBurn" className="text-link-blue underline">Learning Burn</Link>.
          <br />
          Non-Stand Sources have a broader ability cap (<B>5</B> single/<B>10</B> total)
        </p>
        <div className="clear-both" />
      </div>
      <h4 id="abilityCosts" className="mt-5 scroll-mt-24 font-normal underline text-xl">Ability Costs</h4>
      <ul className="mb-0! pl-0!">
        <li>
          <B>&lt;0 Points</B> - Massive trade-off, unviable in most situations.
          <br />
          <I>e.g. Superfly's occupant restraint, Cheap Trick, Gucci Bag Stand.</I>
        </li>
        <li>
          <B>1 Point</B> - One-note, secondary to an actual ability.
          <br />
          <I>e.g. Star Finger, Stroheim's machine gun, Fun Fun Fun's puppeteering.</I>
        </li>
        <li>
          <B>3 Points</B> - Niche, made useful with the User's quick thinking.
          <br />
          e.g. Moody Blues' rebroadcasting, The Hand's eraser, Life Magnetism Overdrive.
        </li>
        <li>
          <B> 4 Points</B> - Versatile, & a viable tool in most situations.
          <br />
          <I>e.g. Sticky Finger's zippers, Killer Queen's primary ability, Tusk Act 3's spin.</I>
        </li>
        <li>
          <B>5 Points</B> - Very flexible, often giving several good options. 
          <br />
          <I>e.g. Crazy Diamond's reconstruction, Stone Free's strings, Nut King Call's bolts.</I>
        </li>
        <li>
          <B>6 Points</B> - Superior capabilities, & a multitude of applications.
          <br />
          <I>e.g. Soft & Wet's plunder, Echoes Act 2's SFX, Cream Starter's spray.</I>
        </li>
        <li>
          <B>7 Points</B> - Overpowered, disrupting the balance between Stand Abilities.
          <br />
          <I>e.g. Heaven's Door's commands, Whitesnake's ability, King Crimson's ability.</I>
        </li>
        <li>
          <B>8 Points</B> - Game-breakers, absurd in their capabilities & freedom.
          <br />
          <I>e.g. The World's ability, D4C's ability, Tusk's final ability.</I>
        </li>
        <li>
          <B>9+</B> Points - No. 
          <br />
          <I>e.g. MiH's ability, GER's ability, TWOH's ability.</I>
        </li>
      </ul>
      <h3 id="stand-types" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-center text-gr-h2 font-medium underline max-md:mt-10">Stand Types</h3>
      <p className="mb-0! text-center">
        Stands fall into a mix of these <U>archetypes</U>.
      </p>
      <ul className="pl-0!">
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Natural</IU> 👊</h4>
          <p className="mb-0! text-center">
            A standard Stand type, with a majorly <B>human or animal</B> physiology with limbs.
            <br />
            <I>e.g. Star Platinum, Hierophant Green, Grateful Dead, Clash.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Artificial</IU> 👾</h4>
          <p className="mb-0! text-center">
            As opposed to Natural, these Stands have a more <B>abstract or mechanical body</B>.
            <br />
            <I>e.g. Hermit Purple, Ratt, Aerosmith, Manhattan Transfer.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Object</IU> 🎁</h4>
          <p className="mb-0! text-center">
            <B>Tools</B> with the Ability tied to them, which can be <I>summoned & withdrawn</I> at will.
            <br />
            These Stands are known to survive past even the User's death.
            <br />
            <I>e.g. Emperor, Thoth, Cream Starter, Beach Boy.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Bound</IU> 🔗</h4>
          <p className="mb-0! text-center">
            A Stand Ability that <B>assimilates</B> itself into another physical, tangible thing at will.
            <br />
            <I>Non-users</I> <U>can</U> interact with it, as it's not a pure Stand-type manifestation.
            The enhanced substance is generally <IU>manipulable</IU>, & <I>cannot</I> be withdrawn.
            <br />
            <I>e.g. The Fool, Super Fly, Strength, Les Feuilles.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Wearable</IU> 🥽</h4>
          <p className="mb-0! text-center">
            Stands <B>worn</B> by the User, often as a suit or accessory. 
            <br />
            These Stands, as with Object Stands, are usually <U>immobile</U>.
            Others can wear the Stand, though <U>Range</U> restricts distance from the User.
            <br />
            <I>e.g. Oasis, White Album, Catch The Rainbow, Mandom.</I>
          </p>
        </li>
        <li>
          <h4  className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Swarm</IU> 🦠</h4>
          <p className="mb-0! text-center"  >
            Cost: <B>1 Stand Point</B>
            <br />
            Swarm Stands are a <B>conglomerate</B> of units, operated by the User at once.
            <br />
            Power & Durability stats are for the swarm as a <B>whole</B>, partial groups have lower stats.
            <br />
            Single-unit death does <U>not</U> harm the User, only <U>substantial</U> amounts of lost units do.
            <br />
            <I>e.g. Harvest, Bad Company, Pearl Jam, Metallica, Sex Pistols.</I>
          </p>
        </li>
        <li>
          <h4  className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Integrated</IU> ⚙️</h4>
          <p className="mb-0! text-center">
            Adds: <B>+2 Stand Points</B>
            <br />
            These Stands have <B>no</B> or <B>minimal</B> manifestation.
            Integrated Abilities are applied to the User <U>directly</U>, without a punchghost.
            Durability & Range are often of lesser use without a Stand body.
            <br />
            <I>e.g. Khnum, Stray Cat, Mr. President, Tatoo You!, Oh! Lonesome Me.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Automatic</IU> 📡</h4>
          <p className="mb-0! text-center">
            Cost: <B>Loss of control</B>
            <br />
            Stands with <B>scripted behavior</B>, instead of having the User in direct command.
            <br />
            The manifestation itself typically has <B>no</B> range leash.
            <br />
            Range still applies to the Ability, relative to the target's distance from the Stand.
            <br />
            Precision is often of lesser use, as Automatics choose targets based on a condition.
            <br />
            <I>e.g. Black Sabbath, Marilyn Manson, Born This Way.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Detached</IU> 🔕</h4>
          <p className="mb-0! text-center">
            Cost: <B>Stand desync</B>
            <br />
            Stands that do <BU>not</BU> synchronize <I>senses</I> or <I>injuries</I> with their User.
            <br />
            Detached Stands are vulnerable to <BIU>Stand Breaks</BIU>, which is an abstract Hit to the User.
            <br />
            When a <U>Stand Break</U> happens, its manifestation and ability are forcibly deactivated.
            <br />
            Most Detached <BU>Bound</BU> types can rebind to their medium of choice after a Stand Break.
            <br />
            Other types with simple manifestations can respawn with time and/or concentration.
            <br />
            <I>e.g. Highway Star, Sheer Heart Attack, Baby Face.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Independent</IU> 👺</h4>
          <p className="mb-0! text-center">
            Cost: <B>Learning Costs Double (2/4/6/8/10)</B>
            <br />
            Stands capable of <B>sentient</B> thought & action, having a mind of their own.
            <br />
            These Stands get <IU>User Stats</IU>, <U>excluding</U> Luck & Body. (Wit/Reason/Menacing/Pluck)
            <br />
            The Pool given for these stats is <B>(Learning Ranks * 3)</B>, to a maximum of <B>15 Points</B>.
            <br />
            A Stand can still have personality traits and instincts <I>without</I> being Independent.
            <br />
            <I>e.g. Cheap Trick, Paisley Park, Anubis, Wonder Of U.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Act</IU> 🎭 </h4>
          <p className="mb-0! text-center">
            Cost: <B>Minimum Learning B, Lower Point Pools</B>
            <br />
            Stands that have <B>alternative forms</B>, each with their own stats & related abilities.
            These Stands start at <B>Act 1</B>, gaining new <B>Acts</B> as the character develops.
            Once a new Act exists, the Stand can <U>slide</U> between them at will.
            <br />
            <br />
            Each Act burns <B>2</B> <IU>Learning Ranks</IU>, so a full <IU>3-Act</IU> Stand must manage its burns.
            <I>Act 1</I> would have an A for temporary Learning burns, with <I>Act 2</I> at C and <I>Act 3</I> at E.
            Burning temporary ranks as one Act burns them for all Acts.
            For <U>permanent</U> burns, the latest Act is used.
            <br />
            <br />
            If it is a <U>2-Act</U> Stand, Acts 1 & 2 each have <B>3/4</B>ths the base <U>Point Pool</U>, rounded down.
            For a <U>3-Act</U> Stand, each of the Acts has <B>2/3</B>rds, rounded down.
            <U>Learning</U> & <U>Ability</U> are paid for <BU>after</BU> the deduction. 
            Learning is priced at the new Act's grade, and can't be increased.
            <br />
            <br />
            <I>e.g. Act 1 has a <B>B</B> Learning and Act 2 burns to a <B>D</B>, both have <B>[3P]</B> Abilities, 21 base PB.
            At a pool of (21P * 3/4) = <B>15</B>P, Act 1 has (<B>15</B>P - [<B>4</B>P (B Learning) + <B>3</B>P (Ability)] = <B>8</B>P left.
            Act 2 has (<B>15</B>P - [<B>2</B>P (D Learning) + <B>3</B>P (Ability)] = <B>10</B>P left.</I>
            <br />
            <br />
            The PCs may <I>create</I> the Acts, but the Narrator usually decides their <U>activation</U>.
            Rule of thumb; <I>Act 1</I> in Earlygame, <I>Act 2</I> when starting Midgame, and <I>Act 3</I> Lategame.
            <br />
            <br />
            Act <B>4</B> is rare, due to game-breaking potential.
            <br />
            Act 4s get <B>4/3</B>rds of the normal Stand Pool, and only appear in the Endgame.
            <br />
            This Act must be achieved through <U>alternate means</U>, other than Learning Burn.
            <br />
            <I>e.g. Echoes, Tusk.</I>
          </p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Other</IU> 💡</h4>
          <p className="mb-0! text-center">
            Cost: <B>Variable</B>
            <br />
            <B>Niche</B> Types that often only apply to one or two Stands, or no prior precedent.
            <br />
            <I>e.g. Range-Irrelevant, Sub-Stands, Combined, Harmful, Shared, Posthumous, Room, Wounds, Beyonds, Requiem, Mass Hysterias, Homebrewed Types.</I>
          </p>
        </li>
      </ul>
      <h3 id="alternative-character-options" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-gr-h2 underline max-md:mt-10 text-center font-medium">Alternative Character Options</h3>
      <p>
        Rather than a Stand, you have <U>another boon</U> to fight on-par with Stand Users. 
        The <B>Source</B> uses the same <I>Stats</I> as Stands, and a <I>Special Ability</I> priced the same way.
        <br />
        <br />
        <B>Learning</B> gains Source-specific burns in place of a Stand User's <U>Adapt</U>.
        <B>Range</B> isn't strictly distance, but remains a non-rollable <U>limit definer</U>.
        <br />
        <br />
        <IU>Alternative User Types</IU> would be a simple exchange of User Pool for its benefits.
        <IU>Multiple Power Sources</IU> draw from the <B>same point pool</B> & <B>ability cap</B>.
        It is recommended that Narrators allow other power types to <U>see</U> Stands, for balance.
        <br />
        <br />
        Alternative User Types are <BI>Freak, Alien, Ghost, Rock Human, & Pillar Man.</BI>
        Alternative Sources are <BI>Hamon, Vampire, Spin, Armed Phenomenon, & Cyborg.</BI>
      </p>
      <h3 id="alternative-user-types" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-gr-h2 font-medium max-md:mt-10 underline text-center">Alternative User Types</h3>
      <ul className="pl-0!">
      <li>
        <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Freak</IU> 😛</h4>
        <p className="mb-0! text-center">
          Cost: <B>1-3 User</B>
          <br />
          Someone with <B>anomalous powers</B> that defy explanation, not tied to a Power Source.
          Traits that are just <I>strange</I> do <U>not</U> need to be paid for, they can be included in a Bio.
          <I>e.g. Bruford's Danse Macab-Hair, Mrs. Robinson's bugs, Diavolo's dual souls.</I>
        </p>
      </li>
      <li>
        <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Ghost</IU> 👻</h4>
        <p className="mb-0! text-center">
          Cost: <B>2 User</B>
          <br />
          A <B>spirit</B> of the dead, tied to the mortal world by an <U>unfulfilled</U> purpose.
          They typically keep whatever injury caused their death as a <BU>mark</BU>.
          Ghosts must follow certain <BU>Rules</BU>.
        </p>
        <ol className="mt-3 list-decimal space-y-1 pl-6 marker:text-fg!">
          <li>Ghosts are on the same level of <I>selective intangibility</I> as Stands.</li>
          <li>Animals and Stand Users can see Ghosts.</li>
          <li>Ghosts cannot be <I>seen</I> by normal people, but can make themselves <BU>heard</BU>.</li>
          <li>If a Ghost's limb <U>unwillingly</U> touches a living thing, it is <I>severed</I> but not lost.</li>
          <li>Normal objects may be <U>manipulated</U> as normal, but not <I>felt</I> by the ghost.</li>
          <li>When any object is destroyed, its previous form becomes a <B>Ghost Object</B>.</li>
          <li>Ghost Objects can be used by Ghosts, and U<I>only affect</I> other <I>non-living</I> spirits.</li>
          <li>Ghosts may <U>only</U> enter a room if let inside, or it is <B>empty</B>.</li>
        </ol>
      </li>
      <li>
        <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Alien</IU> 🛸</h4>
        <p className="mb-0! text-center">
          Cost: <B>2 User</B>
          <br />
          A shapeshifting <B>extraterrestrial</B>, hailing from the Magellanic Clouds and lost on Earth.

          These beings can <BU>Shapeshift</BU> into any non-complex object, of equal or lesser mass.
          Aliens have a <BU>Sensitivity</BU> to <U>high-pitched sounds</U>, and take a Hit on exposure.
          While exposed to sound, the alien's form will be <U>unstable</U>, and change rapidly.

          Aliens may also have access to foreign technologies and weapons based on setting.
          This section is made under the assumption that Mikitaka is <U>not</U> a Stand User.
        </p>
      </li>
      <li>
        <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Rock Human</IU> 🗿</h4>
        <p className="mb-0! text-center">
          Cost: <B>1 User</B>
          <br />
          A counterpart to <I>Homo Sapiens</I>, in tune with nature and attracted to "sacred ground".
          <BU>Rock Form</BU> is used for months-long <U>hibernation</U>, resisting extreme conditions.
          After hibernating, the Rock Human can <I>stay awake</I> for an equal amount of time.

          They all have a <U>mango allergy</U>, and despite being <BU>Silicon-based</BU>, can eat a paleo diet.
          Due to their <B>Incubation</B>, they lack legal identities, prosocial emotions, and childhoods.

          All Rock Organisms can turn parts of their body into a chosen <BU>Material</BU>.
          Rock Animals/Insects are known to <BU>Masquerade</BU> as human-made objects.
          Rock Humans are more sophisticated at this, opting for identity theft and fake jobs.
        </p>
      </li>
      <li>
        <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Pillar Man</IU> 🕺</h4>
        <p className="mb-0! text-center">
          Cost: <B>4 User/4 Stand, Vampire, GM Approval Required</B>
          <br />
          A mesoamerican <B>ultra-vampire</B>, members of the bygone Tribe Of Darkness.
          <br />
          <BU>Higher Being</BU> grants <U>double</U> the organ systems from Range ranks, and superior minds.
          The <B>first</B> <U>User Stat</U> roll has <U>double dice</U>, A Power B/Wit A roll would be <I>14d6</I> in total.
          A Pillar Man that hasn't used a Stone Mask still ages, but lives for <I>thousands</I> of years.
          <BU>Rock Form</BU> can <I>negate</I> instant death from Hamon/Sun exposure, and help hibernate.
          <br />
          <br />
          <U>After</U> using a Stone Mask, a Pillar Man's <I>innate vampirism</I> and <I>hunger</I> increase greatly.
          <BU>Superhuman Body</BU> lets Pillar Men rearrange their bodies or others at will.
          <BU>Absorption</BU> upgrades Blood Sucking, assimilating live victims on <U>any</U> physical contact.
          Functions evolve into <B>Modes</B> based on an <I>element</I>.
          <BU>Vampirification</BU> - Creates <U>Vampires</U> with Learning, all Abilities, and (Ranks * 5) Points.
        </p>
      </li>
      </ul>
      <h3 id="alternative-power-sources" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-gr-h2 font-medium max-md:mt-10 underline text-center">Alternative Power sources</h3>
      <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Hamon Warrior</IU> 🌊</h4>
      <p>
        An ancient breathing technique, Hamon is drawn from the User's vital energy. 
        A Hamon User must maintain a consistent rhythm of breathing to use Hamon.
        <br />
        <br />
        <h5 className="underline italic text-lg">Basic Abilities</h5>
        <BU>Conduction</BU> - Hamon travels very well through <B>liquids and organics</B>, like oil or flesh.
        Hamon can have <I>positive/negative</I> charges, to attract or repel in physics-defying ways.
        Users can also <I>infuse</I> objects with this life energy, acting like a charged battery.
        The effects of infusion depend on the User's <U>Overdrive</U> and <U>Range</U>.
        Hamon <I>disperses</I> over large areas, small points of contact are strongly <I>concentrated</I>.
        <br />
        <br />
        <BU>Sunlight Sendo</BU> (-X Temp Learning) - Tune User's breath to the frequency of <U>sunlight</U>
        Actions against the <BI>undead</BI> get <B>+1 Advantage</B> for each Learning rank burnt.
        Advantage added by Sunlight Sendo can <B>stack with other Advantage</B> to a max of <B>+4</B>.
        <br />
        <br />
        <BU>Hamon Healing</BU> (-X Temp) - <U>Reduces Severity</U> of all applicable Hits on the target.
        The reduction is equal to the Learning burnt. If a Hit is scaled down to 0, it is removed.
        As an <IU>Action</IU>, a Reaction might intervene.
        <br />
        <br />
        <BU>Rhythmic Breathing</BU> (Other) - <B>Regain</B> 1 Temp Learning/Round while breath is focused.
        Situations that <U>disrupt</U> the Hamon Warrior's flow will <B>burn</B> 1 Temp Learning/Round.
        Ranks decreasing to <B>0</B> cuts off <U>all</U> Hamon Abilities (including Stats) until restored.
        <br />
        <br />
        <h5 className="underline italic text-lg">Special Ability - Overdrives</h5>
        <BU>Overdrives</BU> are unique <I>techniques</I> related in some way to <B>vibrations</B> or <B>wavelength</B>.
        This can range anywhere from sound waves, to water molecules, to string theory.
        Overdrives are the equivalent of a Stand Ability, as are all other "Special Abilities".
        <br />
        <br />
        <h5 className="underline italic text-lg">Stats</h5>
        Stats are the <U>vigor</U> of a User's Hamon & Overdrive, applied directly to them.
        <ul className="pl-0!">
          <li><B>Power</B> = The <B>potency</B> of Hamon, User's <U>strength</U>.</li>
          <li><B>Speed</B> = The <B>responsiveness</B> of Hamon's effects, User's <U>agility</U>.</li>
          <li><B>Precision</B> = The <B>exactness</B> of Hamon's output variation, User's <U>control</U>.</li>
          <li><B>Durability</B> = The <B>hardness</B> given to infused objects, User's <U>defense</U>.</li>
          <li><B>Range</B> = The <B>conduction</B> of the Hamon, from flesh-only to steel bars to the intangible.</li>
          <li><B>Learning</B> = <B>Lung capacity</B>. Temporarily burnt when the Basic Abilities are used.</li>
        </ul>
      </p>
      <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Vampire</IU> 🧛</h4>
      <p>
        A former human who came in contact with a <U>Stone Mask</U>, and rejected their humanity.
        Through <I>brain acupuncture</I>, these people have unlocked their <BI>inner potential</BI>.
        <br />
        <br />
        <h5 className="underline italic text-lg">Basic Abilities</h5>
        <BU>Inhuman Body</BU> - Vampiric minds are enhanced to allow extreme <B>self-manipulation</B>.
        The versatility of this ability depends on the bodily systems added via the <I>Range</I> rank.
        Common uses include <I>vein control</I>, <I>Space Ripper Stingy Eyes</I>, and <I>reattaching limbs</I>.
        <br />
        <br />
        <BU>Blood Sucking</BU> (<B>+1/2/3</B> Temp) - Inject veins into a victim, gaining <I>vampiric essence</I>.
        This is the <B>only</B> way Vampires regain Temp Learning, it does <U>not</U> reset automatically.
        Ranks gained depend on the level of harm. <B>1 = Injury, 2 = Lethal, 3 = Mass Casualty</B>.
        <br />
        <br />
        <BU>Regeneration</BU> (<B>-2</B> Temp) - <U>Fully remove</U> an applicable Hit as an <IU>Action</IU>.
        Hamon/Sun Hits are <BU>permanent</BU>, only healed with <B>massive</B> amounts of blood.
        <br />
        <br />
        <BU>Zombification</BU> (-X Temp) - Vampires can turn a Retired lifeform into a <BU>Zombie</BU>.
        Zombies have a Point Pool equal to <B>(Ranks Burnt * 4)</B>, and Retire at <B>0</B>.
        Zombies have a <B>None</B> rank in <IU>Learning</IU>, only gaining ranks when using <U>Blood Sucking</U>.
        These ranks must be used during the act of feeding, or they are lost.
        <br />
        <br />
        <h5 className="underline italic text-lg">Special Ability - Functions</h5>
        <BU>Functions</BU> are a <I>superhuman</I> bodily process, deforming <BI>natural biology</BI> for gimmicks.
        <I>e.g. Dio's Flesh Buds & Freezing, Nukesaku's Dual Faces, Wired Beck's Body Hair</I>
        <br />
        <br />
        <h5 className="underline italic text-lg">Stats</h5>
        The <U>enhanced flesh</U> of the Vampire. Stats apply directly to themselves, as with Hamon.
        <ul className="pl-0!">
          <li><B>Power</B> = The <B>strength</B> of the vampire.</li>
          <li><B>Speed</B> = The <B>reflexes</B> of the vampire.</li>
          <li><B>Durability</B> = The <B>resilience</B> of the vampire.</li>
          <li><B>Precision</B> = The <B>senses</B> of the vampire.</li>
          <li><B>Range</B> = The <B>bodily control</B> of the vampire, number of systems in voluntary command.</li>
          <li><B>Learning</B> = <B>Vampiric essence</B>. Temporarily burnt for Basic Abilities.</li>
        </ul>
      </p>
      <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Spin Master</IU> 💫</h4>
      <p>
        Spin is drawn from the User's <U>life energy</U> as a battery, much like Hamon.
        However, <U>certain objects</U> infused with Spin can <I>maintain</I> the charge indefinitely.
        Unlike Hamon's vibration and wavelength, Spin controls <B>rotation</B> and <B>kinetic energy</B>.
        <h5 className="underline italic text-lg">Special Ability - Devices</h5>
        <BU>Devices</BU> are the <U>tool</U> that the Spin Master relies on, without any Learning costs.
        Devices are specifically <I>tailored</I> to certain uses of the spin to create an <B>Effect</B>.
        <br />
        <br />
        The Device's <B>Effect</B> is an Ability based on <BI>physics</BI> or <BI>pseudoscience</BI>.
        The canon example of a Device's Effect is Wrecking Ball's <I>Sinistral Ataxia</I>.
        <h5 className="underline italic text-lg">Basic Abilities</h5>
        <BU>Rotation</BU> (<B>-1</B> Temp) - Infusing Spin into <I>non-Device, improvised mediums</I>.
        Stats besides Learning <IU>differ</IU> depending on the medium's properties.
        Devices the User didn't make can be used, <U>if they know how it works</U> (cost still applies).
        <br />
        <br />
        <BU>Kinetic Displacement</BU> (<B>-1</B> Temp) - Shifts kinetic force from one area to another.
        For example, punch a wall to hit the person behind it, or shift an injury's location.
        <br />
        <br />
        <BU>Golden Spin</BU> (<B>-X</B> Temp) - Devices harness a <B>mathematical truth</B>, hidden in nature.
        If a <U>replication</U> of it is found, boost a non-Learning <U>Stat</U> equal to ranks burnt, <U>up to A</U>.
        This boost lasts <B>until</B> the Device's energy or the focus being used are <IU>interrupted</IU>.
        <br />
        <br />
        <BU>Super Spin</BU> (<B>-X-1</B> Perm, min. 1) - The <B>perfected form</B> of that Device's Golden Spin.
        It is a unique, complicated technique that allows the device to <B>tap into infinity</B>.
        A discounted Permanent burn is made, but it is <U>only</U> usable during Super Spin.
        If used multiple times, a different Super Spin technique must be made for each variant.
        <br />
        <br />
        <h5 className="underline italic text-lg">Stats</h5>
        Stats (except Learning) are tied to the <BU>Device</BU> or <BU>improvised medium</BU>, not the User.
        <ul className="pl-0!">
          <li><B>Power</B> = The Device's <B>mass</B> and destructiveness.</li>
          <li><B>Speed</B> = The Device's travel time and <B>velocity</B>.</li>
          <li><B>Durability</B> = The Device's <B>sturdiness</B> and level of craftsmanship.</li>
          <li><B>Precision</B> = The Device's <B>maneuverability</B> and control.</li>
          <li><B>Range</B> = The Device's <B>inertia</B> and ability to maintain Spin in unfavorable conditions.</li>
          <li><B>Learning</B> = <B>Vision</B>. Both temporarily and permanently burnt.</li>
        </ul>
      </p>
      <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Armed Phenomenon</IU> ☣️</h4>
      <p>
        A lifeform infected with a <U>Parasite</U>, gaining power in exchange for a <BI>doomed future</BI>.
        <h5 className="underline italic text-lg">Basic Abilities</h5>
        <BU>Sentient Parasite</BU> (<B>-1</B> Temp) - More than just a weapon, they have a <I>mind of their own</I>.
        The Parasite gains User Stats (excluding Luck) with a pool of <B>(Range Ranks * 3)</B>
        A host can use the Parasite's <U>Stats</U> <I>without</I> Learning burn, but loses control doing so.
        <br />
        <br />
        <BU>Instant Regeneration</BU> (<B>-3</B> Temp) - One applicable Hit is <U>instantly healed</U>, not an Action.
        Armed Phenomenon still Retire at 0, but can <I>only</I> die by fire or Hamon, and only at -2.
        Parasite death or extraction <B>will</B> kill the Host as well, without exception.
        <br />
        <br />
        <h5 className="underline italic text-lg">Special Ability - Phenomena</h5>
        A <BU>Phenomenon</BU> is similar to a vampiric Function, biologically based powers.
        Each Phenomenon is added at a specific <B>Stage</B>, which advances with time or plot.
        All Phenomena/Properties are <U>bought in advance at half cost</U> during character creation.
        If the sum is odd, <U>round up</U> for the final cost. <I>e.g. (2 + 3 + 6) = <B>11</B>, 11/2 = 5.5, <B>6 Points</B></I>
        <br />
        <br />
        <BU>Stage 1</BU> - The Parasite <U>awakens</U>. The Host <I>unlocks</I> Phenomenon #1, but appears normal.
        <br />
        <br />
        <BU>Stage 2</BU> - The Parasite <U>matures</U>. Phenomenon #2 is added, and a <B>Morph</B> form is made.
        This transformation improves The Host's body and stats, but also <B>possesses</B> them.
        A condition is needed to <U>activate</U> the Morph, to use all post-Stage 1 Phenomena/Stats.
        The canon example of a <U>Morph Property</U> is Ikuro's <I>Armored Body</I>.
        <br />
        <br />
        <BU>Stage 3</BU> - The Parasite & Host <U>merge</U>. The Morph is now <I>permanent</I>, no on/off switch.
        Phenomenon #3 emerges. The Host is <B>synchronized</B> and <IU>Sentient Parasite</IU> has no cost.
        <br />
        <br />
        <BU>Stage 4</BU> - The Parasite is at <U>critical level</U>. It will soon reproduce, and The Host <B>will die</B>.
        What happens during this depends on the Parasite's species, and is <U>unknown</U>.
        <h5 className="underline italic text-lg">Stats</h5>
        The <U>enhanced form</U> of the Host. The first four stats are only accessible when <U>morphed</U>.
        <ul className="pl-0!">
          <li><B>Power</B> = The Host's <B>strength</B> when transformed.</li>
          <li><B>Speed</B> = The Host's <B>agility</B> when transformed.</li>
          <li><B>Durability</B> = The Host's <B>endurance</B> when transformed.</li>
          <li><B>Precision</B> = The Host's <B>accuracy</B> when transformed.</li>
          <li><B>Range</B> = The parasite's <B>evolution</B>. Used for their point buy.</li>
          <li><B>Learning</B> = The parasite's <B>adaptability</B>. Burnt for instant regeneration and adaptation.</li>
        </ul>
      </p>
      <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Cyborg</IU> 🤖</h4>
      <p>
        A mechanized being, surpassing their limits with the power of science.
        <h5 className="underline italic text-lg">Special Ability - Upgrades</h5>
        An <BU>Upgrade</BU> is an enhancement, adding a <B>tool</B> or <B>property</B> to the Cyborg frame.
        A Cyborg starts with <U>two</U> Base Upgrades, each worth up to <B>3</B> Points.
        Cyborgs can have up to <U>five</U> total Upgrades, including Experimental Upgrades.
        <h5 className="underline italic text-lg">Basic Abilities</h5>
        <BU>Experiment</BU> (<B>-3</B> Temp) <B>Permanently add</B> a new <U>Upgrade</U> to the Cyborg's arsenal.
        The <I>maximum extent</I> of an Experimental Upgrade is decided by the Cyborg's Range.
        <U>Retirement</U> will permanently <B>break</B> one Experimental Upgrade of the Cyborg's choice.
        <U>Death</U> will <B>break</B> all Experimental Upgrades, but not Base Upgrades.
        <br />
        <br />
        <BU>Tweak</BU> (<B>-2</B> Temp) - <B>Modify</B> an existing <IU>Upgrade</IU>, increasing its point value by <B>+1</B>.
        <IU>Tweaks</IU> can be burnt twice at once, to increase point value by <B>+2</B>.
        Any given Upgrade can have a maximum point value of <B>3</B>.
        If an Upgrade is <I>already</I> at 3 points, <IU>Tweak</IU> can modify it into a <U>different</U> 3-point ability.
        <br />
        <br />
        <BU>Rebuild</BU> (<B>-X</B> Perm) - When a Cyborg <U>dies</U>, they can be <B>restored</B> better than ever.
        For each permanent rank spent, add one <BU>Experiment</BU> or two <BU>Tweaks</BU>.
        For each rank spent <I>past the first</I>, gain <B>one point</B> to increase a non-Learning Stat.
        <h5 className="underline italic text-lg">Stats</h5>
        The <U>improved prowess</U> of the Cyborg. Applied directly to the User's mechanical body.
        <ul className="pl-0!">
          <li><B>Power</B> = The <B>strength</B> of the Cyborg frame.</li>
          <li><B>Speed</B> = The <B>reflexes</B> of the Cyborg frame.</li>
          <li><B>Durability</B> = The <B>reinforcement</B> of the Cyborg frame.</li>
          <li><B>Precision</B> = The Cyborg frame's <B>accuracy</B> and <B>senses</B>.</li>
          <li><B>Range</B> = How <B>advanced</B> the Cyborg's Experimental Upgrades are.</li>
          <li><B>Learning</B> = <B>Resources</B>. How quickly a Cyborg can <B>surpass their limits.</B></li>
        </ul>
      </p>
      <h3 id="alternative-source-range-stats" className="mt-12 scroll-mt-4 border-t border-fg/18 pt-4 text-gr-h2 font-medium max-md:mt-10 underline text-center">Alternative Source Range Stats</h3>
      <ul className="pl-0!">
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Hamon</IU></h4>
          <p>Range sets the <B>limits</B> of the Hamon Warrior's <U>conduction</U>.
            This affects what mediums can <IU>hold a charge</IU> of their Hamon, not just stop or pass.
            Matter <B>above Rank C</B> also requires a specialized <B>Overdrive</B> to be used as a medium.
            Regular Hamon cannot interact with B/A/∞ Ranked materials.
          </p>
          <ul className={rankTableWide} aria-label="Hamon range ranks">
            <li><B>Ø</B><span>Self only</span></li>
            <li><B>E</B><span>Organic matter <I>(Corpses, skin, fresh food, oil, herbal medicine, saliva, bacteria)</I></span></li>
            <li><B>D</B><span>Conductive/liquid matter <I>(Carbon, wires, water, gas, McDonald's "meat")</I></span></li>
            <li><B>C</B><span>Inorganic/solid matter <I>(Stone, glass, steel, paper)</I></span></li>
            <li><B>B</B><span>Abstract matter <I>(Light, sound, radio waves, plasma, data)</I></span></li>
            <li><B>A</B><span>Esoteric matter <I>(Dark matter, gravitons, Higgs-Boson, supercooled)</I></span></li>
            <li><B>∞</B><span>Insulated or anti-organic materials <I>(Rubber, lead, mustard gas, nuclear waste)</I></span></li>
          </ul>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Vampire</IU></h4>
          <p>Each rank in Range <B>adds one organ system</B> the Vampire <U>controls</U> beyond Circulatory.
            A vampire must have control of each section that involves their Function(s).
            The <U>optional organ systems</U> are; 
            <B>Muscular</B> <I>(voluntary & reflex)</I>
            <B>Skeletal</B> <I>(bones & teeth)</I>
            <B>Nervous</B> <I>(sensory & autonomic)</I>
            <B>Immune</B> <I>(white blood cells & lymphatics)</I>
            <B>Endocrine</B> <I>(various hormones)</I>
            <B>Integumentary</B> <I>(skin, nails, hair, intracellular matrix)</I>
            <B>Respiratory-Spinal</B> <I>(gas exchange & pH)</I>
            <B>Digestive-Renal</B> <I>(food & fluid processing)</I>
            </p>
          <ul className={rankTableWide} aria-label="Vampire range ranks">
            <li><B>Ø</B><span>No special bodily control</span></li>
            <li><B>E</B><span>Circulatory System only</span></li>
            <li><B>D</B><span>1 Optional Systems total</span></li>
            <li><B>C</B><span>2 Optional Systems total</span></li>
            <li><B>B</B><span>3 Optional Systems total</span></li>
            <li><B>A</B><span>4 Optional Systems total</span></li>
            <li><B>∞</B><span>Every single cell.</span></li>
          </ul>
          <p><B><U>Doubled for Pillar Men</U> (0/2/4/6/8/Infinite)</B></p>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Spin</IU></h4>
          <p>
            Range determines what level of <B>resistance</B> the Device will <U>maintain perpetual energy</U>.
            Against forces above its rank, it'll <I>succumb to entropy</I> alone, needing <IU>sustained</IU> Spin.
            As a non-Learning Stat, Golden Spin can be used to increase Range as well.
            <br />
            <br />
            This is <I>separate</I> from Power, which decides how much energy there is.
            <U>High-power low-range</U> Devices may smash like dynamite, but fizzle away on their own.
            <U>Low-power high-range</U> Devices could be a single needle escaping a black hole.
          </p>
          <ul className={rankTableWide} aria-label="Spin range ranks">
            <li><B>Ø</B><span>Can only be self-maintained in a vacuum.</span></li>
            <li><B>E</B><span>Benign barriers (normal atmospheric pressure, lunar pull, humidity)</span></li>
            <li><B>D</B><span>External variables (Loud winds, small impacts, own weight)</span></li>
            <li><B>C</B><span>Environmental barriers (Planet's gravity, deep sea pressure, terminal velocity limits)</span></li>
            <li><B>B</B><span>Molecular variables (Hardness, chemical bonds, melting point, electromagnetism)</span></li>
            <li><B>A</B><span>Universal barriers (Event horizons, thermodynamics, fundamental forces)</span></li>
            <li><B>∞</B><span>Metaphysical forces (Space, time, dimensions, fate)</span></li>
          </ul>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Armed Phenomenon</IU></h4>
          <p>
            Range ranks add to the <B>sapience</B> of the Parasite, deciding how high a <U>Point Buy</U> it gets.
            It can be divided among the Parasite's User Stats as desired.
            Higher Parasite stats may prove a detriment, as they increase its <I>influence</I>.
            It could also be a boon, covering the User's weak points or adding to their strengths.
          </p>
          <ul className={rankTable} aria-label="Armed Phenomenon range ranks">
            <li><B>Ø</B><span>0 Points</span><span><I>Germ-like</I></span></li>
            <li><B>E</B><span>3 Points</span><span><I>Low animal</I> (Koala)</span></li>
            <li><B>D</B><span>6 Points</span><span><I>High animal</I> (Crow)</span></li>
            <li><B>C</B><span>9 Points</span><span><I>Human</I> (Dull)</span></li>
            <li><B>B</B><span>12 Points</span><span><I>Human</I> (Average)</span></li>
            <li><B>A</B><span>15 Points</span><span><I>Human</I> (Bright)</span></li>
            <li><B>∞</B><span>21 Points</span><span><I>Higher Being (add Pillar Man first-stat double roll)</I></span></li>
          </ul>
        </li>
        <li>
          <h4 className="mt-5 scroll-mt-24 font-normal text-xl text-center"><IU>Cyborg</IU></h4>
          <p>
            Determines the <B>sophistication</B> of the Cyborg's mechanical frame.
            This is the <U>point value</U> any given <U>Experimental Upgrade</U> can start at.
          </p>
          <ul className={rankTable} aria-label="Cyborg range ranks">
            <li><B>Ø</B><span>Hack Job</span><span>(&lt;-1 Points. Retirement forces a new Upgrade instead of breaking one.)</span></li>
            <li><B>E</B><span>Junk</span><span>(-1 Point, actively a detriment to the Cyborg.)</span></li>
            <li><B>D</B><span>Bootleg</span><span>(0 Points, has a major trade-off.)</span></li>
            <li><B>C</B><span>Aftermarket</span><span>(1 Point, serves a basic function well.)</span></li>
            <li><B>B</B><span>State-Of-The-Art</span><span>(2 Points, can do something normal technology can't.)</span></li>
            <li><B>A</B><span>Black Market</span><span>(3 Points, top of the line performance or versatility.)</span></li>
            <li><B>∞</B><span>Bleeding Edge</span><span>(4 Points. Upgrades can be worth up to 5 Points.)</span></li>
          </ul>
        </li>
      </ul>
          </div>
      </div>
    </main>
    </>
  );
}
