/**
 * Host half of the DSH Atlas plugin.
 *
 * The plugin's panel is a browser-side module; this half only declares the
 * plugin's durable settings so that the Harness can expose them on its
 * Settings page and persist them in the active profile.
 */

import z from '@deepseek-ai/schemastery'

/** Settings namespace owned by Atlas; it matches the profile entry id. */
export const ATLAS_SETTINGS_NAMESPACE = 'atlas'

/** Outline window sizes offered by the settings row, in turns. */
export const OUTLINE_LIMIT_VALUES = ['25', '50', '100', '200', '500']

/** When a completed jump collapses the right sidebar. */
export const COLLAPSE_MODE_VALUES = ['fullscreen', 'always', 'never']

/** Tabs the panel can open on. */
export const DEFAULT_TAB_VALUES = ['outline', 'prompts']

/**
 * Durable Atlas settings. Every field is volatile, so the Settings page can
 * edit it and the browser scope reads the same values.
 */
export const Config = z.object({
  /** How many of the most recent turns the outline renders at once. */
  outlineLimit: z.union([...OUTLINE_LIMIT_VALUES]).default('100').volatile(),
  /** Whether a jump collapses the right sidebar. */
  collapseMode: z.union([...COLLAPSE_MODE_VALUES]).default('fullscreen').volatile(),
  /** The tab the panel opens on. */
  defaultTab: z.union([...DEFAULT_TAB_VALUES]).default('outline').volatile(),
  /** Whether the outline shows the reply preview under each prompt. */
  showResponses: z.boolean().default(true).volatile(),
})

/**
 * Register the plugin's settings with the Harness settings service.
 *
 * The business plugin runs without Settings; the optional child only adds the
 * editable form.
 * @param ctx Plugin context used for optional settings presentation.
 */
export function apply(ctx) {
  ctx.inject(['settings'], (child) => { child.effect(() => child.settings.configure({ auto: false }, ctx.fiber)) })
}
