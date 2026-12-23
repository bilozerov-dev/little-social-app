# Sims 4 household (v0)

## Feature

A user uploads a Sims 4 household, and their profile shows a **household card**. The card lists:
- the sims, with as much info as possible
- the EA packs used
- the mods/CC used, with download links

## File-format findings (researched 2026-12-01)

- **Upload unit:** a Tray group of files that share an instance id: `.trayitem`, `.householdbinary`, `.hhi` and `.sgi`.
- **Schemas:** EA's real `.proto` schemas can be extracted from `<game install>/Game/Bin/Python/generated.zip`.
- **Packs:** resolve CAS-part IDs against a static index built from the game's DBPF (`.package`) files.
- **Mod download links are mostly not stored in the files.** Of 1,570 sampled mod files, 204 (13%) contain a URL or creator handle, usually a homepage or a credit for stock assets. Links need a crowdsourced or curated catalog, and the extracted URLs can serve as suggestions.

Local paths on the dev machine (Steam/Proton, Linux):
- User data: `~/.local/share/Steam/steamapps/compatdata/1222670/pfx/drive_c/users/steamuser/Documents/Electronic Arts/The Sims 4/` (contains `Tray/`, `saves/`, `Mods/`)
- Game install: `~/.local/share/Steam/steamapps/common/The Sims 4/`

## Decisions

- **64-bit IDs go in signed `bigint`.** Sims 4 IDs (instance IDs, CAS-part IDs, CC hashes) are unsigned 64-bit values, but Postgres `bigint` is signed. Store them reinterpreted as signed: `BigInt.asIntN(64, x)` on write, `BigInt.asUintN(64, x)` on read. We chose this over `numeric(20,0)` because fixed 8-byte keys keep the CAS-part reference table fast.
- **Households are distributed whole**, as the original tray files, the way sites like ModTheSims do it. Extracting a single sim into its own installable household is out of scope.

## Interview angles to keep in mind

Where the parsing runs (client, API, or worker); how big the static reference data (CAS-part index) is; how to design the mod catalog.
