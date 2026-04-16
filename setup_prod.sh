#!/bin/bash

# --- 1. Construir e iniciar contenedores ---
echo "🚀 Iniciando Docker Compose para Producción..."
docker compose -f docker-compose.prod.yml up -d --build

# --- 2. Esperar a que la base de datos esté lista ---
echo "⏳ Esperando a que el contenedor de la base de datos se estabilice (15s)..."
sleep 15

# --- 3. Ejecutar Migraciones de Prisma ---
echo "🔄 Ejecutando migraciones de base de datos..."
docker exec agenda_app_prod npx prisma db push

# --- 4. Cargar Datos Iniciales (Usuarios y Slots) ---
echo "🌱 Cargando usuarios y horarios..."
docker exec agenda_app_prod npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed_prod.ts

echo "✅ DESPLIEGUE COMPLETADO EXITOSAMENTE"
echo "🌐 Acceso: https://intratur.guanajuato.gob.mx/agendamtto"
echo "🔑 Admin: https://intratur.guanajuato.gob.mx/agendamtto/admin"
