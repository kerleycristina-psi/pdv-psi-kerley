# pdv-psi-kerley

Site da Kerley Cristina, psicóloga clínica (CRP 01/19.955), feito em Laravel.

## Rodar no computador

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

Abra http://127.0.0.1:8000

## Onde mexer

| O quê | Arquivo |
|---|---|
| WhatsApp, Instagram, título | `config/site.php` |
| Textos de cada tela | `resources/views/telas/` (inicio, sessao, quiz, elas, produtos) |
| Cabeçalho, rodapé, abas do celular | `resources/views/partials/` |
| Visual (cores, fontes) | `public/css/site.css` |
| Quiz, formulário, trilha | `public/js/site.js` |
| Imagens | `public/assets/` |

Endereços curtos: `/sessao`, `/quiz`, `/elas` e `/produtos` abrem direto a tela.

## Publicar

Precisa de hospedagem com PHP 8.2+ (ex.: Hostinger). A pasta pública do domínio deve apontar para `public/`.
