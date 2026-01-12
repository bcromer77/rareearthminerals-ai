#!/bin/bash

TARGET="app/page.tsx"
BACKUP="app/page.tsx.backup_$(date +%s)"

echo "🔐 Backing up existing file to: $BACKUP"
cp "$TARGET" "$BACKUP"

echo "✍️ Overwriting $TARGET …"
cat > "$TARGET" << 'EOF'
// ---- PASTE THE NEW FIXED CODE HERE ----
// (I will give you the corrected full file NEXT MESSAGE)
EOF

echo "✅ Done. Run: pnpm dev"
