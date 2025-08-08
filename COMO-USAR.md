# 🚀 Como Usar o Dicionário

## ⚡ Início Rápido

### Para Testar Localmente:

1. **Abra um terminal na pasta `static-version`**
2. **Execute o comando:**
   ```bash
   python3 -m http.server 8080
   ```
3. **Abra no navegador:**
   ```
   http://localhost:8080
   ```

### Para Deploy no GitHub Pages:

1. **Crie um repositório no GitHub**
2. **Faça upload dos arquivos da pasta `static-version/`**
3. **Vá em Settings > Pages > Deploy from branch**
4. **Pronto! Site online**

## 🔧 Solução de Problemas

### Erro "CORS policy":
- **Causa:** Abrindo arquivo HTML diretamente no navegador
- **Solução:** Use um servidor local (veja "Início Rápido" acima)

### Erro "Failed to fetch":
- **Causa:** Arquivos JSON não encontrados
- **Solução:** Verifique se todos os arquivos estão na mesma pasta

### Site não carrega:
- **Causa:** Servidor não iniciado
- **Solução:** Execute `python3 -m http.server 8080`

## 📁 Arquivos Necessários

Certifique-se de que estes arquivos estão presentes:
- ✅ `index.html`
- ✅ `style.css`
- ✅ `app.js`
- ✅ `dictionary_data.json`
- ✅ `filter_options.json`

## 🌐 URLs de Teste

- **Local:** `http://localhost:8080`
- **GitHub Pages:** `https://seu-usuario.github.io/seu-repositorio`
- **Netlify:** `https://seu-site.netlify.app`

## 💡 Dicas

- Use **Ctrl+F5** para forçar refresh
- Verifique o **console do navegador** (F12) para erros
- Teste sempre com **servidor local** primeiro
