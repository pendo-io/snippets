# Go to Step by Name

Sends visitors to different steps of a guide based on conditions you choose, referring to steps by **name** instead of by position. Use it on a "routing" step at the start of a guide (or anywhere a guide branches) so the branches keep pointing at the right steps when steps are added, removed, or reordered.

## Files

- `goToStepByName.js`: JS tab of a Custom Code Block on the routing step.

## Setup

1. Add a Custom Code Block to the routing step and paste the code into its JS tab. Put something in the HTML tab too (an empty `<div></div>` is enough); a code block with no HTML renders nothing, so its JS never runs.
2. Hide the routing step by adding this to the CSS tab, so visitors don't see it:

   ```css
   #pendo-base {
       display: none !important;
   }
   ```

   Use a step type without a backdrop (for example a tooltip or banner) for the routing step.
3. Edit `branches`. Each branch has:
   - `step`: the name of the step to go to.
   - `when`: a function that returns `true` when this branch applies. The examples check the URL path and whether an element is on the page; any JavaScript condition works (metadata, poll answers stored earlier, and so on).

   Branches are checked in order, and the first one whose condition is true wins.
4. Set `fallbackStep` to the step name to use when no branch matches, or leave it as `''` to advance to the next step.
5. Make sure each step name resolves to a step (see "How step names are found" below).

## How step names are found

For each name, the snippet looks in two places, in this order:

1. **`stepIdsByName`**, a list of names and step IDs at the top of the snippet. Use this if your steps don't have names in Pendo. The names are only used inside the snippet, so you can choose any you like.
2. **The step's own name, if Pendo stores one** (`name` on each step). The match ignores capital letters and spaces at the start or end.

To check which applies, open a page where the guide is showing, and run this in the browser console. It lists each step's position, ID, and name:

```js
pendo.getActiveGuide().guide.steps.map(function (s, i) { return [i + 1, s.id, s.name]; })
```

If the names come back empty, add the steps to `stepIdsByName` using the IDs from that list.

## Notes

- **Nothing happens in the Visual Design Studio** (`pendo.designerEnabled`), so the routing step doesn't jump while you're editing the guide.
- **Missing or duplicate names don't break the guide.** If a name isn't found, or it points to the routing step itself, the guide advances to the next step and writes a message to the Pendo log. If two steps share a name, the first one is used and a message is logged. Run `pendo.enableDebugging()` in the console to see these messages.
- **A condition that throws an error counts as false**, and the next branch is checked.
- **The conditions are checked once, when the step shows.** If they depend on something that loads later (for example an element a single-page app adds after a moment), check again on a timer for a few seconds before deciding; [`advanceGuideOnElementAppear`](../../advancingGuides/advanceGuideOnElementAppear) shows one way to wait for an element.
- Related snippets: [`goToStepURLCheck`](../goToStepURLCheck) and [`goToStepNoElement`](../goToStepNoElement) branch on a single condition by step number.
