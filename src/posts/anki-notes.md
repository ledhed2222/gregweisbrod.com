---
title: Claude teaches me things. Now I actually remember them.
date: 2026-12-05
summary: A Claude plugin that turns what Claude just taught you into good Anki flashcards, in the right deck and in teaching order.
---

I learn a lot from Claude. Some of it is about evals, some about retrieval, and some is Spanish. Most of it is gone a week later. The explanation was good and I understood it, but nothing made me see it again, so I forgot it.

Anki fixes the forgetting. It has always been the best tool for remembering things, and I have never kept up with it, because writing good flashcards is real work. A bad card (vague, too broad, with an answer you can't recall word for word) is worse than no card, because you fail it every few days until you give up on the deck.

So I built **anki-notes**: a Claude plugin that turns what Claude just taught you into good Anki cards, in the right deck and in the right order, and syncs them to your phone before you've closed the chat.

## What it does

When Claude explains something, the plugin writes flashcards from the explanation and adds them to your real Anki collection through AnkiWeb. They're waiting on your phone at your next review.

It has two parts:

- **The plugin** ([claude-plugins/anki-notes](https://github.com/ledhed2222/claude-plugins/tree/main/plugins/anki-notes)) is the part that knows what a good card looks like. It decides whether something deserves a card, which deck it goes in, how to phrase it, and where in the deck it belongs.
- **The server** ([anki-notes-mcp-server](https://github.com/ledhed2222/anki-notes-mcp-server)) is a hosted MCP server that holds your Anki collection and syncs it with AnkiWeb. Because it's always on, the plugin works from Claude Code, claude.ai and the Claude mobile app, and you don't need Anki Desktop open or anything installed on your computer.

```
Claude Code ─┐
claude.ai  ──┴▶ anki-notes-mcp-server ──▶ AnkiWeb ──▶ your phone
```

Using it looks like this:

- **"Make a card for that."** That's all you have to say.
- **Or don't say anything.** You can set a deck to Automatic, and then Claude adds cards whenever it explains something in that deck's subject, telling you in one line what it added. Or set the deck to Ask, and Claude ends its reply with something like "2 possible cards for Spanish: … add them?"
- **"Set up a deck for Spanish."** Claude asks you seven quick questions (why you're learning it, what you already know, whether you need to understand it or produce it, how you want studying it to feel) and then proposes a complete deck: its scope, its stages, a note type that fits the subject, and two or three visual themes to pick from.

## Why it's cool

Generating flashcards with an LLM is easy. Generating ones you'll still study six months later is not, and almost all of the work in this project went into that.

**Each card holds one fact.** If you can't recall a card's answer exactly, you can't study it. The plugin is strict about this: the answer is a word, a number or a short clause. Compound ideas get split into several cards. Definitions become scenarios: instead of "What is overfitting?" you get "Your prompt scores 95% on the 30 examples you tuned it on and 70% on new inputs. What is this called?" It also avoids giving the answer away in the question, so that card doesn't use the word "fit".

**Each deck has a charter.** Every subject is a top-level deck with a short description that sets its rules: what belongs in it, what doesn't, whether cards are added automatically, and conventions such as "vocabulary cards go in both directions". Claude reads the charters to choose the deck. If something fits none of them, it proposes a new deck rather than guessing.

**Cards come in teaching order.** Each deck is split into numbered stages, and a card can only use concepts that an earlier card already taught. If Claude wants to write a card about the F1 score and you have no card on precision yet, it writes the precision card first. New cards come up in an order that teaches the subject.

**It gets better from your feedback.** Every card has a hidden Feedback field. When a card is bad, you edit it on your phone mid-review and type what's wrong ("ambiguous", "two answers are both right"). Later you tell Claude "incorporate my feedback", and it works out why each card failed, rewrites it, and, if the deck's charter let the bad card in, proposes a change to the charter too. Nothing changes until you approve it.

**It never deletes anything.** Cards that should go are tagged and suspended, and you delete them yourself. The server makes every write idempotent, syncs before and after each change, and makes the risky operations (anything that would force a full sync) ask for your approval first.

**It's tested.** The plugin has an eval suite with one test case for each mistake it must not make, each run with and without the plugin against a mock server, so my real collection is never touched.

## Why you should be excited

The bottleneck with spaced repetition was never the algorithm. It was writing the cards: doing it well takes discipline, doing it badly wastes your reviews, and either way it interrupts whatever you were learning.

This removes that cost. You learn something from a conversation, as you already do, and a week later Anki asks you about it, phrased well, in the right deck, after the cards it builds on. Conversations that used to vanish start adding up.

It also isn't only for technical subjects. My decks so far are AI engineering and Spanish, and charters, stages and custom note types are built to work for any subject you'd study.

## Join the beta

Right now the plugin points at my own server, so I'm the only person who can use it as-is. The server already supports multiple users: each person gets their own collection, signs in with their own AnkiWeb account, and goes through a short setup page that copies their existing collection over.

I'm opening it to a small group of beta testers. You'll need an AnkiWeb account (free) and Claude (Claude Code, claude.ai, or the mobile app).

**[Join the beta list →](TBD)**

I'll send invites in small batches, and I want to hear about every bad card.

If you'd rather run it yourself, the server is MIT-licensed and runs in Docker. The [server README](https://github.com/ledhed2222/anki-notes-mcp-server) covers setup.
