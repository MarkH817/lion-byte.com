import { defineLexiconConfig } from '@atcute/lex-cli'

export default defineLexiconConfig({
  generate: {
    files: ['lexicons/**/*.json'],
    outdir: 'src/lexicons/',
    imports: [
      '@atcute/atproto',
      '@atcute/bluesky',
      '@atcute/lexicon-community',
    ],
  },
  pull: {
    clean: true,
    sources: [
      {
        type: 'atproto',
        mode: 'authority',
        authority: 'margin.at',
        pattern: ['at.margin.note'],
      },
      {
        type: 'atproto',
        mode: 'authority',
        authority: 'sifa.id',
        pattern: ['id.sifa.defs', 'id.sifa.profile.position'],
      },
      {
        type: 'atproto',
        mode: 'authority',
        authority: 'npmx.dev',
        pattern: ['dev.npmx.feed.like'],
      },
    ],
    outdir: 'lexicons/',
  },
})
