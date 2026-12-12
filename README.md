# DSH Atlas

> Session outline + local prompt library — an Ophel Atlas style panel for DeepSeek Harness.

English | [中文](README.zh.md)

DSH Atlas adds a right-sidebar panel to the **Desktop** and **Web** builds of DeepSeek Harness, turning long, multi-turn conversations into a workspace you can **navigate, search, and reuse**:

- **Outline** — every turn of the current session in a list; click one to jump straight to it.
- **Prompts** — a personal library of prompts with variables, tags, search, and one-click insertion.

The plugin is **UI only**: it adds no model-facing tools, changes no agent behavior, and uploads nothing.

---

## What it adds

| Capability | Detail |
| --- | --- |
| Live session outline | Built on DSH's `turnOutline` projection; it updates as the conversation grows, with no manual refresh |
| Turn navigation | Prefers DSH's own turn navigation, falls back to visible chat rows, and offers **Retry** when a jump fails |
| Latest N turns | Only the latest 100 turns render, so long sessions stay responsive; **Show more** reveals earlier turns |
| Prompt library | Create, edit, delete, search, tag, copy, and insert prompts |
| Variable placeholders | Write `{{variable}}` in a prompt; Atlas asks for the values before inserting |
| Cross-window sync | Same-origin windows merge prompt changes instead of overwriting each other |
| Storage safeguards | Falls back to memory when storage is unavailable and preserves unreadable data instead of overwriting it |
| Fullscreen aware | On narrow or fullscreen sidebars a jump collapses the sidebar so the chat stays visible |
| Personalization | Four parameters, adjustable in the panel or on the Settings page, stored in the profile configuration |

---

## Install

### A. From the plugin market (recommended)

1. Open the **Plugins** page in DSH and switch to the **Discover** tab.
2. If you have no index source yet, choose **Add index source** (the toolbar offers **Manage index sources…**) and add:

   ```
   https://raw.githubusercontent.com/fearlesman/dsh-atlas/main/plugin-index.json
   ```

3. Search for **Atlas**, choose **Install** on the card, and confirm.

### B. Straight from GitHub

```bash
# inside your DSH profile directory
pnpm add "git+https://github.com/fearlesman/dsh-atlas.git#v0.1.0"
```

Then enable **DSH Atlas** under **Plugins → Installed**.

### C. From a local checkout

Use **Plugins → Add plugin** and point it at the directory. There is no build step:

```
dsh-atlas/
├── package.json        # package metadata and the dsh.client configuration
├── cordis.patch.yml    # the Host-side plugin row
├── index.js            # Host half (empty; the UI lives in the Client)
├── client.js           # all of the panel logic
├── locale/             # market titles and descriptions (en / zh)
├── icon.svg            # artwork
└── README.md / README.zh.md
```

---

## Open the panel

Any of these three works:

1. **The `Atlas` button beside the composer** — click it and the right sidebar expands.
2. **The right sidebar guide** — open the sidebar (the small arrow in the conversation header corner) and pick **Atlas** from the guide cards.
3. **A shortcut** — `⌘⌥B` by default (`Ctrl+Alt+B` on Windows and Linux); the web build defaults to `⌘⇧B` (`Ctrl+Shift+B`). Shortcuts are configurable.

The panel has two tabs; the arrow keys switch between them.

---

## Personalization

Four parameters shape the panel. Both entry points edit the same configuration:

- **In the panel** — the gear button in the header opens the settings inline.
- **On the Settings page** — **Settings → General → Atlas** (available in Desktop and Web).

| Setting | Values | What it changes |
| --- | --- | --- |
| Outline turns shown | 25 / 50 / 100 / 200 / 500 | How many turns the outline renders at once. Lower it for very long sessions |
| Collapse the sidebar after a jump | Only when fullscreen / Always collapse / Never collapse | Whether the right sidebar collapses after you jump to a turn |
| Default panel tab | Outline / Prompts | Which tab the Atlas panel opens on |
| Show reply previews | On / Off | Whether each outline entry shows a preview of the assistant reply |

The settings live in the **current profile's configuration** (not in browser storage), so they travel with the profile and can be inspected or reset from **Settings → Configuration editor**. Changes apply immediately; no restart needed.

---

## Outline tab

Each row in the outline is one **turn** of the conversation:

- The left side shows `#turn`, the right side your **prompt preview** with the **reply preview** under it.
- **Click any row to jump** to that turn. Atlas hands the jump to DSH's own turn navigation first, so DSH handles history paging.
- With a fullscreen or narrow sidebar, a jump collapses the sidebar; the **View in chat** button in the header does the same on demand.

