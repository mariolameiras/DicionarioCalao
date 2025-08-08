# Guia de Deploy - Dicionário de Calão Português

## GitHub Pages (Recomendado)

### Passo a Passo:

1. **Crie um repositório no GitHub**
   - Vá para https://github.com
   - Clique em "New repository"
   - Dê um nome como `dicionario-calao-portugues`
   - Deixe público
   - Clique em "Create repository"

2. **Faça upload dos arquivos**
   - No seu repositório, clique em "uploading an existing file"
   - Arraste todos os arquivos da pasta `static-version/` para o GitHub
   - Adicione uma mensagem de commit como "Initial commit"
   - Clique em "Commit changes"

3. **Configure o GitHub Pages**
   - Vá em "Settings" (aba do repositório)
   - Role para baixo até "Pages"
   - Em "Source", selecione "Deploy from a branch"
   - Em "Branch", selecione "main" e deixe "/ (root)"
   - Clique em "Save"

4. **Aguarde o deploy**
   - O GitHub Pages levará alguns minutos para fazer o deploy
   - Você receberá um URL como: `https://seu-usuario.github.io/dicionario-calao-portugues`

### Estrutura Final no GitHub:
```
dicionario-calao-portugues/
├── index.html
├── style.css
├── app.js
├── dictionary_data.json
├── filter_options.json
├── README.md
└── DEPLOY.md
```

## Netlify (Alternativa)

### Opção 1: Upload Manual
1. Vá para https://netlify.com
2. Clique em "Add new site" > "Deploy manually"
3. Arraste a pasta `static-version/` para a área de upload
4. Aguarde o deploy
5. Você receberá um URL como: `https://random-name.netlify.app`

### Opção 2: Conectando ao GitHub
1. No Netlify, clique em "Add new site" > "Import an existing project"
2. Conecte sua conta GitHub
3. Selecione o repositório criado
4. Configure:
   - Build command: deixe vazio
   - Publish directory: deixe vazio (ou `/` se necessário)
5. Clique em "Deploy site"

## Vercel (Alternativa)

1. Vá para https://vercel.com
2. Clique em "New Project"
3. Conecte sua conta GitHub
4. Selecione o repositório
5. Vercel detectará automaticamente que é um site estático
6. Clique em "Deploy"

## Testando Localmente

Antes de fazer o deploy, teste localmente:

```bash
# Navegue para a pasta
cd static-version

# Inicie um servidor local
python3 -m http.server 8080

# Abra no navegador
# http://localhost:8080
```

## Troubleshooting

### Problemas Comuns:

1. **Arquivos não carregam**
   - Verifique se todos os arquivos estão no repositório
   - Certifique-se de que os nomes dos arquivos estão corretos

2. **Erro CORS**
   - Isso não deve acontecer em GitHub Pages, Netlify ou Vercel
   - Se testando localmente, use um servidor HTTP (não abra o arquivo diretamente)

3. **Dados não aparecem**
   - Verifique o console do navegador (F12) para erros
   - Certifique-se de que `dictionary_data.json` e `filter_options.json` estão presentes

4. **Site não atualiza**
   - GitHub Pages pode levar alguns minutos para atualizar
   - Force refresh (Ctrl+F5) no navegador

### Verificações:

- ✅ Todos os 5 arquivos estão no repositório
- ✅ O arquivo `index.html` está na raiz
- ✅ Os arquivos JSON são válidos
- ✅ Não há erros no console do navegador

## Personalização

### Mudando o Título
Edite o arquivo `index.html`:
```html
<title>Seu Título Personalizado</title>
```

### Mudando as Cores
Edite o arquivo `style.css`:
```css
.bg-primary {
    background-color: #sua-cor !important;
}
```

### Adicionando Analytics
Adicione no `<head>` do `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Suporte

Se tiver problemas:
1. Verifique o console do navegador (F12)
2. Teste localmente primeiro
3. Verifique se todos os arquivos estão presentes
4. Consulte a documentação do serviço de hosting escolhido
