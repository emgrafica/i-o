# i-o systems: vision

**i-o systems** (iosys) · https://i-o.systems

## The name

*i-o* carries several meanings, and that's deliberate. Each is a facet of the same idea:

- **Input / Output Systems**: everything a system takes in and gives back
- **Intelligent Operations Systems**: how organisations run
- **Intelligent Organisation Systems**: how organisations are structured
- **Intelligent Organism Systems**: what they become
- **Intellectually Operated Systems**: how they're directed

Public line: **i-o systems: Intelligent Operations Systems**. The other readings are the manifesto behind it.

## The idea

Technical systems and human systems have always been run apart: software in one world, hardware in another, people and organisations in a third. Integration meant point-to-point plumbing between systems that never understood each other or the people using them.

i-o unifies them into **one hybrid, evolving, intelligent system: a cybernetic organism**. People, software, hardware and organisations become parts of a single whole that senses, understands, decides and acts.

## Why now

Generative AI and large language models can now handle both kinds of complexity that kept these worlds apart:

- **Technical complexity**: APIs, schemas, protocols, logs and events across thousands of systems
- **Natural-language complexity**: how people actually describe what they need, what's wrong and what they intend

With both handled by one layer, integrations and physical connectivity that were never possible before become practical: in the workplace, and in society, government, education and industry.

## Position

i-o systems is a **global system integrator and outsourced IT supplier** competing for share of the
systems-integration market. It is a **data-enabler and API platform company**: it unifies a complex
data model across distributed systems and exposes insights and events to automated and AI-based
autonomous orchestration.

- **Data first, front-end agnostic.** i-o sees the world as data. It uses whatever front end and
  platform each customer chooses.
- **What i-o owns:** the integrated solution — the i-o API, connections, data-harvesting scripts,
  and the integration and operations methods for running distributed systems.
- **What i-o does not own:** the experience layer. Front ends are the customer's choice.

### The special relationship with Unit

**Unit** (`emgrafica/unit`) is an experience product designed by emgrafica. It gives people and
organisations one unified mental model of their distributed workplace technology, on a single
timeline shared by people and machines. Unit was built to fit a strategy like i-o's: it is headless
and completely data-driven, so its design system and components react to the data and the shape of
data they receive. That lets i-o offer a coherent experience over its unified data model without
building a front end per customer. Unit is i-o's preferred experience layer, not its only one, and
Unit can run on other data platforms.

## What i-o offers

Customers consolidate completely different worlds (systems and people, hardware and software) into one organism that they can talk to, that watches over itself, and that acts on their behalf within the rules they set.

Ambition: to be the most capable and flexible systems-integration organisation in the world.

## Principles for the product

1. **One organism, any surface.** Portals, chat, mobile, voice, devices and rooms are all surfaces of the same system. Customers choose them; Unit is the preferred one.
2. **Language first.** Anyone can state a need in their own words ("my laptop is broken", "order a monitor for Ana", "why is the Dublin office network slow?"). i-o plans across the connected systems and carries it out. Forms remain as one surface among several.
3. **Connect anything.** Systems of record (ITSM, HR, assets, procurement, identity, knowledge, finance), devices and buildings (IoT, telemetry) and people (teams, roles, expertise) are all reachable through one i-o API.
4. **Sense, then act.** The organism watches events and signals as well as answering requests: it notices, explains, suggests and fixes.
5. **Trust by design.** Every action has an owner, a permission, a reason and an audit trail. Consequential actions need human approval. Customers set the rules for what the organism may do on its own.
6. **Evolves with use.** Every resolved request, decision and correction teaches the organism, within each customer's own boundary.
7. **Experience through Unit.** Where a customer wants an i-o-provided experience, it is **Unit** (`emgrafica/unit`): headless, data-driven, themeable per customer through tokens.

## Architecture in one picture

```
            people · teams · organisations
                         │
   surfaces (customer's choice; preferred: Unit)
               portal · catalog · hub · chat · mobile · voice · devices · rooms
                         │
   ┌──────────────────────────────────────────────────────────┐
   │  i-o intelligence: language ↔ intent ↔ plans ↔ actions   │
   │  (LLMs, agents, policies, approvals, memory, audit)      │
   ├──────────────────────────────────────────────────────────┤
   │  i-o API: one model of the organisation                  │
   │  people · assets · requests · knowledge · catalog ·      │
   │  places · events                                         │
   ├──────────────────────────────────────────────────────────┤
   │  connectors: ITSM · HR · identity · asset · procurement  │
   │  · knowledge · finance · IoT/telemetry · messaging       │
   └──────────────────────────────────────────────────────────┘
                         │
            the customer's systems, hardware and buildings
```

The surfaces are clients of the i-o API, never wired to a single vendor's backend. `apps/portal` in this repo is a reference client that proves the API end to end.
