#!/bin/bash
set -euo pipefail

echo "=========================================="
echo "SE TECH Website - Deployment Preparation"
echo "=========================================="

echo "Cleaning previous build..."
rm -rf dist setech-deployment.zip

echo "Building production bundle..."
npm run build

echo "Copying .htaccess to dist/..."
if [ ! -f ".htaccess" ]; then
  echo "ERROR: .htaccess not found in repository root."
  exit 1
fi
cp .htaccess dist/.htaccess

echo "Creating deployment archive..."
(cd dist && zip -r ../setech-deployment.zip . -x "*.DS_Store")

echo "Deployment stats:"
ls -lh dist/
du -sh dist setech-deployment.zip
echo "Total files: $(find dist -type f | wc -l)"
echo "Ready to upload setech-deployment.zip (or extract into public_html)."
