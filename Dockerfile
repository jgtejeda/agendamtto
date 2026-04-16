# Usa una imagen de Node.js ligera
FROM node:18-alpine

# Directorio de trabajo
WORKDIR /app

# Instala librerías necesarias para Prisma en Alpine
RUN apk add --no-cache libc6-compat openssl

# Copia los archivos de configuración
COPY package*.json ./
COPY prisma ./prisma/

# Instala dependencias
RUN npm install

# Copia el resto de la aplicación
COPY . .

# Genera el cliente de Prisma
RUN npx prisma generate

# Expone el puerto 3000
EXPOSE 3000

# Comando para iniciar en modo desarrollo (puedes cambiarlo a production después)
CMD ["npm", "run", "dev"]
