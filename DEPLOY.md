
# Deployment

## 1) Set env vars
- NEXTAUTH_URL
- NEXTAUTH_SECRET
- GOOGLE_CLIENT_ID / SECRET
- STRIPE_SECRET_KEY
- NEXT_PUBLIC_APP_URL

## 2) Build & run
npm install
npm run build
npm start

## 3) Deploy
- Railway or Fly.io: connect repo, set env vars, deploy
- Or Docker:
  docker build -t swarm .
  docker run -p 3000:3000 --env-file .env swarm

## 4) Domain
- Point domain to your host
- Update NEXTAUTH_URL and NEXT_PUBLIC_APP_URL
