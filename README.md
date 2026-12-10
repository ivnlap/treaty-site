# Сайт Treaty

Статический сайт: лендинг, политика конфиденциальности, поддержка, условия и файл настроек для приложения. Только HTML + CSS + один маленький скрипт, без сборщиков и внешних CDN, шрифт — системный (SF Pro). Тексты — на английском (рынок — США). Собран 09.12.2026, выложен 10.12.2026 — https://ivnlap.github.io/treaty-site/.

## Что где

| Файл | Что это |
|---|---|
| `index.html` | Лендинг: первый экран, «договор» одной строкой, Lock → Earn → Spend, **живой щит** («Open for 5 min», «Other time», «Lock now»), привычки и Apple Health, правило 4:00, статистика, цены (бесплатно / Pro 9,99 $ разово), приватность, частые вопросы, «Coming soon» |
| `privacy.html` | Политика конфиденциальности (по ТЗ 3.7–3.8, 7.1, 9.2–9.4) |
| `support.html` | Поддержка: доступ Screen Time, щит, 4:00, Health, как снять блокировку (`#unlock`), Pro и возврат денег |
| `terms.html` | Условия использования: стандартный EULA Apple + разовая покупка Pro |
| `404.html` | Страница «не найдено» (GitHub Pages сам отдаёт её по неверным адресам) |
| `config.json` | Файл настроек, который приложение читает с сайта (ТЗ Т-0.7) — формат ниже |
| `robots.txt` | Разрешает поисковикам всё, кроме 404 |
| `_config.yml` | Говорит GitHub Pages не публиковать README и служебные папки |
| `assets/site.css`, `assets/site.js` | Оформление и скрипт живого щита (без скрипта страница работает, щит просто не нажимается) |
| `assets/img/` | Снимки приложения (WebP, 20–41 КБ), иконки; `assets/og.jpg` — картинка превью ссылки 1200 × 630 |
| `_ref/` | Снимки референса tryfloom.app (не публикуются) |
| `_shots/` | Снимки готовых страниц: телефон 390 и компьютер 1280 (не публикуются) |
| `_tools/` | Скрипты: картинки, снимки, проверка ссылок, локальный сервер (не публикуются) |

## Посмотреть у себя

```sh
cd "site"
python3 -m http.server 8080          # → http://localhost:8080/
```

Как на GitHub Pages (неизвестный адрес показывает 404, можно в подпапке):

```sh
python3 -I _tools/serve.py 8080          # → http://localhost:8080/
python3 -I _tools/serve.py 8080 treaty   # → http://localhost:8080/treaty/
```

Проверки и снимки (из папки проекта; для снимков нужен Python с Pillow и Google Chrome):

```sh
python3 -I site/_tools/check_links.py            # все ссылки и якоря, размер картинок, config.json
<python с Pillow> -I site/_tools/shots.py        # снимки в site/_shots/
<python с Pillow> -I site/_tools/make_images.py  # пересобрать картинки из app/Ritual/Snapshots и design/icons
```

## Где сайт сейчас (выложен 10.12.2026)

- Адрес: **https://ivnlap.github.io/treaty-site/** — политика `…/privacy.html`, поддержка `…/support.html`, условия `…/terms.html`, файл настроек `…/config.json`.
- Репозиторий: https://github.com/ivnlap/treaty-site (публичный, ветка `main`, Pages — «Deploy from a branch», `/ (root)`, HTTPS включён).
- В репозиторий кладём **только публикуемое** + `README.md` и `_config.yml`; `_ref` (снимки чужого сайта), `_shots`, `_tools` не загружаем.
- Токен (`GITHUB_TOKEN` в `~/.bb/thread-storage/github.env`) может писать файлы (Contents) и Pages, но **не** Administration: создать репозиторий или включить / настроить Pages через API нельзя — это делает Иван руками.

### Как обновить сайт после правок в `site/`

```sh
set -a; . ~/.bb/thread-storage/github.env; set +a
D=/tmp/treaty-site-publish; rm -rf "$D"
B64=$(printf 'x-access-token:%s' "$GITHUB_TOKEN" | base64)
git -c http.extraheader="Authorization: Basic $B64" clone -q https://github.com/ivnlap/treaty-site.git "$D"
rsync -a --delete --exclude .git --exclude _ref --exclude _shots --exclude _tools --exclude .DS_Store site/ "$D/"
cd "$D" && git add -A && git -c user.name="Ivan Lapa" -c user.email="ivnlap@users.noreply.github.com" commit -m "…" \
  && git -c http.extraheader="Authorization: Basic $B64" push -q origin main
```
Сборка Pages — 30–60 с; статус: `GET /repos/ivnlap/treaty-site/pages/builds/latest`.

