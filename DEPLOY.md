# Guide de Déploiement Docker

## Configuration Auto-Restart & Logs

Votre application est configurée pour :
- ✅ **Redémarrer automatiquement** en cas de crash (`restart: always`)
- ✅ **Logs persistants** avec rotation automatique (3 fichiers de 10 Mo max)
- ✅ **Healthcheck** qui vérifie l'état toutes les 30 secondes
- ✅ **Limites mémoire** pour éviter les crashs (max 1 Go)

## Démarrage

```bash
# Lancer l'application
docker-compose up -d --build

# Vérifier que ça tourne
docker ps
```

## Voir les Logs

### Logs en temps réel
```bash
docker-compose logs -f
```

### Logs avec timestamp
```bash
docker-compose logs -f --timestamps
```

### Logs des 100 dernières lignes
```bash
docker logs --tail 100 formulaire-contact-frontend
```

### Logs depuis une date
```bash
docker logs --since 2024-01-01T10:00:00 formulaire-contact-frontend
```

### Diagnostic complet
```bash
./monitor.sh
```
Ce script génère un rapport complet dans `docker-monitor.log`

## Localisation des Logs

Les logs Docker sont stockés dans :
- **Linux/VPS**: `/var/lib/docker/containers/<container-id>/<container-id>-json.log`
- **macOS**: `~/Library/Containers/com.docker.docker/Data/vms/0/`

Pour trouver le fichier exact :
```bash
docker inspect formulaire-contact-frontend | grep LogPath
```

## Commandes Utiles

### Vérifier l'état
```bash
docker ps -a
docker-compose ps
```

### Redémarrer
```bash
docker-compose restart
```

### Arrêter
```bash
docker-compose down
```

### Rebuild complet
```bash
docker-compose down
docker-compose up -d --build
```

### Statistiques en temps réel
```bash
docker stats formulaire-contact-frontend
```

### Voir les redémarrages automatiques
```bash
docker inspect formulaire-contact-frontend | grep RestartCount
```

### Accéder au shell du conteneur
```bash
docker exec -it formulaire-contact-frontend sh
```

## Diagnostiquer un Crash

1. **Vérifier les logs récents**
   ```bash
   docker logs --tail 200 formulaire-contact-frontend
   ```

2. **Vérifier l'utilisation mémoire**
   ```bash
   docker stats --no-stream formulaire-contact-frontend
   ```

3. **Vérifier le healthcheck**
   ```bash
   docker inspect formulaire-contact-frontend | grep -A 10 Health
   ```

4. **Voir les événements Docker**
   ```bash
   docker events --filter container=formulaire-contact-frontend
   ```

5. **Rapport complet**
   ```bash
   ./monitor.sh
   cat docker-monitor.log
   ```

## En cas de crash récurrent

### Si crash mémoire
Augmentez la limite dans [docker-compose.yml](docker-compose.yml:34):
```yaml
limits:
  memory: 2G  # Au lieu de 1G
```

### Si erreur au démarrage
Vérifiez les variables d'environnement :
```bash
cat .env
docker-compose config
```

### Si l'application ne répond pas
```bash
# Tester la connectivité
curl -I http://localhost:80

# Vérifier les ports
netstat -tuln | grep 80
```

## Monitoring en Production

### Créer un cron pour surveiller
```bash
# Editer le crontab
crontab -e

# Ajouter (vérification toutes les 5 minutes)
*/5 * * * * /chemin/vers/monitor.sh >> /var/log/docker-monitor.log 2>&1
```

### Recevoir des alertes par email
Installez `mailutils` et ajoutez à votre cron :
```bash
*/5 * * * * docker ps | grep formulaire-contact-frontend || echo "Container down!" | mail -s "Alert Docker" votre@email.com
```

## Auto-Restart au boot du serveur

Docker Compose démarre automatiquement au boot si Docker est configuré :
```bash
# Activer Docker au démarrage
sudo systemctl enable docker

# Le conteneur redémarrera grâce à restart: always
```

## Nettoyage

### Supprimer les anciennes images
```bash
docker image prune -a
```

### Nettoyer tout
```bash
docker system prune -a --volumes
```
