#!/usr/bin/env bash
# Prints one secret by name. hos calls it for policy mcp_servers.*.key_secret; agents never print what it returns.
set -euo pipefail
name="${1:?usage: secret.sh NAME}"

if [ -n "${!name:-}" ]; then
  printf '%s\n' "${!name}"
  exit 0
fi

# Other backends: uncomment one.
# macOS Keychain:  security find-generic-password -s hos-brain -a "$name" -w 2>/dev/null && exit 0
# Linux keyring:   secret-tool lookup service hos-brain key "$name" 2>/dev/null && exit 0
# sops + age:      sops -d --extract "[\"$name\"]" "$(dirname "$0")/../secrets.sops.env" 2>/dev/null && exit 0

echo "secret.sh: $name is not set" >&2
exit 1
