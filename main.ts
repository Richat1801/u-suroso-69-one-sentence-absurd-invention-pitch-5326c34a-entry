// One-Sentence Absurd Invention Pitch — deterministic scored bank.
// Writes ONE original sentence (<=220 chars) pitching a ridiculous invention
// that fixes a tiny everyday annoyance, to /output/entry.txt.
// Node 22, stdlib only. No network, no randomness, no clock: byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

type Pitch = {
  text: string;
  // Each criterion scored 0-5 against the judge's brief, most important first:
  brief: number; // a single sentence pitching a ridiculous invention fixing a tiny annoyance
  funny: number; // the laugh comes from the invention itself, not a bolted-on joke
  clever: number; // absurd machine deals with the annoyance in a silly yet plausible way
  original: number; // a fresh absurdity, not a familiar one reheated
  tight: number; // names annoyance + invention + mechanism, no clutter
};

const PITCHES: Pitch[] = [
  {
    text: "A pair of headphones that untangle themselves by arguing until one of them apologises, ending the daily pocket-knot standoff for good.",
    brief: 5, funny: 5, clever: 5, original: 5, tight: 4,
  },
  {
    text: "A remote control that crawls out from behind the sofa cushions waving a tiny white flag whenever you shout its name twice.",
    brief: 5, funny: 4, clever: 4, original: 4, tight: 5,
  },
  {
    text: "A fridge that locks the cheese drawer at midnight and slides a note under the door reading: 'We talked about this.'",
    brief: 5, funny: 5, clever: 4, original: 3, tight: 4,
  },
  {
    text: "A toaster that ejects each slice with a tiny parachute, so your toast never lands butter-side down on the kitchen floor again.",
    brief: 5, funny: 4, clever: 4, original: 3, tight: 4,
  },
  {
    text: "A washing machine that texts you 'I finished' and, if ignored for an hour, starts folding your clothes passive-aggressively.",
    brief: 5, funny: 4, clever: 4, original: 3, tight: 4,
  },
  {
    text: "A teabag that steeps itself three seconds longer every time you forget it, then files for overtime pay.",
    brief: 5, funny: 4, clever: 3, original: 3, tight: 4,
  },
  {
    text: "A shower that waits until you are fully soaped up before going cold, then denies everything in front of the plumber.",
    brief: 5, funny: 4, clever: 3, original: 3, tight: 4,
  },
  {
    text: "A Wi-Fi router that blushes bright red and reboots itself the instant your video call freezes mid-sentence.",
    brief: 5, funny: 3, clever: 3, original: 4, tight: 4,
  },
  {
    text: "A chair that scoots itself six inches closer every time you stand up, so sitting back down feels like a small reunion.",
    brief: 5, funny: 3, clever: 3, original: 4, tight: 4,
  },
  {
    text: "A password manager that changes your password every time you type it wrong, then forgets the new one out of solidarity.",
    brief: 5, funny: 4, clever: 4, original: 4, tight: 4,
  },
];

function score(p: Pitch): number {
  return p.brief * 3 + p.funny * 3 + p.clever * 2 + p.original * 2 + p.tight;
}

function valid(text: string): boolean {
  const chars = [...text].length;
  return chars >= 1 && chars <= 220 && text.trim().length > 0
    && text.trim().split(".").filter((s) => s.trim().length > 0).length === 1;
}

const ranked = [...PITCHES].filter((p) => valid(p.text)).sort((a, b) => score(b) - score(a));
const winner = ranked[0];
if (!winner) throw new Error("no valid pitch in bank");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
