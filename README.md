# Paws on the Cloud – MERN Pet Adoption Platform

A pet adoption website built for a cloud computing training project, based on the
Mythical Mysfits workshop. Visitors can view animals for adoption, vote for their
favourites and reserve one.

**Stack:** MongoDB · Express · React (Vite) · Node.js

## Project structure
```
pet-adoption-mern/
├── package.json            # root scripts (run both apps together)
├── server/                 # Express + Mongoose API
│   ├── server.js           # app entry, DB connection, serves client build
│   ├── seed.js             # sample pets, inserted when the database is empty
│   ├── models/             # Pet.js, Reservation.js
│   ├── routes/pets.js      # REST endpoints
│   └── .env                # PORT and MONGODB_URI
└── client/                 # React app (Vite)
    ├── vite.config.js      # proxies /api to the server
    └── src/
        ├── App.jsx
        ├── api.js
        ├── styles.css
        └── components/     # PetCard, ReserveModal, HowItsBuilt
```

## Requirements
- Node.js 18.11 or newer
- MongoDB running locally (`mongodb://127.0.0.1:27017`) **or** a free MongoDB Atlas cluster

## Run in VS Code
1. Unzip and open the `pet-adoption-mern` folder in VS Code.
2. Open the terminal (Ctrl+`) and install everything:
   ```
   npm run install:all
   ```
3. Check `server/.env`. For MongoDB Atlas, replace `MONGODB_URI` with your connection string.
4. Start the API and the website together:
   ```
   npm run dev
   ```
5. Open http://localhost:5173. The first start adds 8 sample pets to the database.

## API
| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | `/api/pets` | List pets (`?type=Dog\|Cat\|Small`, `?sort=votes`) |
| GET | `/api/pets/:id` | Get one pet |
| POST | `/api/pets/:id/vote` | Add a vote |
| DELETE | `/api/pets/:id/vote` | Take a vote back |
| POST | `/api/pets/:id/reserve` | Reserve a pet. Body: `{ "name", "email" }` |
| GET | `/api/health` | Health check |

## Production build
```
npm run build   # builds client/dist
npm start       # Express serves the API and the built website on port 5000
```

## Taking it to AWS
- **Website:** upload `client/dist` to S3 and serve it through CloudFront.
- **API container:** add a `Dockerfile` for `server/`, push it to ECR and run it on ECS Fargate behind a load balancer.
- **Database:** use MongoDB Atlas, or Amazon DocumentDB (MongoDB compatible).
- **Infrastructure as code and CI/CD:** describe the above with CloudFormation and deploy with CodePipeline.
