# Wiser Schedule Card

A Home Assistant dashboard card for managing schedules provided by the [Wiser Home](https://github.com/asantaga/wiserHomeAssistantPlatform) integration. Browse schedules or open the device Overview to manage assignments and daily time slots.

Originally created by [Mark Parker (@msp1974)](https://github.com/msp1974).

## Installation and updates

Wiser Schedule Card is installed and updated automatically through the [Wiser Home](https://github.com/asantaga/wiserHomeAssistantPlatform) integration’s update mechanism. Use the main integration to manage card updates; no separate card installation, JavaScript download, or manual dashboard resource version change is needed for normal releases.

The integration detects the installed card’s version and manages its dashboard resource URL. After an update, refresh your browser or reopen the Home Assistant app if it still displays the previous version.

Add **Wiser Schedule Card** through the dashboard card picker and select the Wiser hub in the editor, or use YAML:

```yaml
type: custom:wiser-schedule-card
hub: your_hub_name
```

### Testing a development build

To test a development version, replace the bundle in your Wiser Home installation.

Development versions are detected automatically too. Do not manually edit the dashboard resource URL or its version query string.

1. Run `npm run build:dev` to produce `dist/wiser-schedule-card.js`.
2. Replace the integration’s `config/custom_components/wiser/frontend/wiser-schedule-card.js` with that bundle.
3. Reload the Wiser integration or restart Home Assistant so the integration detects the new bundle version and updates its existing dashboard resource.
4. Refresh your browser or reopen the Home Assistant app.

Keep a single resource entry for the schedule card. An integration update may replace the development bundle with its included release version.

## Rooms and schedules

The **Overview** screen groups available controls into **Heating**, **Hot water**, **Lighting**, **Shutters**, **On/Off**, and **Moments**. Its toolbar switches between Schedules and Overview. Empty sections are hidden. Tiles show room or device names and their assigned schedules. Moments open the corresponding Home Assistant button controls; they are preset actions, not weekly schedule editors. Use Home Assistant automations for timed activation. Moment discovery is restricted to the selected Wiser hub and requires access to the entity/device registries.
Select a room to see its toolbar, schedule-name assignment chooser, and full weekly timeline:

- **Back arrow:** return home.
- **Pencil:** edit the timeline directly on the room screen; save/cancel buttons appear while editing.
- **Rename, copy, and delete:** manage the current schedule.
- **Plus:** create a schedule.
- **Check mark:** assign the selected schedule to this room.

Selecting an option does not change the assignment until you press the check mark.
Only compatible heating schedules appear in the room chooser. Rooms without an assignment
remain visible. Shared schedules are labelled because editing their times affects every
room using them. Read-only users can view schedules but cannot assign or create them.

### Editing a period

Select a period in edit mode, then tap its blue start or end time label to enter a time in five-minute increments. Changing the end also moves the next period’s start. You can still drag the timeline handles. Sunrise, sunset and the last boundary of the day follow their existing schedule rules.

Save in the time dialog to apply the edit to the draft, then save the schedule to send it to the hub.

## Read-only tariffs

A **Tariffs** button is always visible in the existing Schedules and Overview toolbar. It is greyed out and disabled when tariff data is unavailable. It opens a read-only view in both the dashboard card and schedules panel, with **Today**, **Forecast** and **History** tabs, stepped price charts and an accessible list of interval times and prices. The chart shows local time horizontally, price per kWh vertically, and a dashed current-time marker for the current day. The current interval is highlighted in the table and live data refreshes with the hub. No additional card or configuration is needed.

Times follow Home Assistant’s timezone and time-format preferences, including daylight-saving changes. Prices retain zero and negative values and use the currency supplied by the integration: Home Assistant’s currency by default, or the hub-specific **Configure → Tariffs → Currency override**. This changes currency labels, not exchange rates or prices. All tariff views remain read-only for administrators too.

The tariff view is available with Wiser Home 2027.01.0 on supported hubs that supply tariff data. The tariff button is disabled when data is unavailable. Connection errors show a retry action; missing intervals have an explicit empty state.

### Tariff history

Choose **History** and use Home Assistant’s native History date/time range picker, including its presets and previous/next range buttons. History shows the entire selected range in one continuous stepped chart, with local dates and times on its axis and in the interval table. Historical currency changes remain separate to avoid combining different units on one price axis. History uses the selected hub’s current-price sensor, discovered through its registry metadata, so renaming the entity is supported. The sensor must have been recorded in Home Assistant; the card cannot reconstruct prices from before recording began.

Below the range chart, **Daily averages** shows a duration-weighted price for each HA-local calendar day. Missing readings are excluded rather than treated as zero. Coverage is measured against the full local day (including 23/25-hour DST days); incomplete recordings, today and partial-day selections are marked **Partial**. Days without readings show no average. Averages using older hourly statistics are labelled accordingly, and different historical currencies remain separate.

The card queries the exact selected range of Recorder states **without downsampling**. Every recorded price change keeps its timestamp, including changes within an hour. It does not assume a ten-day retention period: if you keep 60 days, detailed data is used throughout those 60 days wherever available. The initial carried state is requested and queries ending in the future stop at the current time.

If Recorder data begins partway through the range, hourly long-term statistics are requested **only for the older prefix** and clipped at the first Recorder timestamp. When no detailed states exist for that range, available hourly statistics are used. Hourly means are shown with a dashed price line and labelled **Hourly averages** in the legend and table. They do not preserve exact tariff boundaries. Unknown/unavailable gaps within detailed history remain gaps; statistics never replace or fill the newer Recorder portion. A failed Recorder request shows an error instead of silently switching to hourly data.

History respects HA’s timezone and 23/25-hour daylight-saving days. Historical units are retained from recorded attributes or statistics metadata; changes of currency/unit are shown in separate charts and are never converted or relabelled using today’s currency. If no unit was recorded, it is labelled accordingly. Recorded history represents observed sensor updates, not an import of the original app’s past tariff schedules. This view only reads HA history and statistics; it does not import, write or change Recorder retention settings.

## Configuration

The visual editor provides hub, schedule, layout, appearance, and permission settings. Existing configuration keys remain supported.

| Option              | Default             | Purpose                                                              |
| ------------------- | ------------------- | -------------------------------------------------------------------- |
| `name`              | `Wiser Schedule`    | Card title.                                                          |
| `hub`               | Integration default | Select a hub; use the editor for installations with multiple hubs.   |
| `selected_schedule` | Unset               | Open one schedule directly, formatted as `Heating\|1` (type and ID). |
| `view_type`         | `default`           | Room tiles; `list` shows room rows.                                  |
| `theme_colors`      | `false`             | Use theme colours for schedule time slots.                           |
| `display_only`      | `false`             | Hide editing actions.                                                |
| `admin_only`        | `false`             | Show editing actions only to administrators.                         |
| `hide_card_borders` | `false`             | Remove the outer card border for stacked layouts.                    |

Legacy `show_badges` and `show_schedule_id` settings are ignored; their schedule-list view has been removed.

Permission options control the card interface. The integration and Home Assistant remain responsible for authorising service calls.

## Development

Use Node.js 24 (see `.nvmrc`).

```sh
npm ci
npm run build
```

The build runs Prettier before checking TypeScript and writing `dist/wiser-schedule-card.js`. Local builds apply formatting automatically. CI checks the committed source and stops if it needs formatting. Dependencies are pinned by the committed lockfile.

```sh
npm start             # Watch source; serve the bundle at http://127.0.0.1:5000
npm run typecheck     # TypeScript validation
npm run format       # Format source and configuration
npm run format:check # Check formatting without changing files
npx playwright install chromium
npm test             # Browser regression checks; run npm run build first
```

Browser checks use mocked Home Assistant elements and Wiser WebSocket responses. They cover loading and error states, empty schedules, navigation, mobile layout, configuration changes, and subscription cleanup. Validate the built card in a real Home Assistant dashboard before release, including saving/copying schedules and device assignments.

## Development builds for testing

The standard build uses the version in `package.json`. To create a numbered development build, run the following command.

```sh
npm run build:dev
```

For example, from `2.1.11` the first development build is
`2.1.12-beta.1-dev.1`, followed by `2.1.12-beta.1-dev.2`. After
`2.1.12-beta.1`, development continues as `2.1.12-beta.2-dev.1`.
Each build writes `dist/wiser-schedule-card.js` with that version embedded in the
card, plus `dist/build-info.json` containing the version and dashboard resource URL.
The command prints the URL for reference; the integration sets it automatically, including the development build number. No manual resource changes are needed. For example:

```text
/wiser/wiser-schedule-card.js?v=2.1.12-beta.1-dev.1
```

Copy `dist/wiser-schedule-card.js` over the integration’s
`config/custom_components/wiser/frontend/wiser-schedule-card.js`, then reload the
Wiser integration or restart Home Assistant. The integration detects the embedded
build version and updates the existing dashboard resource URL automatically.
Refresh your browser or reopen the Home Assistant app to load the new build.
The Wiser integration provides the `/wiser/` route. The build command only creates the local bundle; it does not
upload it to Home Assistant.

`npm start` also increments the dev number on each successful watch rebuild.
Successful builds update the version in `package.json`; failed builds do not consume
a number. `npm run build` removes the trailing `-dev.N` to prepare the current
stable or beta target. `npm run build:release` removes both the development and
beta suffixes to prepare the final stable release. Release and dev builds both
replace the bundle in `dist`.

## Modernisation

- Responsive schedule tiles, theme-aware styling, keyboard focus indicators, and semantic list headers.
- Standard form controls in the configuration editor, replacing the legacy Material wrappers.
- Reactive integration readiness and explicit loading/error states, with retry on the overview.
- Empty installations can create their first schedule from the overview.
- Simplified ES module build, reproducible installs, and corrected release asset upload.

## Licence

[MIT](LICENSE).

### Wiser Home

The home page groups available controls into Heating, Hot water, Lighting, Shutters, On/Off, and Moments. Empty device sections are hidden. Room and device tiles show the assigned schedule and open its controls; schedule choices are limited to compatible types. Hot water opens its fixed schedule, with copy and delete disabled. Moments open Home Assistant controls and can be timed using Home Assistant automations. The home toolbar switches between Schedules and Overview; + is dimmed where adding a schedule is unavailable.

Creating a schedule from a room or device offers only its compatible schedule types. A single supported type is selected automatically, so you only need to enter the schedule name.

Forms use native browser buttons, text fields, range sliders and checkboxes, styled with Home Assistant theme colours. Home Assistant card, icon and dialog containers remain for dashboard integration.

Creating a schedule from a room or device automatically assigns it to that room or device and opens the new schedule in edit mode. Existing schedules can also be selected and edited before assigning them.

The schedule chooser uses Home Assistant’s native selector, loaded explicitly on first use. The chooser and create/rename name fields are limited to 420px and shrink to fit smaller screens.

The detail toolbar can export the selected schedule as a versioned JSON file and import a compatible export. Import validates the file and opens an editable draft; Save applies its times and settings to the current schedule while preserving its name and assignments.

Smart-plug tiles choose a regional socket icon using Home Assistant’s configured country. Unset or unmapped countries use a generic plug icon; browser language does not determine the socket type.

### Home screen selection

In the card editor, **Home screen → Schedules / Overview** chooses the starting view. Schedules is the default. Schedules groups schedule tiles into Heating, Hot water, Lighting, Shutters, and On/Off sections, with empty sections hidden and names sorted within each category; selecting one opens editing and a multiple-selection HA device picker containing compatible rooms or devices. **Apply assignments** adds or removes the selected schedule’s assignments without deleting schedules. Hot water retains its fixed assignment. Changing Home screen clears a pinned schedule so the chosen home screen can appear. YAML: `home_screen: schedules` or `home_screen: overview`.

**Overview Details → Show / Hide** appears and applies only when Overview is the configured home start page (default Show). When starting on Schedules, opening Overview from the toolbar always shows details. Hide starts each device collapsed, keeping its name and assigned schedule visible. Tap the device icon to expand or collapse its extra information; tap the name or arrow to open its schedule. YAML: `overview_details: false`. Existing `home_screen: devices` settings migrate to Overview.

The home toolbar switches between **Schedules** and **Overview** without changing the saved home-screen preference. Clicking the active **Overview** icon expands all device details if any are collapsed, or collapses them all if every device is expanded. Overview shows each room/device’s assigned schedule, ID, type, and next programmed day, time and setting in Home Assistant’s timezone. The next-change rows show planned schedule values. Heating room details also show live schedule status and heating activity from the matching Wiser climate entity. The HA mode selector changes Auto / Manual / Off, and Resume schedule cancels supported temporary overrides. Controls respect display-only and admin-only settings. If the climate entity cannot be matched uniquely within the selected hub, status is unavailable and no controls are shown. Open a device to view or edit its schedule; Back returns to Overview. Unassigned devices remain visible.

The visual editor omits the legacy Title, pinned Schedule, and Layout fields. Existing YAML settings remain readable for compatibility.

Use **Hide card background** in Appearance to make the outer card transparent. This is independent of **Hide card borders**. YAML: `hide_card_background: true`.

### Wiser sidebar panel

The card bundle also registers `wiser-schedules-panel`. Its source is `src/wiser-schedules-panel.js` and it is released with the card so both use the same editor API. The Wiser integration registers the sidebar route and saves panel preferences in its config entries through `wiser/panel/configure`. Dashboard cards retain their own configuration. Updates to the card and panel are handled together by the main integration’s update mechanism.

Compiled card builds include a `WISER-CARD-VERSION` comment containing the card name and build version. The Wiser integration reads this marker to update the resource URL automatically, without relying on minified variable names or editor text.

## Build commands

Run from this repository with Node dependencies already installed:

```sh
node scripts/build.mjs --dev
node scripts/build.mjs --release
```

The dev command advances the development version; the release command prepares
its final release version. `npm run build:dev` and `npm run build:release` call
these same scripts. Builds use the existing Rollup configuration and versioning.

## Smart schedules

With Wiser Home 2027.01.0, the **Smart schedules** toolbar button opens
read-only plans generated by supported hubs. Weekly schedules remain editable
in the regular Schedules view. Smart plans use the same tile component as
ordinary schedules, grouped into Smart plugs and EV chargers, with ID
summaries. Selecting a tile
opens a detail view using the existing schedule slot renderer and time bar, with
dated rows, linked devices, reported state, expiration and hub timezone. An
expired plan is marked
as expired even when no further hub update arrives.

**Automatic control** means `selfManagement`, not a promise that a device is on
or a car is charging. **Consumption forced off** means `consumptionForceOff`.
Unknown states retain the hub's original label. Use the Schneider Electric Wiser
Home app to configure Smart modes.

Generated plans have no assignment selector or device-control button. Use the
existing Home Assistant entity controls to override a device. No Add, Save,
Delete, Copy, Assign or Export controls are offered for generated plans. With
no reported plans, the view explains that regular weekly schedules are available
in Schedules.

Run `node tests/smart-schedules-browser.cjs` after building to exercise navigation,
hub-local timestamps, device grouping, expiry, unknown states, mobile layout and
empty/error/retry behaviour using fixtures without physical devices.
