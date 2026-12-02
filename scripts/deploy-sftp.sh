#!/usr/bin/env bash
set -euo pipefail

: "${SFTP_HOST:?}" "${SFTP_PORT:?}" "${SFTP_USER:?}" "${SFTP_WEBROOT:?}"
: "${SFTP_KEY:?}" "${SFTP_KNOWN_HOSTS:?}"

if [[ ! "$SFTP_HOST" =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ||
      ! "$SFTP_USER" =~ ^[a-zA-Z0-9_][a-zA-Z0-9_.-]*$ ||
      ! "$SFTP_PORT" =~ ^[0-9]{1,5}$ ]]; then
  echo "Ungültige Netcup-Verbindungsdaten in NETCUP_HOST, NETCUP_USER oder NETCUP_PORT." >&2
  exit 1
fi

if [[ ! "$SFTP_WEBROOT" =~ ^(/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)+/?$ ]]; then
  echo "NETCUP_WEBROOT muss ein absoluter SFTP-Verzeichnispfad ohne .- oder ..-Segmente sein." >&2
  exit 1
fi

test -f dist/index.html
umask 077
key_file=$(mktemp)
hosts_file=$(mktemp)
trap 'rm -f -- "$key_file" "$hosts_file"' EXIT
printf '%s\n' "$SFTP_KEY" > "$key_file"
printf '%s\n' "$SFTP_KNOWN_HOSTS" > "$hosts_file"

sftp -P "$SFTP_PORT" -i "$key_file" -o IdentitiesOnly=yes \
  -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$hosts_file" \
  -b - "$SFTP_USER@$SFTP_HOST" <<SFTP
cd "$SFTP_WEBROOT"
put -R dist/* .
SFTP
