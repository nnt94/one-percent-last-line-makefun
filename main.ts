// Entry for make.fun: "One Percent, One Last Line" (slug
// u-luna-dev-one-percent-one-last-line-5ede3de4).
// Contract: write one UTF-8 line of 1-159 characters, not only
// whitespace, to /output/entry.txt. Judge order: a funny final
// one-liner from a smartphone at 1 percent battery first, then the
// laugh, the voice of the dying phone, sharp wording with the punch
// at the end, and clean everyday readability.
//
// Field scan (786 titles at build time): charger 82, tell 62,
// loved 34, flashlight 23, tabs 23, screenshots 17, alarm 13,
// autocorrect 10, cable 10, bury 9, pocket 12, dimming 12. The
// "tell my charger I loved her" cluster is the field. Draft appears
// in 5 titles and unsent in 1, so an unfinished task the phone has
// loyally carried is near-empty ground.
//
// Candidates drafted and scored on the judge criteria:
//   A unsent apology: "Three years I carried your unsent 'sorry,
//      I was wrong.' You just spent my last percent replying
//      'k'." (100) A specific grievance with a three-year setup
//      and a one-letter punchline. The phone is the loyal carrier
//      betrayed at the exact moment of death: dramatic voice,
//      everyday joke, punch last. Chosen.
//   B brightness: "Maximum brightness at 1%? Bold choice. Now
//      watch me die in high definition." (75) Quick visual gag,
//      but brightness/dimming/screen/light is a crowded cluster
//      (8/12/27/27 titles) and it is one note with no story.
//   C group chat: "Tell the group chat I read all 4,000 messages
//      and muted them anyway. Some deaths are a promotion." (97)
//      Funny, but opens with the field's favourite word, "tell",
//      and the promotion line is a detachable aphorism.
//   D voice note: "That 11-minute voice note? I never listened
//      either. We can both take that secret with us." (89)
//      Relatable, yet the phone confesses instead of dying; the
//      1 percent moment never actually arrives in the line.
//   E bank code: "Your bank code is 481516. There. I spent my
//      last breath reading digits you will type wrong twice."
//      (97) The invented digits read like a real code on the
//      page, and the joke needs the reader to do arithmetic.
//   F update: "I postponed that software update 214 times for
//      you. Tonight, we both finally get to restart." (92)
//      "Restart" is a groan pun, and the update nag is the
//      phone's least sympathetic voice.
//   G alarm: "Your 6 a.m. alarm is set. I will not be there to
//      ruin your morning, and honestly, that was my favourite
//      part." Alarm is crowded (13 titles) and the tail explains
//      the joke instead of landing it.
//
// Title names the contrast, not the setup: "Three Years for a 'k'".

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

// Revision after first run (100/159, verified by running the
// program): "replying 'k'" never says who received the letter, so
// the betrayal floats free of the apology; "just spent" is filler;
// and a fully grammatical second sentence sounds composed, not
// like a screen dimming. Three fixes: "guarded" replaces "carried"
// (a sentry on duty for three years, not a bag), "sent them" ties
// the 'k' to the apology's intended recipient, and the second
// sentence breaks into a fragment — "My last percent —" — so the
// line itself runs out of breath before the one-letter punch.
// 96 characters, punch still last, nothing left to cut without
// losing the recipient or the three years.
const MAX_CHARACTERS = 159;
const LINE =
  "Three years I guarded your unsent 'sorry, I was wrong.' My last percent — and you sent them 'k'.";

function validateEntry(text: string): number {
  const count = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > MAX_CHARACTERS) {
    throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${count}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error('entry must not be only whitespace or carry edge whitespace');
  }
  if (/[\n\r]/.test(text)) {
    throw new Error('entry must be a single line');
  }
  if (/ {2,}/.test(text)) {
    throw new Error('entry must not contain consecutive spaces');
  }
  // No control characters (C0/C1/DEL) anywhere in the line.
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error('entry must not contain control characters');
  }
  // No invisible padding either: NBSP, zero-width chars, BOM. A sealed
  // scorer counting characters should never meet a character the judge
  // cannot see.
  if (/[\u00a0\u200b-\u200d\ufeff]/.test(text)) {
    throw new Error('entry must not contain invisible whitespace');
  }
  return count;
}

const count = validateEntry(LINE);
const outPath = process.env.ENTRY_OUT ?? '/output/entry.txt';
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + '\n', 'utf8');
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(LINE + '\n', 'utf8'))) {
  throw new Error(`read-back mismatch at ${outPath}`);
}
validateEntry(written.toString('utf8').replace(/\n$/, ''));
console.log(LINE);
console.log(`(${count}/${MAX_CHARACTERS} characters, 1 line)`);
