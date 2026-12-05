# Changelog

## 0.1.0-dev.26

- Support Essence20 6.0.7, which Foundry refused to enable the module on. The system moved the Power, daily-use, item-use, action-economy and named-action helpers; the HUD now loads them from their new locations.
- Require Essence20 6.0.7 or later 6.x instead of exactly 6.0.3-beta, so a system update no longer disables the module in Foundry.
- Report at startup, by name, any Essence20 internal the HUD relies on that a system update has moved or removed.

## 0.1.0-dev.25

- Support Argon Core 5.1.0: Morph and Return now redraw the HUD, which Core 5.0.2 and later no longer do when the same actor is re-bound.
- Keep the name of Argon Core 5.1's icon-only Conditions drawer tab for keyboard and screen-reader use, and make its condition rows keyboard toggles that report their state.
- Check actor ownership before the Conditions tab changes a condition.
- Stop keyboard activation firing once per earlier redraw of a HUD button.
- Publish releases from a version tag, behind one fixed manifest URL, so Foundry's Update button finds new versions.

## 0.1.0-dev.23

- Read Power daily-use limits from the beta system, including modified limits.
- Match the beta actor sheet's skill-roll dataset and make disabled weapon effects keyboard accessible.
- Publish the staged issue map and live acceptance matrix.

## 0.1.0-dev.22

- Resolve action allowance labels and clarify system-provided turn budgets.
- Add original sigils for generic weapon, Power, and utility art while keeping custom art.
- Check actor ownership before target selection and info/Power use.
- Improve keyboard labels, focus, portrait cues, and readable scale guidance.

Live action, Morph, and permissions checks remain open in the acceptance matrix.

## 0.1.0-dev.21

- Read the beta system's prepared action budgets and expose native turn actions during combat.
- Add Power availability, tracked daily uses, action details, and keyboard access to HUD controls.
- Add the default occult theme, original vector seals, and per-client appearance settings.
- Improve tooltip text handling and correct the Essence20 compatibility message.

This is a development preview. Native action, Morph, and visual workflows still require live testing before 1.0.

## 0.1.0-dev.20

- Adapt the HUD to Essence20 6.0.3-beta and Foundry 14.
