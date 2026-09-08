# Публикация сайта

## GitHub Pages

1. Загрузите репозиторий на GitHub.
2. Откройте `Settings -> Pages`.
3. В разделе `Build and deployment` выберите `Deploy from a branch`.
4. Выберите ветку `main` и папку `/ (root)`.
5. Через несколько минут сайт будет доступен по адресу GitHub Pages.

## Render backend

1. В Render выберите `New -> Blueprint` и подключите этот GitHub-репозиторий.
2. Render использует `render.yaml` и создаст Node.js сервис.
3. В настройках сервиса добавьте секрет `OPENAI_API_KEY`.
4. Скопируйте публичный URL сервиса.
5. В `js/app.js` замените значение `AI_API_URL` на URL Render с `/api/chat`.

Ключ OpenAI нельзя помещать в HTML, JavaScript или GitHub.