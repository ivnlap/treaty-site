# Сайт Treaty

> **Версия Treaty без Pro, EN + RU. Опубликована на https://jointreaty.com/ 16.12.2026** (Иван: «приступай к пунктам 1-4»); прежний сайт с Pro — в `site/`. Pro, цена и покупки убраны, правило 4:00 — по умолчанию минуты сгорают, перенос до 120 включается. Что изменено и почему — `tech/reports/nopro-site.md`, наглядно — `compare.html` (не публикуется). Публикуется содержимое этой папки без `_ref`, `_shots`, `_tools`, `_compare`, `compare.html`; файл `CNAME` (`jointreaty.com`) живёт только в репозитории `ivnlap/treaty-site`.

Статический сайт: лендинг, политика конфиденциальности, поддержка, условия и файл настроек для приложения. Только HTML + CSS + один маленький скрипт, без сборщиков и внешних CDN, шрифт — системный (SF Pro). **Два языка (с 15.12.2026): английский — основной (корень), русский — в `ru/`** (раздел «Языки» ниже). Собран 09.12.2026, выложен 10.12.2026, с 11.12.2026 — на https://jointreaty.com/.

## Что где

| Файл | Что это |
|---|---|
| `index.html` | Лендинг: первый экран, «договор» одной строкой, Lock → Earn → Spend, **живой щит** («Open for 5 min», «Other time», «Lock now»), привычки и Apple Health, правило 4:00 (по умолчанию сгорают, перенос до 120 — включается), статистика, блок «всё бесплатно» (`#free`), приватность, частые вопросы, «Coming soon» |
| `privacy.html` | Политика конфиденциальности (по ТЗ 3.7–3.8, 7.1, 9.2–9.4) |
| `support.html` | Поддержка: доступ Screen Time, щит, 4:00, Health, как снять блокировку (`#unlock`), «Cost and devices» (`#cost`: всё бесплатно, покупок нет) |
| `terms.html` | Условия использования: стандартный EULA Apple + «Free to use» (покупок в приложении нет) |
| `404.html` | Страница «не найдено» (GitHub Pages сам отдаёт её по неверным адресам) |
| `ru/` | Русские страницы: `index.html`, `privacy.html`, `support.html`, `terms.html`, `404.html` — те же разделы и те же якоря (`#free`, `#unlock`…), что у английских |
| `config.json` | Файл настроек, который приложение читает с сайта (ТЗ Т-0.7) — формат ниже |
| `robots.txt` | Разрешает поисковикам всё, кроме 404 |
| `_config.yml` | Говорит GitHub Pages не публиковать README и служебные папки |
| `assets/site.css`, `assets/site.js` | Оформление и скрипт на всех страницах: живой щит (тексты EN / RU по `<html lang>`) и переключатель языка с переносом якоря (без скрипта страница работает, щит не нажимается, переключатель ведёт на страницу без якоря) |
| `assets/img/` | Снимки приложения (WebP, 20–41 КБ), иконки; `assets/img/ru/` — те же четыре экрана по-русски (пока снимки русского прототипа); `assets/og.jpg` и `assets/og-ru.jpg` — картинки превью ссылки 1200 × 630 |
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
python3 -I site-nopro/_tools/check_links.py          # обе версии: ссылки и якоря, пары EN ↔ RU, hreflang, переключатель, config.json
<python с Pillow> -I site-nopro/_tools/shots.py      # снимки в _shots/: <страница>-390/-1280 и ru-<страница>-390/-1280
<python с Pillow> -I site-nopro/_tools/make_images_ru.py  # русские картинки экранов и og-ru.jpg
python3 -I site-nopro/_tools/compare_lang.py         # раздел «EN ↔ RU» в compare.html
<python с Pillow> -I site/_tools/make_images.py  # пересобрать картинки из app/Ritual/Snapshots и design/icons
```

## Где сайт сейчас (домен с 11.12.2026)

- Адрес: **https://jointreaty.com/** — политика `/privacy.html`, поддержка `/support.html`, условия `/terms.html`, файл настроек `/config.json`. `www.jointreaty.com` и `http://` ведут на `https://jointreaty.com/`; старый `ivnlap.github.io/treaty-site/…` переадресует сюда же (301).
- Репозиторий: https://github.com/ivnlap/treaty-site (публичный, ветка `main`, Pages — «Deploy from a branch», `/ (root)`, файл `CNAME` = `jointreaty.com`, Enforce HTTPS включён; сертификат GitHub, продлевается сам).
- Домен и DNS — Cloudflare (регистратор и DNS). Записи сайта: 4 × A `185.199.108–111.153`, 4 × AAAA `2606:50c0:8000–8003::153`, `www` CNAME `ivnlap.github.io` — все **DNS only** (без прокси Cloudflare, иначе GitHub не продлит сертификат).
- Почта: Cloudflare Email Routing — `support@jointreaty.com` пересылается на Gmail Ивана (MX `route1–3.mx.cloudflare.net`, SPF, DKIM `cf2024-1._domainkey` — добавлены Cloudflare и закреплены). Отправки писем с домена нет (решение Ивана 11.12.2026).
- В репозиторий кладём только публикуемое + `README.md`, `_config.yml`, `CNAME`; `_ref`, `_shots`, `_tools` не загружаем.

