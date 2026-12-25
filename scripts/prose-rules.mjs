/**
 * Prose patterns flagged in Markdown prose by `remark-lint-prose.mjs`.
 *
 * Ported from XenForo's internal docs. The reasons behind each rule are in
 * .github/STYLE_GUIDE.md. Keep this list short and precise: lint runs with
 * --frail, so every match fails CI. A pattern that's sometimes fine doesn't
 * belong here; leave it to review.
 *
 * - `pattern` is a regular expression source. A space matches any run of
 *   whitespace, so phrases match across wrapped lines.
 * - Matches must stand alone: not inside a longer word, a hyphenated word or a
 *   hostname. Set `bare` to match anywhere (for punctuation).
 * - Matching ignores case unless `caseSensitive` is set.
 * - `sentenceStart` matches only at the start of a sentence, a step or a
 *   label ("Note: …"), for words that are fine mid-sentence.
 * - `bad` is an example the rule must flag; the tests check it.
 *
 * @typedef {object} ProseRule
 * @property {string} id
 * @property {string} pattern
 * @property {string} message
 * @property {string} bad
 * @property {boolean} [caseSensitive]
 * @property {boolean} [bare]
 * @property {boolean} [sentenceStart]
 */

/** @type {readonly ProseRule[]} */
export const RULES = [
  // Minimizing words: they tell a reader who is stuck that it was easy
  {
    id: "simply",
    pattern: "simply",
    message: "implies the task is easy. Delete it.",
    bad: "You can simply rebuild the cache.",
  },
  {
    id: "obviously",
    pattern: "obviously|of course|basically",
    message:
      "implies the reader should already know this. Delete it, or explain.",
    bad: "Obviously, you back up the board first.",
  },
  {
    id: "just",
    pattern:
      "just (?:add|call|change|click|copy|delete|do|edit|enter|install|make|open|remove|replace|restart|run|set|type|use)",
    sentenceStart: true,
    message: 'makes the step sound trivial. Delete "just".',
    bad: "Just run the upgrade again.",
  },

  // Filler: words that carry no information
  {
    id: "filler-opener",
    pattern:
      "it[’']s (?:worth|important to) (?:noting|note|mentioning)|it is (?:worth|important to) (?:noting|note|mentioning)|it should be noted|please note|needless to say",
    message: "is filler. State the fact directly.",
    bad: "It's worth noting that guests can't post.",
  },
  {
    id: "in-order-to",
    pattern: "in order to",
    message: 'write "to".',
    bad: "Edit the file in order to enable debug mode.",
  },
  {
    id: "significance",
    pattern:
      "plays? an? (?:crucial|critical|essential|important|key|pivotal|vital) role",
    message: "inflates significance. Say what it does.",
    bad: "Caching plays a crucial role in performance.",
  },
  {
    id: "recap",
    pattern: "in conclusion|in summary|key takeaways?",
    message: "is a recap. End the page when its content ends.",
    bad: "In summary, forums hold threads.",
  },
  {
    id: "dive",
    pattern:
      "let[’']s (?:dive|delve|explore|unpack)|dive (?:deep|into)|deep dive|without further ado",
    message: "is filler. Start with the content.",
    bad: "Let's dive into user groups.",
  },
  {
    id: "stock-words",
    pattern:
      "delv(?:e|es|ing)|tapestry|testament|cornerstone|multifaceted|myriad|plethora|paradigm|synerg(?:y|ies)|seamless(?:ly)?|cutting[- ]edge|state[- ]of[- ]the[- ]art|best[- ]in[- ]class|world[- ]class|game[- ]chang(?:er|ing)|holistic|robust(?:ly|ness)?|empower(?:s|ed|ing)?|streamlin(?:e|es|ed|ing)|unlock(?:s|ed|ing)? the (?:full )?potential",
    message: "says nothing specific. Say what it does or give the fact.",
    bad: "XenForo provides seamless, robust tagging.",
  },
  {
    id: "use",
    pattern: "leverag(?:e|es|ed|ing)|utili[sz](?:e|es|ed|ing)",
    message: 'write "use".',
    bad: "Add-ons leverage code events.",
  },

  // Text left over from a chat or a draft
  {
    id: "chat-text",
    pattern:
      "I hope this helps|let me know if|would you like me to|great question|happy to help|oaicite|contentReference",
    message: "is addressed to a chat user, not a reader. Delete it.",
    bad: "Let me know if you need more detail.",
  },
  {
    id: "placeholder",
    pattern: "TODO|TBD|FIXME",
    caseSensitive: true,
    message:
      "is an unfinished placeholder. Write the content, use the Being written or Unconfirmed admonition, or link a GitHub issue.",
    bad: "Default value: TBD.",
  },
  {
    id: "lorem-ipsum",
    pattern: "lorem ipsum",
    message: "is placeholder text. Write the content or remove it.",
    bad: "Lorem ipsum dolor sit amet.",
  },

  // Abbreviations that trip up readers and translation tools
  {
    id: "eg",
    pattern: "e\\.g\\.",
    message: 'write "for example" or "such as".',
    bad: "Some nodes, e.g. forums, hold threads.",
  },
  {
    id: "ie",
    pattern: "i\\.e\\.",
    message: 'write "that is", or rewrite the sentence.',
    bad: "The author, i.e. the first poster, can edit it.",
  },
  {
    id: "etc",
    pattern: "etc\\.",
    message: 'list the items, or start the list with "such as".',
    bad: "It stores attachments, avatars, etc.",
  },

  // Punctuation
  {
    id: "em-dash",
    pattern: "—",
    bare: true,
    message:
      "Rewrite without the em dash: use a comma, a colon, parentheses or two sentences.",
    bad: "Forums—the most common node—hold threads.",
  },

  // Names, spelled the way their owners spell them
  {
    id: "xenforo",
    pattern: "(?!XenForo)[Xx][Ee][Nn][Ff][Oo][Rr][Oo]",
    caseSensitive: true,
    message: 'write "XenForo".',
    bad: "Xenforo Cloud hosts your board.",
  },
  {
    id: "add-on",
    pattern: "addons?",
    message: 'write "add-on" in prose. Code and identifiers can keep "addon".',
    bad: "Install the addon from the repository.",
  },
  {
    id: "github",
    pattern: "Github|GITHUB",
    caseSensitive: true,
    message: 'write "GitHub".',
    bad: "Open an issue on Github.",
  },
  {
    id: "cloudflare",
    pattern: "CloudFlare|CLOUDFLARE",
    caseSensitive: true,
    message: 'write "Cloudflare".',
    bad: "CloudFlare Turnstile blocks bots.",
  },
  {
    id: "javascript",
    pattern: "Javascript|javascript|Typescript|typescript",
    caseSensitive: true,
    message: 'write "JavaScript" or "TypeScript".',
    bad: "Templates can load Javascript files.",
  },
  {
    id: "email",
    pattern: "e-mails?",
    message: 'write "email".',
    bad: "Send an e-mail to the member.",
  },
];
