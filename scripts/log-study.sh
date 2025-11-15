#!/user/bin/env bash
DATE=$(date +"%Y-%m-%d %H:%M")
ENTRY="| $DATE | $1 | ✅ |"
echo "$ENTRY" >> docs/study-log.md
echo "Logged: $1"