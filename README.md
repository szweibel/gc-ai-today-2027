# AI Today and in 2027

Slides for a 30-minute talk to Graduate Center faculty, following Enrique Pujals and John Terilla's "A Dialogue with Mathematics."

Pushing to `main` publishes it at https://zweibel.net/gc-ai-today-2027/. To run it locally, open `index.html` in a browser. Click a chart on slides 12 to 14 to enlarge it; a click or any key closes it. Press `S` for speaker notes and `F` for full screen. The deck loads reveal.js from a CDN, so it needs a network connection.

Slides 5 to 8 are the dissertation demo from the October colloquium deck: the rubric, the setup and a paraphrase of the prompt (the exact prompt is in `run/transcript.html`), the step-through, and the results. `demo/steps.html` is that deck's step-through with labels added for an audience new to agents, and `img/run-review.png` is its screenshot of the review page. `run/decisions.html` is a copy of the review page the agent built, with each "PDF page" link pointed at the dissertation's CUNY Academic Works record instead of a local PDF. `run/transcript.html` is the run's transcript with local file paths, session IDs, and the username in directory listings replaced by placeholders such as `~/run` and `user`.

## Files

- `index.html` holds the slides and speaker notes.
- `styles.css` is the October colloquium deck's stylesheet with rules added for the drawings.
- `data.js` holds the numbers behind the charts.
- `deck.js` draws the charts and runs the moving dot on slide 4 while that slide is showing.
- `demo/steps.html` is the step-through shown on slide 7.
- `run/transcript.html` is the transcript linked from slides 7 and 8.
- `run/decisions.html` is the review page linked from slide 8.

## Where the numbers come from

All sources were read on December 6, 2026, unless the table says otherwise. Links for every claim are at the top of each slide's speaker notes (press S).

| Slide | Figure | Source |
| --- | --- | --- |
| 2, 9 | Riemann proof, 17,374,215 lines of Lean, certified November 21 | Lean FRO and Mathlib Initiative, "Lean verification of the Riemann Hypothesis"; Andrew Sutherland's overview at math.mit.edu/~drew/grh |
| 2 | Navier–Stokes (September 8), Yang–Mills (October 26), VP ≠ VNP (November 23) | OpenAI and Anthropic announcements; Quanta's weekly dispatch, October 29 to December 3 |
| 7, 8 | 58 actions in 6:05; 14 Include, 2 Review, 7 Exclude | The October 5 run saved in the colloquium deck's `demo/backup-run/` |
| 9 | Training with a program that checks math answers | DeepSeek-AI, "DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning," Nature 645, 633–638, 2025 (read December 8) |
| 9 | Verifier's rule: the easier answers are to check, the easier it is to train AI on the task | Jason Wei, "Asymmetry of verification and verifier's rule," jasonwei.net, July 15, 2025; Andrej Karpathy, November 16, 2025, quoted at simonwillison.net (read December 8) |
| 9 | About 90 volunteers writing Masullo's manuscript in Lean; Masullo revising with them | github.com/mccorvie/riemann-masullo README, status as of November 27 and December 7, 2026 (read December 8) |
| 9 | Ben Green on the proof's strategy (from his London Review of Books essay, as quoted in Quanta); Masullo's 940-page manuscript | Quanta, November 20 and December 3 |
| 10 | Fields affected according to how easily results are verified | My inference from Jason Wei's verifier's rule; not tested across fields |
| 10 (notes) | Co-Scientist hypothesis matched unpublished result | Penadés, Costa, et al., Cell 188(23), 2025 (abstract only) |
| 10 (notes) | Historians on interpretation | Mark Humphries, November 24, 2026; Timothy Burke, December 14, 2026 (read December 15) |
| 10 (notes) | Open-ended work harder to train on | Mahmoud et al., arXiv:2605.12474, May 2026, preprint (abstract, read December 15); my inference from medicine and science tests |
| 10 (notes) | Anonymous 1808 sketchbook | Mark Humphries, Generative History, November 24, 2026; self-reported (read December 15) |
| 10 (notes) | Galen translations, 95.2 and 79.9 out of 100 | Zainaldin et al., arXiv:2602.24119, preprint (read in part, December 15) |
| 10 (notes) | Vote-by-mail paper extended; 0.003 against 0.004 by hand | Straus and Hall, January 9, 2026 (read in part, December 15) |
| 10 (notes) | 14% more projects; finished papers +3.5% (95% CI -6.4 to +14.5) | Lyttelton, Massenkoff, and Wilmers, December 2026; two authors have Anthropic positions (read in part, December 15) |
| 11 | Employment of 22- to 25-year-olds about 19% behind less-exposed jobs | Brynjolfsson, Chandar, and Chen, August 12, 2026; descriptive, not causal (read December 15) |
| 11 (notes) | Suvrat Raju not taking new PhD students | Ars Technica, November 25, 2026 (read December 15) |
| 12 | Time horizons, trend, 200-hour task limit | METR, Q4 2026 capability update, November 20, 2026, Figure 10 data file |
| 12 to 14 | Wall of capability charts | Credited at the bottom of each slide; image files are in `img/charts/`. The Economist and Anthropic charts are not openly licensed |
| 15 | arXiv monthly submissions; two-paper limit | arxiv.org/stats/monthly_submissions; arXiv blog, October 1, 2026 |
| 15 | 57% of 2025 articles show LLM influence | Siler, PNAS, May 2026 |
| 15 | Five journals closed to submissions | Société Mathématique de France, October 19, 2026 |
| 15 | Over 30% of reviews involve AI | Organization Science, April 2026 |
| 16 | 500 papers with numbers matching random number generators | blacklight.science, December 10, 2026; STAT, December 14 (opening only, the rest is paywalled) |
| 16 | David Baker's apology and the lab's update | Institute for Protein Design, December 12 and 14, 2026 |
| 17 | Noga Alon quotation | Quanta, August 3, 2026 |
| 17 (notes) | Clay statement and prize rules | claymath.org, December 4, 2026 |
| 17 | Polymath proposal; SAIR Understanding challenge | Terence Tao's blog, November 24 and December 4, 2026 |
| 17 | AAUP resolution 5 | AAUP 2026 Biennial Meeting proposals |
| 17 | PhD advising recommendations, 36 signers | Proofs and Prompts, October 19, 2026 |
| 17 (notes) | Suvrat Raju not taking new PhD students | Ars Technica, November 25, 2026 (read December 15) |
| 17 | Herculaneum scroll PHerc. 1667 | Archaeology Magazine, June 29, 2026; National Geographic, June 24, 2026; Smithsonian (search summary only) |
| 17 | Philosophy & Public Affairs policy | Daily Nous, August 24, 2026 |
| 17 | 419 qualitative researchers | Qualitative Inquiry, December 17, 2025 (abstract) |

## What is not independently checked

- Nobody outside has checked the November 20 Navier–Stokes proof. The authors' repository says the numerical certificate, and the computation that checks it, are not posted yet (read December 15).
- The Next Web is the source for which AI systems Alpöge and Buckmaster used.
- The training described on slide 9 is the general method. OpenAI and Anthropic have not published how they train their models, so the detailed public account is DeepSeek's.

- The charts on slides 12 to 14 are shown as their makers published them, except the METR chart, which is redrawn from METR's data. Nobody here has checked them.

Before the talk, search the last two months of news again. Several of these results are less than three weeks old.
