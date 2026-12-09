import type { Route } from "./+types/home";
import { pageMeta } from "../seo";
import { B, BI, BIU, BU, I, IU, U } from "../components/Text";

export function meta({}: Route.MetaArgs) {
  return pageMeta({
    title: "Resources | BAD6 JoJo Tabletop RPG",
    description:
      "Sheets, links, and reference material for Bizarre Adventures D6 (BAD6), a JoJo's Bizarre Adventure tabletop RPG.",
    path: "/resources",
  });
}

export default function Resources() {
  return (
    <main className="mx-auto flex w-full flex-1 flex-col bg-bg pb-8 leading-[1.7] md:w-gr-big [&_a]:font-[650] [&_a]:text-link-blue [&_a]:decoration-[0.1em] [&_a]:underline-offset-[0.18em] [&_a:hover]:bg-bg-hl/72 [&_a:hover]:text-link-blue [&_a:hover]:outline-2 [&_a:hover]:outline-fg/45 [&_a:hover]:outline-offset-2 [&_a:focus-visible]:bg-bg-hl/72 [&_a:focus-visible]:text-link-blue [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-fg/45 [&_a:focus-visible]:outline-offset-2 [&_p]:mb-5 [&_p]:whitespace-pre-line [&_li::marker]:text-brand [&_ul]:mb-6 [&_ul]:grid [&_ul]:gap-2 [&_ul]:pl-5">
      <div className="w-full bg-bg-pink px-4 py-5 sm:py-6 md:px-[9%]">
        <h2 className="text-gr-h1">Resources</h2>
      </div>
      <div className="page-content mx-auto flex w-full flex-col gap-10 px-4 pt-8 md:px-[9%]">

        <div className="grid grid-cols-1 gap-6">
          <section id="example-user" className="content-panel min-w-0 overflow-hidden rounded-[0.875rem] border border-fg/14 bg-bg-lt/58">
          <h3 className="border-b border-fg/12 bg-bg-hl/55 px-5 py-4 text-xl font-[650] tracking-[-0.01em] underline text-center">Example User</h3>
          <div className="p-5 max-md:p-4 [&_h3]:my-2 [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-bold [&_h3:first-child]:mt-0">
          <h4 className="italic text-lg font-bold">Bio & Info Tab</h4>
      <p>
        Name: <B>Wendell Sanders</B>
        <br />
        <I>Bio: An overweight shut-in, Wendell was living the Otaku lifestyle, watching time slip before his eyes.
        Day after day, another day in a year full of days. As he would shitpost day-in and day-out, provoking strangers on the internet,
        the line between genuine sentiment and irony blurred for him.
        <br />
        Eventually, Wendell decided that life wasn't worth living,
        and stabbed himself with an arrow. This happened to be <u>The</u> Arrow, however, and rather than dying, Wendell gained a Stand of his own.
        Renewed by this opportunity, Wendell travels the globe in search of himself. He currently roams around, searching for "islamic terries" to kill.
        He may be trigger happy, but his watchful eye never rests.
        <br />
        Prized possessions: Laptop, Fancy Coat, Katana</I>
      </p>
      <ul className="pl-0!">
        <li>Hit Limit: <B>2/2</B></li>
        <li>Body: <B>B</B> (4d6) <I>[4 Points]</I></li>
        <li>Wit: <B>D</B> (2d6) <I>[2 Points]</I></li>
        <li>Reason: <B>C</B> (3d6) <I>[3 Points]</I></li>
        <li>Menacing: <B>A</B> (5d6) <I>[5 Points]</I></li>
        <li>Pluck: <B>E</B> (1d6) <I>[1 Point]</I></li>
        <li>Luck: <B>D</B> (2 Ranks) <I>[2 Points]</I></li>
      </ul>
      <h4 className="italic text-lg font-bold">Attributes Tab</h4>
      <ul className="pl-0!">
        <li>Hit Limit: [2]/[2]</li>
        <li>Body: [4]</li>
        <li>Wit: [2]</li>
        <li>Reason: [3]</li>
        <li>Menacing: [5]</li>
        <li>Pluck: [1]</li>
        <li>Luck: [2]/[2]</li>
      </ul>
          </div>
          </section>

          <section id="example-stand" className="content-panel min-w-0 overflow-hidden rounded-[0.875rem] border border-fg/14 bg-bg-lt/58">
      <h3 className="border-b border-fg/12 bg-bg-hl/55 px-5 py-4 text-xl font-[650] tracking-[-0.01em] underline text-center">Example Stand</h3>
      <div className="p-5 max-md:p-4 [&_h3]:my-2 [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-bold [&_h3:first-child]:mt-0 [&>a]:-mt-2 [&>a]:inline-block">
      <h4 className="italic text-lg font-bold">Bio & Info Tab</h4>
      <p>
        <U>Stand Name:</U> <BI>「Power Of Wings」</BI>
        <br />
        <U>Ability:</U> <BI>「On The Chainwax」</BI> - This Stand has the ability to lower the efficiency of anything it hits. This causes the same amount of energy to output less. So a car under this effect would go 40 miles an hour, when it would normally go at 60. A person&apos;s blood pressure would drop to dangerous levels, reducing blood flow to the brain. An electrical cord would transfer less energy, causing electronics to shut off. An enemy&apos;s punch would be less efficient, making it unable to destroy a wall it could normally crush. <I>[4 Points]</I>
        <br />
        <U>Design:</U> <I>「Power Of Wings」</I> takes a humanoid form, with golden chain watches weighing it down. Its body surface is shredded, making a pattern of flappy gills on its limbs. The back has a large crank on it, the end of which is connected to a smaller crank, and that one connected to an even smaller crank, and that one connected to a tiny crank. It wears a tie on its neck, with a suitcase tied to its end.
        <br />
        <U>Type:</U> <I>Close-Range Melee [Natural Humanoid]</I>
      </p>
      <ul className="pl-0!">
        <li>Power: <B>A</B> (5d6) <I>[5 Points]</I></li>
        <li>Speed: <B>D</B> (2d6) <I>[2 Points]</I></li>
        <li>Range: <B>D</B> (2 Ranks) <I>[2 Points]</I></li>
        <li>Precision: <B>E</B> (1d6) <I>[1 Points]</I></li>
        <li>Durability: <B>C</B> (3d6) <I>[3 Points]</I></li>
        <li>Learning: <B>B</B> (4 Ranks) <I>[4 Points]</I></li>
      </ul>
      <p><I>Property: Bouncy</I> - The Stand is remarkably similar to stretchy rubber. When hitting a surface, it will spring back by a certain distance with controlled momentum. <I>[2 Points]</I></p>
      <h4 className="italic text-lg font-bold">Attributes Tab</h4>
      <ul className="pl-0!">
        <li>LearningRanks: [4]/[4]</li>
        <li>RangeInMeters: [8]</li>
        <li>RangeRanks: [2]/[2]</li>
        <li>Power: [5]</li>
        <li>Speed: [2]</li>
        <li>Precision: [1]</li>
        <li>Durability: [3]</li>
      </ul>
      <a href="https://www.youtube.com/watch?v=tW5FP5bhvGI" className="underline" target="_blank" rel="noopener noreferrer">Wendell Reference</a>
          </div>
          </section>
        </div>

        <section id="additional-links" className="scroll-mt-24">
      <h3 className="border-t border-fg/18 pt-4 text-xl font-[650] tracking-[-0.01em] underline text-center">Additional Links</h3>
      <div className="grid grid-cols-1 gap-4">
      <section className="content-panel rounded-[0.875rem] border border-fg/14 bg-bg-lt/58 p-5 max-md:p-4 [&_h3]:mt-0">
      <h4 className="italic text-lg underline mt-0">For Character Sheets</h4>
      <ul className="pl-0!">
        <li><a href="https://foundryvtt.com/packages/bizarre-adventures-d6" className="underline" target="_blank" rel="noopener noreferrer">TheMexicutioner's BAD6 Foundry Module</a></li>
        <li><BU>Roll20</BU> <a href="https://docs.google.com/document/d/1cxNqBL1qF5_52NtNuxSaBL8cpJpsVhko0jqGyMPCVjI/view" className="underline" target="_blank" rel="noopener noreferrer">Macros</a>
        , sheet in <a href="https://pastebin.com/yQW4XTgt" className="underline" target="_blank" rel="noopener noreferrer">HTML</a> and <a href="https://pastebin.com/GWzTcUFW" className="underline" target="_blank" rel="noopener noreferrer">CSS</a> parts (use both, may need Legacy Sanitization)</li>
        <li><a href="https://drive.google.com/file/d/1BJPijg-zzR3QeQHBig4c8_-RtaCgXWS3/view?usp=sharing" className="underline" target="_blank" rel="noopener noreferrer">Footsoldier51's Fillable PDF BAD6 Sheets </a></li>
        <li><a href="https://docs.google.com/spreadsheets/d/14KSh2OI6QcOm9B1KQXAmW1mbRSOp-uhnuezUZT38FKo/edit#gid=92064862" className="underline" target="_blank" rel="noopener noreferrer">Kyoto Grand's Sheet Template</a> + <a href="https://pastebin.com/SPq5PSbf" className="underline" target="_blank" rel="noopener noreferrer">Text Sheet</a> + <a href="https://drive.google.com/drive/folders/1qgpGJxO7GWf6WjX85Rt1yo-I0EzA8bqj" className="underline" target="_blank" rel="noopener noreferrer">Araki's Character Profile</a></li>
      </ul>
      </section>
      <section className="content-panel rounded-[0.875rem] border border-fg/14 bg-bg-lt/58 p-5 max-md:p-4 [&_h3]:mt-0">
      <h4 className="italic text-lg underline mt-0">For Making Tokens</h4>
      <ul className="pl-0!">
        <li>
          <a href="https://www.rptools.net/toolbox/token-tool/" className="underline" target="_blank" rel="noopener noreferrer">TokenTool </a>
          (For placing borders on the images)
        </li>
        <li>
          <a href="http://29691o.rgr.jp/jojo/jojoface1100.swf" className="underline" target="_blank" rel="noopener noreferrer">JoJo Face Maker v1.1</a>
          (Open With
          <a href="https://drive.google.com/file/d/11vlfpopzkz8JQUvLly8ez0wpUq-zT4vW/view?usp=share_link" className="underline" target="_blank" rel="noopener noreferrer">Flash Player Projector</a>)
        </li>
        <li><a href="https://picrew.me/en/secret_image_maker/oMFMJLK7N8bd7Myl" className="underline" target="_blank" rel="noopener noreferrer">JoJo Picrew Face Maker</a></li>
        <li>
          <a href="https://drive.google.com/file/d/1ieA96lPYrikwiwhFy3PiK4Rphz2z1rL5/view" className="underline" target="_blank" rel="noopener noreferrer">Fire Emblem Portrait Maker</a>
           (For a different style of sprites)
        </li>
      </ul>
      </section>
      <section className="content-panel rounded-[0.875rem] border border-fg/14 bg-bg-lt/58 p-5 max-md:p-4 [&_h3]:mt-0">
      <h4 className="italic text-lg underline mt-0">For making Maps</h4>
      <ul className="pl-0!">
        <li>
          <a href="https://www.mapeditor.org/" className="underline" target="_blank" rel="noopener noreferrer">Tiled</a>
           (Map creator, set Tile Size Width and Height to 70x70 for easy Roll20 scaling)
        </li>
        <li>
          <a href="https://drive.google.com/file/d/1Hrpa8dF8HUQDIoeOvDo2JHRj0RX6RjDe/view?usp=sharing" className="underline" target="_blank" rel="noopener noreferrer">Gib's' 70x70 Tileset Dump</a>
           (Resized for Roll20, updated 1/7/25)
        </li>
        <li>
          <a href="https://drive.google.com/open?id=1ZEqRnKQrGTA1x0r8koOMwQTEw_-HhSk2" className="underline" target="_blank" rel="noopener noreferrer">Gib's Map Pack</a>
           (Old set of maps made with the power of tileset bootlegging)
        </li>
      </ul>
      </section>
      <section className="content-panel rounded-[0.875rem] border border-fg/14 bg-bg-lt/58 p-5 max-md:p-4 [&_h3]:mt-0">
      <h4 className="italic text-lg underline mt-0">For creating Graphics</h4>
      <ul className="pl-0!">
        <li>
          <a href="https://spooky-ghostwriter.tumblr.com/jojo/standmaker" className="underline" target="_blank" rel="noopener noreferrer">Stand Graph Creator</a>
           (The cool spinny Stat Wheel)
        </li>
        <li>
          <a href="https://www.gjtorikian.com/Earthbound-Battle-Backgrounds-JS/" className="underline" target="_blank" rel="noopener noreferrer">Earthbound Background Generator</a>
           (Empty space filler, View Image makes still png)
        </li>
        <li>
          <a href="https://waifu2x.booru.pics/" className="underline" target="_blank" rel="noopener noreferrer">Waifu2X.booru</a>
           (For upscaling small images like said .png)
        </li>
        <li>
          <a href="https://www.remove.bg/" className="underline" target="_blank" rel="noopener noreferrer">remove.bg</a>
           (Background remover for props)
        </li>
      </ul>
      </section>
      <section className="content-panel rounded-[0.875rem] border border-fg/14 bg-bg-lt/58 p-5 max-md:p-4 [&_h3]:mt-0">
      <h4 className="italic text-lg underline mt-0">For sharing Music</h4>
      <ul className="pl-0!">
        <li>
          <a href="https://www.watch2gether.com/?lang=en" className="underline" target="_blank" rel="noopener noreferrer">Watch2Gether </a>
          (Youtube streaming chat room)
        </li>
        <li>
          <a href="https://www.youtube.com/channel/UCzHvH5HjsZ0_flepIs2wHzQ/playlists?view=50&shelf_id=1" className="underline">Gib's Roll20 Playlists</a>
          (Extended music sorted by mood)
        </li>
      </ul>
      </section>
      <section className="content-panel rounded-[0.875rem] border border-fg/14 bg-bg-lt/58 p-5 max-md:p-4 [&_h3]:mt-0">
      <h4 className="italic text-lg underline mt-0">For writing/other</h4>
      <ul className="pl-0!">
        <li><a href="https://jojowiki.com/" className="underline" target="_blank" rel="noopener noreferrer">JoJoWiki</a> + <a href="https://drive.google.com/file/d/1xbYYSvLYmyKGw4XJAv8gFRuzN_5vWIeT/view?usp=sharing" className="underline" target="_blank" rel="noopener noreferrer">Manga in Theory and Practice</a></li>
        <li><a href="https://jojotier.tumblr.com/post/174168747643/sams-guide-to-making-batshit-crazy" className="underline" target="_blank" rel="noopener noreferrer">Guide to Batshit Crazy Fan Stands</a> + <a href="https://docs.google.com/document/d/1mWPWwLNJfGN-IgMShFgdmuV9L6P5YRk6cJCu8yLS_gM/View" className="underline" target="_blank" rel="noopener noreferrer">Making JoJo Fights JoJo EX</a> + <a href="https://stand-stand.tumblr.com/" className="underline" target="_blank" rel="noopener noreferrer">Stand-Stand</a></li>
        <li><a href="https://www.reddit.com/r/TabletopCrusaders/" className="underline" target="_blank" rel="noopener noreferrer">r/TabletopCrusaders</a> + <a href="https://www.reddit.com/r/StardustCrusaders/comments/44emrn/jojos_bizarre_loteria_13/czpttvg/?context=3" className="underline" target="_blank" rel="noopener noreferrer">SB's Design Analysis </a></li>
      </ul>
      </section>
      </div>
        </section>
      <p>
        Created by Gibbous
        Based on the Bizarre Adventures D10/D100 systems and Wushu
        <br />
        <I>"Special thanks to my playtesting group and /r/TabletopCrusaders"</I>
      </p>
      </div>
    </main>
  );
}
