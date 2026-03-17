# Simple Form (Docker)

A minimal Docker setup that serves a contact form. Submissions are saved as JSON files in a Docker volume.

## Architecture

```
custom-server/
├── server.js              # Entry point
├── frontend/
│   ├── index.html         # HTML structure
│   ├── css/
│   │   └── styles.css     # Styles
│   └── js/
│       ├── main.js        # App orchestration
│       ├── apiClient.js   # HTTP transport (submit)
│       ├── top10Service.js # iTunes feed (domain)
│       └── ui.js          # DOM / presentation
├── backend/
│   ├── config/
│   │   └── env.js         # PORT, DATA_DIR, paths
│   ├── routes/
│   │   ├── formRoutes.js  # POST /submit
│   │   ├── pageRoutes.js  # GET /
│   │   └── staticRoutes.js # Static files (css, js)
│   └── app/
│       └── server.js      # HTTP server setup
├── Dockerfile
└── Makefile
```

## Run

```bash
make run
```

Then open **http://localhost:8080** in your browser.

- **Submit** saves the form as JSON on the server (in the volume) and triggers a download.
- **Top 10** loads the iTunes top 10 songs client-side and displays them.

## Makefile

| Target     | Description                    |
|------------|--------------------------------|
| `make build` | Build the Docker image       |
| `make run`   | Build and run container     |
| `make down`  | Stop and remove container   |
| `make logs`  | Follow container logs       |
| `make clean` | Remove image and volume     |
