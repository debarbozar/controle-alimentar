# Diário Alimentar

Backend REST em **FastAPI + SQLite** separado do frontend estático (**HTML/CSS/JS modular + Chart.js**), pronto para rodar com Docker Compose ou localmente.

## Estrutura

```
diario-alimentar/
├── index.html               # Interface completa
├── assets/
│   ├── css/app.css           # Estilos da interface completa
│   └── js/
│       ├── app.js            # Interações e renderização
│       ├── supabase.config.js
│       └── tailwind.config.js
├── backend/
│   ├── app/
│   │   ├── main.py          # App FastAPI + CORS
│   │   ├── database.py      # SQLite + seed automático
│   │   ├── schemas.py       # Contratos Pydantic v2
│   │   ├── seed_data.py     # Dados reais da planilha v3 + 10 ideias extras
│   │   └── routers/         # menu, logs, planner, shopping
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── index.html
│   ├── css/styles.css
│   ├── js/api.js            # Client REST desacoplado
│   ├── js/app.js            # UI e interações
│   ├── nginx.conf           # Proxy reverso /api -> backend:8000
│   └── Dockerfile
└── docker-compose.yml
```

`index.html` agora contém apenas a estrutura da página e carrega seus estilos e scripts de `assets/`. A interface da raiz preserva o armazenamento local e a sincronização opcional com Supabase; a aplicação Docker em `frontend/` usa a API FastAPI com SQLite.

## Subir com Docker (recomendado)

```bash
docker compose up --build
```

- Frontend: `http://localhost:8080`
- Backend API / Swagger Docs: `http://localhost:8000/docs`

## Rodar sem Docker

### Backend
```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
python3 -m http.server 8080
```

## Endpoints principais

- `GET /api/meta` · `GET /api/menu` · `GET /api/fruits` · `GET /api/guidelines` · `GET /api/supplements`
- `GET /api/logs/{YYYY-MM-DD}` · `PUT /api/logs/{YYYY-MM-DD}` · `GET /api/logs/month/{year}/{month}`
- `GET /api/planner` · `PUT /api/planner`
- `GET /api/shopping` · `POST /api/shopping` · `PATCH /api/shopping/{id}` · `DELETE /api/shopping/{id}`