### Status messages

| Message | Meaning |
| --- | --- |
| Send a message and the session outline will appear here. | The session has no navigable turns yet |
| Session outline is unavailable in this DSH configuration. | The profile does not mount `@deepseek-ai/dsh-session-turn-outline` |
| Jumping… | Locating the target turn |
| Could not jump to this turn. Try again. + **Retry** | The jump failed; **Retry** tries again |
| Jumped to the turn. | The jump finished |
| Handed off to DSH turn navigation; opening the chat. | DSH is completing the jump |
| Jumped and collapsed the sidebar. | The jump finished and the fullscreen sidebar collapsed |

### The latest N turns

Long sessions render only the **latest 100 turns**, and the list is labelled "Showing the latest 100 turns". **Show more** reveals 100 more at a time. New turns appear automatically.

---

## Prompts tab

### Create and edit

1. Choose **New prompt**.
2. Fill in three fields:
   - **Prompt title** — leave it empty and it becomes "Untitled prompt".
   - **Prompt content** — `{{variable}}` placeholders are supported.
   - **Tags** — comma separated, optional.
3. Choose **Save**. **Edit** reopens any saved prompt.

### Variable placeholders

Write `{{variable}}` inside a prompt:

```
Translate these requirements into English: {{requirements}}
```

Choosing **Insert** opens a **Fill in variables** form; fill the values, choose **Insert** again, and the placeholders are replaced.

### Insert and copy

| Action | Behavior |
| --- | --- |
| Insert | Places the prompt at the composer caret. If the composer is unavailable, Atlas says "The composer is unavailable. Use Copy instead." and **never overwrites your draft** |
| Copy | Writes to the clipboard only |
| Edit | Opens the editor |
| Delete | First click turns into **Confirm delete**; a second click removes it |
| Clear all | Empties the library; also a two-step confirmation (**Clear all** → **Confirm clear**) |

### Search

The search field matches **titles, content, and tags**, case-insensitively. No match shows "No matching prompts."

### Cross-window sync and storage problems

- Windows on the same DSH origin **sync with each other**: a change made elsewhere shows up as "Prompts updated from another window" and is merged.
- When browser storage is unavailable, prompts stay in memory only, the panel says so, and nothing is written to disk.
- If stored data cannot be read, the panel says "Stored prompts could not be read. The original data is preserved; clear it to rebuild." and offers **Clear invalid data** — the original data is kept until you confirm.

---

## Data and privacy

- Prompts live in the **browser local storage of the current DSH origin**, under the key `dsh.atlas.prompts.v1`.
- **Same-origin windows share** one library. The data is **not encrypted** and **not account-scoped**.
- The plugin **uploads nothing** and has no analytics; it writes to the clipboard only when you choose **Copy**.
- The plugin adds no model tools, changes no system prompt, and does not affect agent behavior.
- To remove everything: **Clear all** → **Confirm clear**, or delete the site's local storage in the browser.
- ⚠️ Do not store secrets, keys, or passwords in the prompt library.

---

## Compatibility

- Requires **DSH ≥ 0.2**. The official Web and Desktop bundles already mount the session outline projection, so it works out of the box.
- A trimmed profile without `@deepseek-ai/dsh-session-turn-outline` shows an explicit unavailable message in the outline tab; the prompt library is unaffected.

## FAQ

**Q: There is no Atlas button next to the composer.**
A: The button appears only on a **main** session composer, never on a subagent composer. Install the plugin and refresh the page once.

**Q: Clicking an outline row does nothing.**
A: Check the message: "Could not jump to this turn" can be retried, while "outline is unavailable" means the profile lacks the outline projection.

**Q: Insert does not put anything in the composer.**
A: When the composer is busy the plugin refuses to write into it — use **Copy** and paste manually.

**Q: My prompts disappeared on another machine.**
A: Prompts are local only and are not synced to the cloud. Copy the JSON out of browser storage, or keep a manual copy.

## Uninstall

Remove **DSH Atlas** under **Plugins → Installed**. Removing the plugin does not delete the stored prompts; clear them from the browser if you want them gone.

## Development

```bash
git clone https://github.com/fearlesman/dsh-atlas.git
cd dsh-atlas
pnpm install   # installs @deepseek-ai/schemastery, used by the Host settings schema
```

There is no build step: the source is the runtime `client.js`. Point **Plugins → Add plugin** at the directory and refresh DSH to see changes.

Publishing to the plugin market only needs a `plugin-index.json` at the repository root; its format is documented by DSH's `dsh-plugin-market-index` package.

## License

MIT
