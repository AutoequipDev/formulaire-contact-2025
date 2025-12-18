#!/bin/bash

# Script de monitoring et diagnostic pour le conteneur Docker

CONTAINER_NAME="formulaire-contact-frontend"
LOG_FILE="./docker-monitor.log"

echo "========================================" | tee -a $LOG_FILE
echo "Diagnostic Docker - $(date)" | tee -a $LOG_FILE
echo "========================================" | tee -a $LOG_FILE

# 1. Vérifier si le conteneur existe et son état
echo -e "\n📦 État du conteneur:" | tee -a $LOG_FILE
docker ps -a --filter name=$CONTAINER_NAME --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | tee -a $LOG_FILE

# 2. Afficher les logs récents (dernières 50 lignes)
echo -e "\n📋 Logs récents (50 dernières lignes):" | tee -a $LOG_FILE
docker logs --tail 50 $CONTAINER_NAME 2>&1 | tee -a $LOG_FILE

# 3. Vérifier la santé du conteneur
echo -e "\n💚 Healthcheck:" | tee -a $LOG_FILE
docker inspect --format='{{json .State.Health}}' $CONTAINER_NAME 2>/dev/null | jq . 2>/dev/null || echo "Healthcheck non disponible" | tee -a $LOG_FILE

# 4. Statistiques d'utilisation des ressources
echo -e "\n📊 Utilisation des ressources:" | tee -a $LOG_FILE
docker stats $CONTAINER_NAME --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}" 2>/dev/null | tee -a $LOG_FILE

# 5. Nombre de redémarrages
echo -e "\n🔄 Nombre de redémarrages:" | tee -a $LOG_FILE
docker inspect --format='{{.RestartCount}}' $CONTAINER_NAME 2>/dev/null | tee -a $LOG_FILE

# 6. Vérifier si le port répond
echo -e "\n🌐 Test de connectivité HTTP:" | tee -a $LOG_FILE
if curl -s -o /dev/null -w "%{http_code}" http://localhost:80 | grep -q "200\|301\|302"; then
    echo "✅ L'application répond sur le port 80" | tee -a $LOG_FILE
else
    echo "❌ L'application ne répond pas" | tee -a $LOG_FILE
fi

echo -e "\n========================================" | tee -a $LOG_FILE
echo "Diagnostic terminé - Log sauvegardé dans $LOG_FILE" | tee -a $LOG_FILE
