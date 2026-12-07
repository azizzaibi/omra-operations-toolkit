# Omra Operations Toolkit

An open-source, privacy-first operations dashboard for small Umrah travel agencies.

The toolkit runs entirely in the browser and helps an agency track pilgrims, payments, rooming and service complaints without sending data to a server. It is designed for teams that work in French and Arabic and need a simple alternative to expensive travel-management software.

## Features

- Pilgrim registry with package, departure date and room type
- Payment tracking with automatic balance calculation
- Room allocation overview
- Complaint follow-up with priority and status
- Dashboard indicators and quick search
- CSV export for operational reporting
- French and Arabic interface
- Offline-capable: data stays in the browser using `localStorage`

## Try it locally

No installation is required. Download the repository and open `index.html` in a modern browser.

For local development:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Privacy

This application has no backend and does not transmit data. Browser storage is convenient but is not a replacement for an encrypted business database. Do not use the demo for sensitive passport or health information. Export and back up operational data regularly.

## Project status

This is an early-stage community project. The initial release focuses on a practical workflow for small agencies. Contributions from travel professionals, developers and translators are welcome.

## Roadmap

- Import from CSV/Excel
- Configurable currencies and package types
- Printable rooming lists
- Role-based multi-user edition with an optional self-hosted backend
- Additional English and Arabic documentation

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please never include real customer information in issues, screenshots or pull requests.

## License

MIT License. See [LICENSE](LICENSE).

