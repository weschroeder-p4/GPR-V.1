# GPR — Gestão Para Resultados · Página de Vendas V.1

Landing page estática para o programa **Gestão Para Resultados (GPR)**.
Estrutura inspirada em `asimov.academy`, adaptada para a identidade visual do GPR (preto + dourado, Playfair Display + Montserrat).

## Estrutura

```
GPR - V.1/
├── index.html              # Página completa
├── assets/
│   ├── css/styles.css      # Estilos + responsivo
│   ├── js/main.js          # Nav, FAQ, animações
│   └── img/                # Logos originais do GPR
└── README.md
```

## Como subir no GitHub + Cloudflare

1. Crie um repositório vazio no GitHub (ex: `gpr-landing`).
2. Abra o terminal na pasta `GPR - V.1/`:
   ```bash
   git init
   git add .
   git commit -m "GPR landing v1"
   git branch -M main
   git remote add origin git@github.com:USUARIO/gpr-landing.git
   git push -u origin main
   ```
3. No Cloudflare Pages → **Create a project** → conecte o repositório.
   - Build command: (vazio)
   - Output directory: `/`
4. Aponte o domínio em **Custom domains**.

## Personalizações rápidas

| Onde | O quê |
|---|---|
| `index.html` linhas dos botões | Trocar links dos CTAs (`#matricula`, `#login`) para o checkout |
| `styles.css` bloco `:root` | Ajustar paleta (dourado, tons de preto) |
| `wa.me/` | Colocar o número do WhatsApp completo (ex: `wa.me/5511999999999`) |
| Especialista | Substituir o `<div class="expert__initials">WS</div>` por `<img src="assets/img/wesley.jpg">` quando tiver a foto |

## Notas técnicas

- Fontes carregadas via Google Fonts (Playfair Display + Montserrat).
- Ícones via [Phosphor Icons](https://phosphoricons.com/) (CDN, sem build).
- Página 100% estática — sem framework, roda em qualquer hospedagem.
