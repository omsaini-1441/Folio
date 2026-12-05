# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers and collaborators evaluating Om Saini, a full-stack developer in Chandigarh who is open to opportunities. They need to understand what he has shipped and whether the work is serious, quickly, on a phone or a laptop.

The projects section is for that same reader, one project at a time: the product, the problem it was built for, and how it deals with that problem.

## Product Purpose

A personal portfolio. Success is a visitor who can name a project, the problem it took on, and the approach, then reach experience or contact without hunting through a long list.

## Positioning

The work itself is the argument: production event-driven systems, real-time sync, and interfaces that hold up. The site does not sell a studio and does not invent client metrics.

## Operating Context

A single scrolling page. Sections are About, Work, Experience, and Contact. Content lives in `src/data/portfolio.ts`. Project screens that are not photographs of a shipped UI are interface demonstrations, not performance claims.

## Capabilities and Constraints

- Work is a deck: one project visible, previous and next controls, swipe, and arrow keys.
- Each project states a problem and the move that addresses it, using only facts already in the portfolio copy.
- Each project shows a realistic interface still. Where no still existed, one was made for the deck. Do not add a second illustrated scene per project.
- Do not invent customers, revenue, user counts, or testimonials.
- Resume, contact, and the rest of the page stay as they are.

## Brand Commitments

The site is already Om Saini's portfolio: dark ground, paper type, one acid accent, Syne for display, Instrument Sans for body, JetBrains Mono for indexes and other data. The deck inherits that. It does not rebrand the page.

## Evidence on Hand

Twelve projects in `src/data/portfolio.ts`, with interface stills in `public/projects/`. OrchOrb, Suryacon, TradeSync, and Mailcraft had no still; the others already did.

## Product Principles

- Show the product before describing the stack.
- One project earns the whole stage.
- Say the problem and the move in the project's own facts.
- Motion explains the change of project. It is not a separate show.
- Sample interface data is demonstration, never a claim.
