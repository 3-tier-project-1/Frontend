FROM node:18
WORKDIR /app

# React bakes env vars at BUILD time — must pass as ARG
# REACT_APP_* vars are injected during npm install / npm start compile step
# Setting them in docker-compose environment: block does NOT work at runtime
ARG REACT_APP_API_URL=/api
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# HOST=0.0.0.0 is required so the dev server listens on all interfaces inside Docker
ENV HOST=0.0.0.0

COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
