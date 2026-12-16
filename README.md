# AUTP Official Website (`autp-protocol.github.io`)

Official website for **Agent UI Tree Protocol (AUTP)**, deployed via GitHub Pages at <https://autp-protocol.github.io/>.

## Highlights

- **Obsidian Dark Brand Design**: Aligned with the official AUTP visual identity and 3-slice cursor-tree emblem.
- **Bilingual (`EN` / `简体中文`)**: Instant client-side language toggle persisted in `localStorage`.
- **Live `@autp/dom` Playground**: Loads the real `@autp/dom` browser bundle (`vendor/autp-dom.global.js`) to compile live DOM elements into `# AUTP/0.1 rev=N` Compact DSL, dispatch node-scoped actions, and demonstrate revision guards and risk policy gates.
- **Verified AUTP-Bench Metrics**: Grounded in the frozen `AUTP-Bench v0.1` (`paper/core/arxiv-v1`) evaluation suite.

## Local Preview

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## License

Dual-licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE).
