#!/bin/bash

# CVD Color Palette App - Development Server Starter

echo "🚀 Starting CVD Color Palette Generator App..."

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        return 0
    else
        return 1
    fi
}

# Check if backend is already running
if check_port 5001; then
    echo "⚠️  Backend server is already running on port 5001"
else
    echo "🐍 Starting backend server..."
    cd backend
    source venv/bin/activate 2>/dev/null || echo "Virtual environment activation failed"
    python app.py &
    BACKEND_PID=$!
    echo "Backend started with PID: $BACKEND_PID"
    cd ..
fi

# Wait a moment for backend to start
sleep 2

# Check if frontend is already running
if check_port 3000; then
    echo "⚠️  Frontend server is already running on port 3000"
else
    echo "⚛️ Starting frontend server..."
    cd frontend
    npm start &
    FRONTEND_PID=$!
    echo "Frontend started with PID: $FRONTEND_PID"
    cd ..
fi

echo ""
echo "🎉 Application is starting up!"
echo ""
echo "📍 Frontend: http://localhost:3001"
echo "📍 Backend API: http://localhost:5001"
echo ""
echo "Press Ctrl+C to stop the servers"

# Wait for user input to stop
read -p "Press Enter to stop the servers..."

# Kill the processes if they were started by this script
if [ ! -z "$BACKEND_PID" ]; then
    kill $BACKEND_PID 2>/dev/null
fi

if [ ! -z "$FRONTEND_PID" ]; then
    kill $FRONTEND_PID 2>/dev/null
fi

echo "🛑 Servers stopped"
