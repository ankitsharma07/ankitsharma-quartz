import { ComponentChildren } from "preact"

/**
 * Line drawings shown under the page title. Everything is drawn on a 720x150
 * canvas with the ground at y=126, using three colours:
 *   (default)  ink outline
 *   .accent    terracotta outline, one element per scene
 *   .stone     solid grey fill
 *   .paper     ink outline filled with the page background, to hide what is behind
 *
 * Pick one per page with `illustration: <name>` in the frontmatter,
 * or hide it with `illustration: false`. Run `npm run illustrations` to see them all.
 */

const Birds = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 14q6-7 11 0q6-7 12-1" />
    <path d="M28 2q5-5 9 0q4-5 9-1" />
  </g>
)

const Sun = ({ x, y }: { x: number; y: number }) => (
  <g class="accent" transform={`translate(${x} ${y})`}>
    <path d="M0-15C9-15 15-8 15 0S8 15 0 15S-15 9-15 0S-8-15 0-15Z" />
    <path d="M1-32L0-23M23-23l-6 6M33 1l-9-1M22 23l-5-5M-22 23l5-5M-33 0l9 1M-23-23l6 6" />
  </g>
)

const elevenStems = [30, 34, 31, 40, 44, 41, 50, 55, 52, 62, 74]

export const scenes = {
  hills: (
    <>
      <path d="M4 126C44 124 60 120 80 106S114 88 128 88S156 99 172 110S216 124 262 125S330 125 370 126S470 124 520 124S570 108 590 101S632 108 648 116S690 125 716 125" />
      <circle class="stone" cx="126" cy="88" r="8.5" />
      <circle class="stone" cx="597" cy="100" r="7" />
      <Sun x={360} y={56} />
      <Birds x={520} y={34} />
    </>
  ),

  // hello world: first light over the water
  sunrise: (
    <>
      <path class="accent" d="M322 104C322 82 339 66 360 66S398 83 398 104" />
      <path class="accent" d="M361 40l-1 13M314 60l9 9M406 60l-9 9M292 95l13 2M428 95l-13 2" />
      <path d="M4 105C120 103 200 106 320 104S560 106 716 104" />
      <path d="M296 116q16-3 32 0t32 0t32 0t32 0M326 128q12-3 24 0t24 0t20 0" />
      <path d="M96 104l8-12h34l10 12M118 92V62l20 26h-20" />
      <Birds x={540} y={44} />
    </>
  ),

  // depth first search: one branch followed all the way down
  tree: (
    <>
      <path d="M4 127C120 125 240 128 360 126S600 125 716 127" />
      <path d="M360 24L268 56M360 24L452 56M268 56L222 88M452 56L410 88M452 56L498 88M314 88L346 114" />
      <path class="accent" d="M360 24L268 56L314 88L286 114" />
      <circle class="paper" cx="360" cy="24" r="8" />
      <circle class="paper" cx="268" cy="56" r="8" />
      <circle class="paper" cx="314" cy="88" r="8" />
      <circle class="stone" cx="452" cy="56" r="8" />
      <circle class="stone" cx="222" cy="88" r="7" />
      <circle class="stone" cx="410" cy="88" r="7" />
      <circle class="stone" cx="498" cy="88" r="7" />
      <circle class="stone" cx="346" cy="114" r="6" />
      <circle class="accent solid" cx="286" cy="114" r="6" />
      <Birds x={580} y={40} />
    </>
  ),

  // einsum: a row meets a column and leaves a single number
  matrices: (
    <>
      <path d="M212 32h-10v76h10M296 32h10v76h-10M350 32h-10v76h10M434 32h10v76h-10M514 32h-10v76h10M598 32h10v76h-10" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <>
            {row !== 0 && <circle class="stone" cx={228 + col * 26} cy={46 + row * 24} r="5" />}
            {col !== 1 && <circle class="stone" cx={366 + col * 26} cy={46 + row * 24} r="5" />}
            {(row !== 0 || col !== 1) && (
              <circle class="stone" cx={530 + col * 26} cy={46 + row * 24} r="5" />
            )}
          </>
        )),
      )}
      <path class="accent" d="M226 46h56M392 44v52" />
      <circle class="accent solid" cx="556" cy="46" r="5.5" />
      <path d="M466 65q8-2 16 0M466 75q8 2 16 0" />
      <path d="M4 126C70 124 120 128 190 126S560 124 716 126" />
      <path d="M116 60H76l22 20L76 100h40" />
    </>
  ),

  // liquid glass: the horizon bends as it passes behind a lens
  glass: (
    <>
      <path d="M4 92C60 90 90 70 126 70S190 92 236 92M484 92C530 92 556 78 590 78S650 92 716 91" />
      <rect x="236" y="54" width="248" height="68" rx="34" />
      <path class="accent" d="M240 98C286 104 312 70 356 70S430 106 480 98" />
      <path d="M262 68q10-5 24-5M298 62h8" />
      <circle class="stone" cx="126" cy="70" r="8" />
      <circle cx="544" cy="44" r="12" />
      <path d="M537 41q2-5 7-5" />
      <circle cx="574" cy="28" r="6" />
    </>
  ),

  // finding good papers: a telescope on a hill
  telescope: (
    <>
      <path d="M4 126C60 125 110 122 150 108S214 92 240 94S310 118 360 123S560 127 716 125" />
      <path d="M232 60L214 94M232 60L236 94M232 60L256 98" />
      <path class="paper" d="M196 66L270 32l8 17L204 82Z" />
      <path class="paper" d="M270 28l12-5l12 26l-12 5Z" />
      <path d="M196 69l-10 4l4 9l10-4" />
      <path class="accent" d="M470 26l3 11l11 3l-11 3l-3 11l-3-11l-11-3l11-3Z" />
      <circle class="stone" cx="380" cy="34" r="3" />
      <circle class="stone" cx="424" cy="66" r="3.5" />
      <circle class="stone" cx="530" cy="62" r="3" />
      <circle class="stone" cx="566" cy="28" r="4" />
      <circle class="stone" cx="622" cy="56" r="3" />
      <circle class="stone" cx="340" cy="60" r="2.5" />
    </>
  ),

  // social: birds on a wire
  wire: (
    <>
      <path d="M4 127C140 125 300 128 440 126S640 125 716 127" />
      <path d="M96 126V34M76 44h40M624 126V34M604 44h40" />
      <path d="M4 58Q50 60 80 44Q360 104 608 44Q660 62 716 58" />
      {[
        [250, 70, "stone"],
        [286, 73, "stone"],
        [366, 74, "accent solid"],
        [452, 70, "stone"],
      ].map(([x, y, colour]) => (
        <g transform={`translate(${x} ${y})`}>
          <path class={colour as string} d="M-11-2C-8-14 0-20 7-18S12-6 4-1S-6 0-18 8Z" />
          <path d="M9-16l7 3l-7 1" />
        </g>
      ))}
    </>
  ),

  // offline maps: a dotted route to a pin
  map: (
    <>
      <path d="M4 126C70 124 100 110 150 106S250 126 320 125S470 98 540 100S660 124 716 125" />
      <path class="dashed" d="M150 94C210 40 270 104 340 92S450 40 530 84" />
      <circle class="stone" cx="150" cy="105" r="8" />
      <path
        class="accent"
        d="M540 98C526 78 520 70 520 60A20 20 0 0 1 560 60C560 70 554 78 540 98Z"
      />
      <circle class="accent" cx="540" cy="60" r="7" />
      <Birds x={250} y={26} />
    </>
  ),

  // coding agents and CUDA: the horizon wired into a chip
  chip: (
    <>
      <path d="M4 126C60 125 90 104 130 98S200 80 236 80H310M410 80H480C520 80 540 104 580 112S660 126 716 125" />
      <path d="M310 58H270L252 40H226M310 102H280L264 118H240M410 58H450L468 40H496M410 102H440L456 118H482" />
      <path d="M338 30V18M360 30V18M382 30V18M338 130v12M360 130v12M382 130v12" />
      <rect x="310" y="30" width="100" height="100" rx="9" />
      <rect class="accent" x="336" y="56" width="48" height="48" rx="5" />
      <path class="accent" d="M349 72l8 8l-8 8M363 89h9" />
      <circle class="stone" cx="222" cy="40" r="5" />
      <circle class="stone" cx="236" cy="118" r="5" />
      <circle class="stone" cx="500" cy="40" r="5" />
      <circle class="stone" cx="486" cy="118" r="5" />
    </>
  ),

  // eleven years of WWDC: eleven stems, the newest in bloom
  garden: (
    <>
      <path d="M4 126C100 124 220 128 360 126S600 124 716 126" />
      {elevenStems.map((height, i) => {
        const x = 160 + i * 40
        const top = 126 - height
        const lean = i % 2 ? 4 : -4
        const last = i === elevenStems.length - 1
        return (
          <>
            <path d={`M${x} 126Q${x + lean} ${126 - height / 2} ${x} ${top}`} />
            <path d={`M${x + lean / 2} 110q${lean * 2}-2 ${lean * 3}-10`} />
            {last ? <Sun x={x} y={top - 15} /> : <circle class="stone" cx={x} cy={top} r="6" />}
          </>
        )
      })}
    </>
  ),

  // rebuilding my corner of the web: a small house at the end of summer
  house: (
    <>
      <path class="paper" d="M322 125V78h84v47" />
      <path d="M4 126C70 125 110 112 160 110S260 125 330 125S560 127 716 125" />
      <path d="M308 86L364 44L420 86M388 62V46h10v24" />
      <path d="M340 125V98h18v27" />
      <path class="accent" d="M374 90h18v16h-18ZM383 90v16M374 98h18" />
      <path d="M393 38q-6-6 0-12t0-12" />
      <path d="M508 126V92M560 126v-22" />
      <circle class="stone" cx="508" cy="80" r="16" />
      <circle class="stone" cx="560" cy="96" r="11" />
      <Birds x={190} y={44} />
    </>
  ),

  // links: a bridge between two banks
  bridge: (
    <>
      <path d="M4 104C50 102 90 102 130 104S560 102 716 104" />
      <path d="M230 132V34M490 132V34M222 34h16M482 34h16" />
      <path class="accent" d="M96 103Q190 90 230 38Q360 150 490 38Q530 90 624 103" />
      <path d="M270 73v30M310 90v13M410 90v13M450 73v30M196 76v27M524 76v27" />
      <path d="M296 122q14-3 28 0t28 0t28 0t28 0M326 134q12-3 24 0t24 0t20 0" />
      <circle class="stone" cx="360" cy="95" r="7" />
      <Birds x={574} y={38} />
    </>
  ),

  // thoughts: made of star-stuff
  stars: (
    <>
      <path d="M4 126C60 125 110 108 170 106S280 125 360 125S500 112 560 112S660 126 716 125" />
      <path class="accent" d="M196 28A24 24 0 1 0 214 66A20 20 0 0 1 196 28Z" />
      <path d="M296 70L342 40L392 58L440 30L486 62L540 48" />
      <circle class="stone" cx="296" cy="70" r="5" />
      <circle class="stone" cx="342" cy="40" r="6" />
      <circle class="stone" cx="392" cy="58" r="5" />
      <circle class="stone" cx="440" cy="30" r="7" />
      <circle class="stone" cx="486" cy="62" r="5" />
      <circle class="stone" cx="540" cy="48" r="6" />
      <path d="M260 34v8M256 38h8M590 74v8M586 78h8M380 88v8M376 92h8" />
    </>
  ),

  // til: one small step a day
  steps: (
    <>
      <path d="M4 126C70 124 130 127 190 126H250V108H310V90H370V72H430V54H490C540 54 560 96 600 112S680 126 716 125" />
      <path class="dashed" d="M222 112Q250 76 278 94Q308 58 338 76Q368 40 396 56" />
      <circle class="stone" cx="222" cy="117" r="8" />
      <circle class="accent" cx="400" cy="62" r="9" />
      <path d="M476 54V20q12-6 22 0v14q-10-6-22 0" />
      <Birds x={560} y={34} />
    </>
  ),

  // papershelf: a stack of reading
  papers: (
    <>
      <path d="M4 126C120 124 220 127 360 126S600 125 716 126" />
      <path class="paper" d="M262 126v-12h150v12ZM274 114v-14h144v14ZM256 100V88h150v12Z" />
      <path d="M276 120h60M288 107h48M270 94h70" />
      <path class="paper" d="M286 84L296 24l70 12l-10 52Z" />
      <path d="M308 40l40 7M306 52l40 7M304 64l26 5" />
      <path class="accent" d="M470 126V70M450 126h40M470 70L436 42M426 54l22-26q22 6 16 30Z" />
      <circle class="stone" cx="206" cy="117" r="9" />
    </>
  ),

  // musings: drifting along
  sailboat: (
    <>
      <path d="M4 112q30-8 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t52 0" />
      <path d="M210 128q16-4 32 0t32 0M430 130q16-4 32 0t32 0t32 0" />
      <path class="paper" d="M310 98h104l-18 19q-34 5-70 0Z" />
      <path d="M356 98V24" />
      <path class="accent" d="M364 30Q400 60 404 88H364Z" />
      <path d="M348 40Q326 66 322 88H348Z" />
      <circle class="stone" cx="150" cy="44" r="13" />
      <Birds x={520} y={40} />
    </>
  ),

  // databases: three cylinders, one of them being written to
  database: (
    <>
      <path d="M4 126C100 124 220 127 360 126S600 125 716 126" />
      {[210, 360, 510].map((x, i) => {
        const h = i === 1 ? 88 : 62
        const top = 122 - h
        return (
          <g transform={`translate(${x} ${top})`}>
            <path class="paper" d={`M-38 0V${h}C-38 ${h + 12} 38 ${h + 12} 38 ${h}V0`} />
            <ellipse class="paper" cx="0" cy="0" rx="38" ry="9" />
            <path class={i === 1 ? "accent" : ""} d={`M-38 ${h / 3}c0 12 76 12 76 0`} />
            <path d={`M-38 ${(h * 2) / 3}c0 12 76 12 76 0`} />
          </g>
        )
      })}
      <path class="dashed" d="M260 84h50M410 84h50" />
      <circle class="stone" cx="120" cy="117" r="8" />
      <Birds x={584} y={34} />
    </>
  ),

  // indexes: a lookup walking down a b-tree
  btree: (
    <>
      <path d="M4 134C120 132 240 135 360 134S600 132 716 134" />
      <path d="M326 42L192 64M394 42L528 64M174 86L116 104M210 86L240 104M510 86L482 104M546 86L604 104" />
      <path class="accent" d="M360 42V64M360 86V104" />
      <rect class="paper" x="318" y="20" width="84" height="22" rx="4" />
      <path d="M346 20v22M374 20v22" />
      {[192, 360, 528].map((x) => (
        <>
          <rect class="paper" x={x - 30} y="64" width="60" height="22" rx="4" />
          <path d={`M${x} 64v22`} />
        </>
      ))}
      {[116, 240, 360, 482, 604].map((x) => (
        <rect
          class={x === 360 ? "accent solid" : "stone"}
          x={x - 24}
          y="104"
          width="48"
          height="16"
          rx="4"
        />
      ))}
    </>
  ),

  // write-ahead logs and queues: records appended at the end
  log: (
    <>
      <path d="M4 126C120 125 240 127 360 126S600 125 716 126" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <>
          <rect x={130 + i * 52} y="82" width="44" height="44" rx="4" />
          <path d={`M${140 + i * 52} 98h24M${140 + i * 52} 110h${i % 2 ? 14 : 20}`} />
        </>
      ))}
      <rect class="accent" x="500" y="52" width="44" height="44" rx="4" />
      <path class="accent" d="M510 68h24M510 80h16" />
      <path class="dashed" d="M522 104v18" />
      <path d="M152 56v14M147 65l5 6l5-6" />
      <circle class="stone" cx="152" cy="46" r="6" />
      <Birds x={330} y={34} />
    </>
  ),

  // distributed systems: a leader and its followers
  cluster: (
    <>
      <path d="M4 134C120 132 240 135 360 134S600 132 716 134" />
      <path d="M360 34L246 62L290 112H430L474 62Z" />
      <path class="dashed" d="M360 34L290 112M360 34L430 112M246 62H474" />
      <circle class="paper" cx="360" cy="34" r="15" />
      <circle class="accent solid" cx="360" cy="34" r="8" />
      {[
        [246, 62],
        [290, 112],
        [430, 112],
        [474, 62],
      ].map(([x, y]) => (
        <>
          <circle class="paper" cx={x} cy={y} r="13" />
          <circle class="stone" cx={x} cy={y} r="6" />
        </>
      ))}
      <Birds x={570} y={36} />
    </>
  ),

  // networking: packets travelling between two machines
  packets: (
    <>
      <path d="M4 126C120 125 240 127 360 126S600 125 716 126" />
      <path d="M100 126V62h64v64M556 126V62h64v64M112 76h40M112 88h40M568 76h40M568 88h40" />
      <circle class="stone" cx="132" cy="108" r="6" />
      <circle class="stone" cx="588" cy="108" r="6" />
      <path class="dashed" d="M176 74Q360 4 544 74M544 104H176" />
      <rect class="paper" x="246" y="32" width="34" height="22" rx="3" />
      <path d="M246 34l17 11l17-11" />
      <rect class="paper accent" x="343" y="28" width="34" height="22" rx="3" />
      <path class="accent" d="M343 30l17 11l17-11" />
      <rect class="paper" x="400" y="93" width="34" height="22" rx="3" />
      <path d="M400 95l17 11l17-11" />
    </>
  ),

  // infrastructure: a row of racks with one light on
  servers: (
    <>
      <path d="M4 126C120 125 240 127 360 126S600 125 716 126" />
      {[230, 320, 410].map((x, rack) => (
        <>
          <rect x={x} y="30" width="76" height="96" rx="5" />
          <path d={`M${x} 54h76M${x} 78h76M${x} 102h76`} />
          {[42, 66, 90, 114].map((y, unit) => (
            <>
              <circle
                class={rack === 1 && unit === 1 ? "accent solid" : "stone"}
                cx={x + 13}
                cy={y}
                r="4"
              />
              <path d={`M${x + 34} ${y}h30`} />
            </>
          ))}
        </>
      ))}
      <path d="M230 118C190 118 180 126 150 126M486 118C526 118 536 126 566 126" />
      <Birds x={560} y={42} />
    </>
  ),

  // systems: the layers under everything
  layers: (
    <>
      <path d="M4 126C80 125 140 122 200 122S280 126 300 126M420 126C450 126 480 118 540 118S660 126 716 125" />
      <path class="paper" d="M360 82L452 110L360 138L268 110Z" />
      <path class="paper" d="M360 58L452 86L360 114L268 86Z" />
      <path class="paper" d="M360 34L452 62L360 90L268 62Z" />
      <path class="paper accent" d="M360 10L452 38L360 66L268 38Z" />
      <circle class="stone" cx="200" cy="113" r="8" />
      <circle class="stone" cx="540" cy="110" r="7" />
      <Birds x={550} y={40} />
    </>
  ),

  // performance: a latency curve and its long tail
  latency: (
    <>
      <path d="M110 24V126H640" />
      <path d="M112 124C170 122 186 34 232 34S300 100 370 112S520 121 632 122" />
      <path class="accent" d="M520 116V66M520 66h26l-6 8l6 8h-26" />
      <path class="dashed" d="M232 46V122M318 100V122" />
      <circle class="stone" cx="232" cy="34" r="8" />
      <circle class="stone" cx="318" cy="96" r="7" />
      <Birds x={400} y={40} />
    </>
  ),

  // inference: a forward pass that ends in one answer
  network: (
    <>
      <path d="M4 138C120 136 240 139 360 138S600 136 716 138" />
      {[38, 70, 102].map((a) =>
        [22, 54, 86, 118].map((b) => (
          <path d={`M210 ${a}L310 ${b}M310 ${b}L410 ${a}M410 ${a}L510 70`} />
        )),
      )}
      <path class="accent" d="M210 70L310 54L410 38L510 70h50M552 63l8 7l-8 7" />
      {[38, 70, 102].map((y) => (
        <>
          <circle class="stone" cx="210" cy={y} r="8" />
          <circle class="stone" cx="410" cy={y} r="8" />
        </>
      ))}
      {[22, 54, 86, 118].map((y) => (
        <circle class="stone" cx="310" cy={y} r="8" />
      ))}
      <circle class="accent solid" cx="510" cy="70" r="9" />
      <path d="M150 38h36M150 70h36M150 102h36" />
    </>
  ),

  // transformers: one token looking back at the others
  attention: (
    <>
      <path d="M4 112C120 111 240 113 360 112S600 111 716 112" />
      <path d="M170 98Q208 62 246 98M246 98Q322 40 398 98M322 98Q360 66 398 98" />
      <path class="accent" d="M550 98Q360-54 170 98M550 98Q436 6 322 98M550 98Q512 62 474 98" />
      {[170, 246, 322, 398, 474].map((x) => (
        <circle class="stone" cx={x} cy="112" r="10" />
      ))}
      <circle class="accent solid" cx="550" cy="112" r="10" />
      <path d="M158 134h24M234 134h24M310 134h24M386 134h24M462 134h24M538 134h24" />
    </>
  ),

  // llms: text written one token at a time
  tokens: (
    <>
      <path d="M4 132C120 131 240 133 360 132S600 131 716 132" />
      <path d="M176 18H544a14 14 0 0 1 14 14V88a14 14 0 0 1-14 14H232L206 122V102H176a14 14 0 0 1-14-14V32a14 14 0 0 1 14-14Z" />
      <rect class="stone" x="186" y="36" width="54" height="16" rx="5" />
      <rect class="stone" x="250" y="36" width="32" height="16" rx="5" />
      <rect class="stone" x="292" y="36" width="76" height="16" rx="5" />
      <rect class="stone" x="378" y="36" width="44" height="16" rx="5" />
      <rect class="stone" x="432" y="36" width="88" height="16" rx="5" />
      <rect class="stone" x="186" y="68" width="72" height="16" rx="5" />
      <rect class="stone" x="268" y="68" width="40" height="16" rx="5" />
      <rect class="accent" x="318" y="68" width="58" height="16" rx="5" />
      <path class="accent" d="M390 64v24" />
    </>
  ),

  // accelerators: a graphics card with two fans
  gpu: (
    <>
      <path d="M4 132C120 131 240 133 360 132S600 131 716 132" />
      <path d="M204 18v106M192 18h12" />
      <rect class="paper" x="204" y="28" width="312" height="84" rx="10" />
      <path d="M250 112v12h130v-12M272 112v12M294 112v12M316 112v12M338 112v12M360 112v12" />
      {[276, 444].map((x, i) => (
        <g class={i === 0 ? "accent" : ""} transform={`translate(${x} 70)`}>
          <circle cx="0" cy="0" r="31" />
          <circle cx="0" cy="0" r="6" />
          <path d="M0-6Q12-14 8-28M6 0Q14 12 28 8M0 6Q-12 14-8 28M-6 0Q-14-12-28-8" />
        </g>
      ))}
      <path d="M334 50h52M334 63h52M334 76h52M334 89h52" />
      <circle class="stone" cx="590" cy="123" r="8" />
    </>
  ),

  // ios: a phone with a home screen
  phone: (
    <>
      <path d="M4 132C120 130 240 133 360 132S600 130 716 132" />
      <rect class="paper" x="324" y="8" width="72" height="124" rx="13" />
      <path d="M351 18h18M348 124h24" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            class={row === 1 && col === 1 ? "accent solid" : "stone"}
            x={335 + col * 18}
            y={32 + row * 21}
            width="13"
            height="13"
            rx="3.5"
          />
        )),
      )}
      <path d="M190 132V104M190 114q-16-2-18-16q16 0 18 16M190 108q14-4 14-18q-14 2-14 18" />
      <circle class="stone" cx="510" cy="123" r="8" />
      <Birds x={500} y={40} />
    </>
  ),

  // macs: a laptop on a desk with something warm to drink
  laptop: (
    <>
      <path d="M4 128C120 126 240 129 360 128S600 126 716 128" />
      <rect class="paper" x="282" y="24" width="156" height="94" rx="8" />
      <path class="paper" d="M258 118H462l-6 10H264Z" />
      <path d="M346 118q2 4 6 4h16q4 0 6-4" />
      <path d="M302 46h34M314 60h46M314 74h28M302 88h20" />
      <path class="accent" d="M370 46h40M370 74l10 8l-10 8M388 90h14" />
      <path d="M520 98h32v18q0 11-11 11h-10q-11 0-11-11ZM552 103q12 0 12 8t-12 8" />
      <path d="M530 88q-5-5 0-10t0-10M542 88q-5-5 0-10t0-10" />
      <circle class="stone" cx="190" cy="119" r="8" />
    </>
  ),

  // macos: a window above the dock
  desktop: (
    <>
      <path d="M4 104C60 102 100 84 150 84S200 98 226 100M494 100C530 98 556 76 596 76S670 102 716 103" />
      <rect class="paper" x="226" y="10" width="268" height="94" rx="10" />
      <path d="M226 32H494M290 32v72M242 48h32M242 62h24M242 76h32M308 50h110M308 64h164M308 78h84" />
      <circle class="accent solid" cx="242" cy="21" r="3.5" />
      <circle class="stone" cx="255" cy="21" r="4.5" />
      <circle class="stone" cx="268" cy="21" r="4.5" />
      <rect x="262" y="114" width="196" height="30" rx="9" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          class={i === 3 ? "accent solid" : "stone"}
          x={273 + i * 31}
          y="120"
          width="18"
          height="18"
          rx="5"
        />
      ))}
    </>
  ),

  // apple: a tree with one ripe apple on the ground
  orchard: (
    <>
      <path d="M4 126C80 125 180 118 280 118S480 126 540 126S660 124 716 125" />
      <path d="M306 118Q316 96 312 72M334 119Q326 96 330 72M320 92l-14-14M324 88l14-14" />
      <path
        class="paper"
        d="M282 78C256 78 250 50 272 44C272 20 304 10 320 22C340 8 372 22 368 44C392 52 386 78 360 78C346 86 298 86 282 78Z"
      />
      <circle class="stone" cx="290" cy="58" r="6" />
      <circle class="stone" cx="324" cy="42" r="6" />
      <circle class="stone" cx="352" cy="60" r="6" />
      <path
        class="accent"
        d="M440 104C430 96 418 102 420 112S432 126 440 122C448 126 460 122 460 112S450 96 440 104Z"
      />
      <path d="M440 104q0-8 5-12M445 94q8-6 13-2q-5 7-13 2" />
      <Birds x={540} y={44} />
    </>
  ),

  // command line: a prompt waiting for input
  terminal: (
    <>
      <path d="M4 130C120 129 240 131 360 130S600 129 716 130" />
      <rect class="paper" x="244" y="16" width="232" height="114" rx="9" />
      <path d="M244 38H476" />
      <circle class="stone" cx="260" cy="27" r="4" />
      <circle class="stone" cx="273" cy="27" r="4" />
      <circle class="stone" cx="286" cy="27" r="4" />
      <path d="M264 56h62M340 56h38M264 72h96M264 86h48" />
      <path class="accent" d="M264 102l8 7l-8 7M282 117h16" />
      <circle class="stone" cx="170" cy="121" r="8" />
      <Birds x={540} y={44} />
    </>
  ),
} satisfies Record<string, ComponentChildren>
