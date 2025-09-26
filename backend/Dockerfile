# Usa Node 22
FROM node:22

# Cartella di lavoro dentro il container
WORKDIR /app

# Copia package.json e package-lock.json per installare dipendenze
COPY package*.json ./

RUN npm install

# Copia tutto il codice
COPY . .

# Esponi la porta del backend
EXPOSE 3001

# Comando di avvio
CMD ["node", "server.js"]
