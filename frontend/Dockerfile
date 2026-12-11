FROM node:20-alpine

WORKDIR /app

# package.json ve package-lock.json dosyalarını kopyala
COPY package*.json ./

# Bağımlılıkları yükle
RUN npm install

# Tüm kaynak kodları kopyala
COPY . .

# Vite'ın dışarıya açılması için host ayarı
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]