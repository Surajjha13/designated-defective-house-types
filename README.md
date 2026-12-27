# Designated defective house types in the UK

Search the house types that were officially listed as defective: 24 in England and Wales, 12 in Scotland. Six types people often ask about that were never on either list are included and marked.

**Use it here: https://surajjha13.github.io/designated-defective-house-types/**

It runs in the browser with no dependencies, no analytics and no server.

## What designated means

The Housing Defects Act 1984, later Part XVI of the Housing Act 1985, let the government name house designs with a defect built into them. In practice these were precast reinforced concrete (PRC) systems whose steel can rust inside the concrete.

The designation covers the design, not the condition of one house. Many were repaired, and a repaired house with the right certificate is treated very differently by lenders.

## Where the lists come from

- England and Wales: the 24 types named in [Hansard on 2 December 1993](https://api.parliament.uk/historic-hansard/written-answers/1993/dec/02/defective-housing). The same answer names five with no repair scheme that met the legislation.
- Scotland: the 12 types in the [Scottish Government's 2018 guidance](https://gov.scot/publications/defective-designation-repeal-guidance). Scotland repealed its designations on 30 July 2018.

Names are kept as written, so Orlit and Blackburn Orlit are separate rows. A type that is missing here can still be non-standard construction. Only a survey can say what a house is made of.

If you are not sure which type you have, [find your construction type](https://nonstandardhouses.co.uk/guides/find-your-construction-type/) goes by what you can see. For borrowing, see [what lenders' published criteria say](https://nonstandardhouses.co.uk/lenders/).

## Data files

| File | Rows | What it holds |
|---|---:|---|
| `data/house-types` (`.csv`, `.json`) | 37 | Name, construction, each designation, and whether a repair scheme existed in 1993 |

## Use the code

Plain ES modules for browsers and Node 18+. `npm test` runs the tests.

```js
import { readFile } from 'node:fs/promises';

const types = JSON.parse(await readFile('data/house-types.json'));
types.filter((t) => t.designated_england_wales).length; // 24
```

## License

Code: [MIT](LICENSE). Data files in `data/`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with credit to [Non-Standard Houses](https://nonstandardhouses.co.uk/). Made by the author of [Non-Standard Houses](https://nonstandardhouses.co.uk/).