## Выложить на GitHub Pages (шаги для Ивана)

1. На github.com → **New repository**. Имя, например, `treaty-site`. Можно **Public** (бесплатный GitHub Pages работает только для публичных репозиториев; для приватного нужен платный план).
2. Загрузить **содержимое** папки `site/` в корень репозитория: на странице репозитория **Add file → Upload files**, перетащить файлы и папки (`_ref`, `_shots`, `_tools` можно не загружать — они всё равно не публикуются) → **Commit changes**.
3. **Settings → Pages → Build and deployment**: Source — **Deploy from a branch**, Branch — **main**, папка — **/ (root)** → **Save**.
4. Через 1–2 минуты сайт откроется по адресу `https://<ваш-ник>.github.io/treaty-site/`. Политика — `…/privacy.html`, файл настроек — `…/config.json`.

Все ссылки на сайте относительные, поэтому он работает и в подпапке `/treaty-site/`, и потом на своём домене.

## Когда появятся домен и почта — что заменить

| Что | Где | Как |
|---|---|---|
| Почта поддержки | `privacy.html` (1), `support.html` (2) — сейчас текст «support email arrives with the app’s launch» / «Email: coming with the app’s launch» | Решение Ивана 10.12: сначала свой домен, потом переадресация на его почту. Тогда вписать адрес в эти 3 места ссылкой `<a href="mailto:support@<домен>">` |
| Свой домен | GitHub → Settings → Pages → **Custom domain** | GitHub сам создаст файл `CNAME`. У регистратора — записи по инструкции GitHub («Managing a custom domain»). Включить **Enforce HTTPS** |
| Картинка превью ссылки | `og:image` и `twitter:image` в `index`, `privacy`, `support`, `terms` | Сейчас полный адрес `https://ivnlap.github.io/treaty-site/assets/og.jpg`. При домене: `sed -i '' 's#ivnlap.github.io/treaty-site#<домен>#g' *.html` |
| Полный адрес страницы | `<head>` всех страниц | Добавить `<link rel="canonical" href="https://<домен>/…">` и `<meta property="og:url" …>`; в `robots.txt` — строку `Sitemap:`, если сделаем `sitemap.xml` |
| 404 на своём домене | `404.html`, `data-base` в `<html>` | Вписать `data-base="/"`. На `*.github.io/<repo>/` корень определяется сам |
| Кнопка App Store | `index.html` — шапка, первый экран, финал (`#download`) | После выхода: официальный значок «Download on the App Store» из Apple Marketing Tools и ссылка на страницу приложения; в `<head>` — `<meta name="apple-itunes-app" content="app-id=<ID>">` |
| Адрес файла настроек в приложении | код приложения (Т-0.7) | `https://<домен>/config.json` |
| Имя разработчика | `privacy.html` («Who we are»), `terms.html` («The license») | Сейчас «Ivan Lapa, an independent developer» — должно совпадать с продавцом в App Store |

## Файл `config.json`

Читает приложение при запуске (ТЗ Т-0.7). Формата в коде пока нет (Т-0.7 ещё не сделан), поэтому поля **предложены** здесь; при реализации — сверить и при необходимости поправить оба места.

```json
{
  "schema": 1,
  "updated": "2026-12-09",
  "proPlacement": "onboardingEnd",
  "minimumBuild": 1,
  "notice": null
}
```

| Поле | Что значит | По умолчанию |
|---|---|---|
| `schema` | Версия формата. Приложение, которое не знает такую версию, файл игнорирует | `1` |
| `updated` | Дата правки — для людей | — |
| `proPlacement` | Где показывать экран Pro. Сейчас одно значение: `onboardingEnd` — в конце первой настройки (решение Р3) | `onboardingEnd` |
| `minimumBuild` | Наименьший номер сборки (`CFBundleVersion`), которую мы поддерживаем; старее — приложение просит обновиться | `1` (все) |
| `notice` | Плашка об известной неполадке iOS на главной; `null` — плашки нет | `null` |

Пример плашки (ТЗ 10.1, п. 6):

```json
"notice": {
  "id": "ios-27-4-shields",
  "text": "Blocking can be unreliable on iOS 27.4 — we’re on it.",
  "iosFrom": "27.4",
  "iosTo": "27.4.1"
}
```

`id` — чтобы закрытая человеком плашка не появлялась снова; `iosFrom` / `iosTo` — для каких версий iOS показывать (необязательные). После правки файла — проверить, что это валидный JSON (`python3 -m json.tool config.json`).
