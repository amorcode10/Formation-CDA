
#!/usr/bin/env bash
set -euo pipefail

# Vérifier qu'au moins une URL est fournie
if [[ $# -eq 0 ]]; then
  echo "Usage : $0 <url>..." >&2
  exit 2
fi

# Code de sortie du script
exit_code=0

# Parcourir toutes les URL
for url in "$@"; do

  # Exécuter curl et récupérer les informations
  if result=$(curl -s -L -o /dev/null --max-time 10 \
    -w '%{http_code} | type=%{content_type} | temps=%{time_total}s | redirections=%{num_redirects} | URL=%{url_effective}' \
    -- "$url"); then

    echo "$result"

    # Récupérer le code HTTP
    read -r code reste <<< "$result"

    # Vérifier si le serveur renvoie une erreur
    if [[ "$code" -ge 400 ]]; then
      exit_code=1
    fi

  else
    echo "injoignable : $url"
    exit_code=1
  fi

done

# Terminer avec le bon code de sortie
exit "$exit_code"
