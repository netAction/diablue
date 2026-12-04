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
workdir=$(mktemp -d)
cleanup() {
  ssh -F "$workdir/ssh_config" -O exit netcup 2>/dev/null || true
  rm -f -- "$workdir/key" "$workdir/known_hosts" "$workdir/ssh" "$workdir/ssh_config"
  rmdir -- "$workdir"
}
trap cleanup EXIT
printf '%s\n' "$SFTP_KEY" > "$workdir/key"
printf '%s\n' "$SFTP_KNOWN_HOSTS" > "$workdir/known_hosts"

cat > "$workdir/ssh_config" <<SSH
Host netcup
  HostName $SFTP_HOST
  User $SFTP_USER
  Port $SFTP_PORT
  IdentityFile "$workdir/key"
  BatchMode yes
  IdentitiesOnly yes
  StrictHostKeyChecking yes
  GlobalKnownHostsFile /dev/null
  UserKnownHostsFile "$workdir/known_hosts"
  ControlMaster auto
  ControlPersist 15s
  ControlPath "$workdir/ssh"
SSH
export RCLONE_SFTP_SSH="ssh -F \"$workdir/ssh_config\" netcup"
export RCLONE_SFTP_KNOWN_HOSTS_FILE="$workdir/known_hosts"
target=":sftp:${SFTP_WEBROOT%/}/"

# Check that the configured webroot exists before allowing a sync with deletions.
rclone lsjson --stat "$target" | jq -e '.IsDir == true' > /dev/null
features=$(rclone backend features "$target")
if jq -e '.Hashes | any(ascii_downcase == "md5" or ascii_downcase == "sha1")' <<< "$features" > /dev/null; then
  comparison=--checksum
else
  echo "Der SFTP-Server bietet keine gemeinsame Prüfsumme an. Alle Build-Dateien werden übertragen."
  comparison=--ignore-times
fi

rclone sync dist/ "$target" "$comparison" --delete-after --create-empty-src-dirs --checkers 4 --verbose
