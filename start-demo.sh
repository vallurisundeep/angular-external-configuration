#!/bin/bash

echo "🚀 Starting Angular External Configuration Demo..."
echo "📁 Working directory: $(pwd)"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start the development server
echo "🔥 Starting development server..."
ng serve --open --host 0.0.0.0 --port 4200

echo "✅ Development server started successfully!"
echo "🌐 Open your browser and navigate to: http://localhost:4200"
echo ""
echo "🧪 Test different configurations:"
echo "   • Default (Development): http://localhost:4200"
echo "   • Staging: http://localhost:4200?env=staging"
echo "   • Production: http://localhost:4200?env=production"