Как обновить сайт: склонировать репозиторий, скопировать в него содержимое `site/` (`rsync -a --delete --exclude .git --exclude _ref --exclude _shots --exclude _tools`), закоммитить, отправить в `main`; Pages пересобирается за 30–60 с.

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
| `proPlacement` | Где показывать экран Pro. **Версия без Pro поле не читает** (пакет N1); оставлено, потому что тот же файл читает сборка с Pro (TestFlight 31) — у неё без поля то же умолчание | `onboardingEnd` |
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

## Языки (15.12.2026)

- **Английский — основной**, страницы в корне. **Русский** — те же страницы в `ru/` (`/ru/`, `/ru/privacy.html`, `/ru/support.html`, `/ru/terms.html`, `/ru/404.html`). Переводы — по `ru/glossary.md` (на «ты», «мин», 24 часа, «Здоровье», «Перенос · вкл / выкл», «Открыть · 5 мин»).
- **Переключатель «EN · RU»** в шапке каждой страницы ведёт на ту же страницу другого языка; скрипт переносит якорь (`support.html#unlock` → `ru/support.html#unlock`) — id разделов в обоих языках одинаковые, их нельзя переименовывать по одному языку.
- **Автоперехода по языку браузера нет и подсказок тоже** (решение Ивана 15.12: «пусть просто будет базово на английском и смена языка на сайте»): сайт открывается по-английски, язык меняется только переключателем «EN · RU».
- В `<head>` у пар: `<html lang>`, `hreflang` en / ru / x-default (x-default → английская), свои `<title>`, описание, `og:locale`, `og:` и превью (`og-ru.jpg` у русских).
- **Юридические страницы:** вверху русских privacy и terms — «Это перевод для удобства. Юридически значимой считается английская версия». Меняешь английский текст — поправь и русский, даты «Обновлено» держи одинаковыми.
- **404:** GitHub Pages отдаёт один `404.html` на весь сайт; если неверный адрес внутри `/ru/`, страница сама переключается на русский (атрибуты `data-ru…`). `ru/404.html` — только для переключателя.
- `config.json` один на оба языка. `_config.yml` папку `ru/` не исключает — она публикуется.
- Картинки экранов на русских страницах — снимки русского приложения (с 16.12.2026, `app-nopro-ru/Ritual/Snapshots/app-ru/site/`) → `assets/img/ru/screen-home / earned / night / wallet.webp` (WebP 640 × 1385, как `make_images.py`); пересобрать — `make_images_ru.py`, затем `shots.py` и `compare_lang.py`. Щит на сайте — не картинка, а HTML.
