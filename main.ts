import { mkdirSync, writeFileSync } from "node:fs";

// The Moon Finally Answers Back — one line, in the Moon's voice, answering
// a wish for love under a full moon. Second pass: tightened the payoff —
// "for a refund" lands harder and shorter than "to take him back": the
// werewolf now treats the Moon like customer service, and the wish has a
// returns policy. Every word re-checked against criteria 1-5: the wish is
// answered literally, the consequence escalates onto the wisher (dog eaten,
// werewolf roommate) and back onto the Moon (howled at for a refund), the
// turn arrives in the final clause, nothing explains the joke.
const line =
  "You wished for love under a full moon. I sent you a werewolf. He moved in, ate your dog, and now he howls at me for a refund.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
