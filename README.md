# Dicionário de Calão Português - Versão Estática

Esta é uma versão estática do Dicionário de Calão Português que funciona completamente no navegador, sem necessidade de servidor. Pode ser hospedada em qualquer serviço de hosting estático como GitHub Pages, Netlify, Vercel, etc.

## Características

- ✅ **Totalmente estático** - Funciona sem servidor
- ✅ **Busca em tempo real** - Pesquisa instantânea nos termos
- ✅ **Filtros avançados** - Por nível, categoria, local e domínio
- ✅ **Categorias de nível** - Organização hierárquica dos níveis
- ✅ **Termos aleatórios** - Descubra novos termos
- ✅ **Interface responsiva** - Funciona em desktop e mobile
- ✅ **Modal de detalhes** - Visualização completa de cada entrada
- ✅ **Estatísticas** - Contadores de entradas e resultados

## Como usar

### Hospedagem Local

**Opção 1: Com Servidor Local (Recomendado)**
1. Clone ou baixe os arquivos
2. Abra um terminal na pasta `static-version`
3. Execute: `python3 -m http.server 8080`
4. Abra no navegador: `http://localhost:8080`

**Opção 2: Arquivo Direto (Limitado)**
1. Clone ou baixe os arquivos
2. Abra o arquivo `index.html` diretamente no navegador
3. **Nota:** Esta opção pode ter problemas de CORS. Use a Opção 1 para melhor compatibilidade.

### GitHub Pages

1. Crie um repositório no GitHub
2. Faça upload dos arquivos para o repositório
3. Vá em Settings > Pages
4. Selecione "Deploy from a branch" e escolha a branch main
5. O site estará disponível em `https://seu-usuario.github.io/seu-repositorio`

### Netlify

1. Faça upload dos arquivos para o Netlify
2. O site será automaticamente publicado
3. Você receberá um URL como `https://seu-site.netlify.app`

### Vercel

1. Conecte seu repositório GitHub ao Vercel
2. O Vercel detectará automaticamente que é um site estático
3. O site será publicado automaticamente

## Estrutura de Arquivos

```
static-version/
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── app.js              # JavaScript da aplicação
├── dictionary_data.json # Dados do dicionário
├── filter_options.json # Opções de filtro
└── README.md           # Este arquivo
```

## Funcionalidades

### Busca
- Digite qualquer termo no campo de busca
- A busca é feita tanto no termo principal quanto nas variações
- Pressione Enter ou clique em "Buscar"

### Filtros
- **Categoria de Nível**: Agrupa níveis em categorias (calão, coloquial, arcaico, etc.)
- **Nível Específico**: Filtra por nível específico (calão carroceiro, coloquial, etc.)
- **Local**: Filtra por região/local de uso
- **Domínio**: Filtra por área de conhecimento

### Navegação
- Clique em qualquer card para ver detalhes completos
- Use "Termos Aleatórios" para descobrir novas entradas
- "Limpar Filtros" remove todos os filtros aplicados

## Tecnologias Utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilos e responsividade
- **JavaScript (ES6+)** - Lógica da aplicação
- **Bootstrap 5** - Framework CSS para interface
- **Font Awesome** - Ícones

## Dados

O dicionário contém:
- **7.118 entradas** de calão e expressões coloquiais portuguesas
- **Múltiplos níveis** de formalidade (calão, coloquial, arcaico, etc.)
- **Informações regionais** sobre uso geográfico
- **Domínios específicos** (futebol, automóveis, etc.)
- **Sinônimos e variações** para cada termo

## Personalização

### Cores
As cores dos níveis podem ser personalizadas no arquivo `style.css`:

```css
.level-calao { background-color: #dc3545; }
.level-coloquial { background-color: #fd7e14; }
.level-arcaico { background-color: #6f42c1; }
```

### Limite de Resultados
O limite padrão é de 100 resultados. Para alterar, modifique a linha no `app.js`:

```javascript
return results.slice(0, 100); // Altere o número aqui
```

## Suporte

Esta versão estática é completamente independente e não requer:
- Servidor web
- Base de dados
- Configuração de backend
- Dependências externas (exceto CDNs)

## Licença

Este projeto é fornecido como está. Os dados do dicionário pertencem aos seus respectivos autores.
