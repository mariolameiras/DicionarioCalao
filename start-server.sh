#!/bin/bash

echo "🚀 Iniciando servidor local para o Dicionário de Calão Português..."
echo ""
echo "📁 Diretório: $(pwd)"
echo "🌐 URL: http://localhost:8080"
echo "🛑 Para parar: Ctrl+C"
echo ""

# Verificar se Python está disponível
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 encontrado"
    python3 -m http.server 8080
elif command -v python &> /dev/null; then
    echo "✅ Python encontrado"
    python -m http.server 8080
else
    echo "❌ Python não encontrado"
    echo "Por favor, instale Python 3 ou use outro servidor HTTP"
    exit 1
fi
