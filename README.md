# Site ABID - Versão HTML/CSS

Site moderno e responsivo para a Associação Beneficente Irmãs Dorcas (ABID).

## Estrutura de Arquivos

```
index.html   - Estrutura HTML do site
styles.css   - Todos os estilos CSS
script.js    - JavaScript para interatividade
```

## Características

- Design moderno e profissional
- Totalmente responsivo (mobile, tablet, desktop)
- Contador regressivo animado para eventos
- Galeria de fotos com filtros
- Formulário de contato funcional
- Menu mobile hamburger
- Animações suaves
- Cores personalizáveis via CSS variables

## Como Usar

1. Baixe os 3 arquivos (index.html, styles.css, script.js)
2. Coloque todos na mesma pasta
3. Abra o index.html em qualquer navegador

## Personalização Fácil

### Alterar Cores
No arquivo `styles.css`, edite as variáveis no `:root`:
```css
--primary-color: #2d7a4f;    /* Verde principal */
--accent-color: #f57c00;      /* Laranja destaque */
```

### Alterar Textos
Todos os textos estão no `index.html`. Basta procurar e substituir.

### Alterar Imagens
Substitua as URLs `/placeholder.svg...` por URLs reais de imagens.

### Alterar Data do Evento
No arquivo `script.js`, linha 40:
```javascript
const eventDate = new Date('2024-12-31T00:00:00').getTime();
```

## Compatível com WordPress

Este código pode ser facilmente adaptado para WordPress:
1. Copie o HTML para o editor de páginas
2. Adicione o CSS no Customizer ou arquivo de tema
3. Adicione o JavaScript no footer
