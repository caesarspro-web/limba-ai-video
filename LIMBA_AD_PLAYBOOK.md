# LIMBA — Playbook для вертикального AI-ролика (15s, 9:16, 4K)

Рецепт, по которому собран одобренный ролик. Работает через Higgsfield
(модели Nano Banana + Seedance 2.0 + Topaz). Все промпты — на английском
(модели лучше слушаются английский). Пояснения — на русском.

---

## 0. ГЛАВНЫЙ ВЫВОД (почему этот подход сработал)

Ролик — это **ОДИН непрерывный клип Seedance 2.0 на 15 секунд**, а НЕ склейка
многих коротких клипов.

- ❌ Не склеивать клипы через `explainer_video` — он растягивает каждый блок
  до ~10 сек и морозит последний кадр (из-за этого был бракованный ролик на 49 сек
  со стоп-кадрами).
- ✅ Один клип Seedance = точная длительность, движение всё время, без фризов.
- ✅ `start_image` задаёт ПЕРВЫЙ кадр (крючок-селфи), `end_image` задаёт
  ПОСЛЕДНИЙ кадр (брендовая заставка с CTA). Модель сама делает путь между ними.
- ✅ `image_references` = портреты-стили → та же героиня переодевается в разные
  образы, лицо сохраняется.

Пайплайн: **картинки-кадры (Nano Banana) → один клип (Seedance) → апскейл (Topaz 4K)**.

---

## 1. ГЕРОИНЯ (identity anchor)

Держим одно лицо через ВЕСЬ ролик = один «якорный» портрет, от которого
генерим все стили. Так лицо не «плывёт».

- Якорь в этом ролике: media_id `fccabc8c-8f88-4bb6-ab87-7adb5391b2e9`
  (девушка в чёрном пиджаке + лаймовый акцент).
- Чтобы поменять героиню — сделай новый якорный портрет и подставь его id везде.

> ⚠️ Если старый media из библиотеки не принимается генерацией — переимпортни его
> по URL через `media_import_url`, получишь свежий рабочий media_id.

---

## 2. КАРТИНКИ-КАДРЫ (модель: `nano_banana_2`, 9:16, 2k)

### 2.1 Шаблон промпта для СТИЛЯ-портрета (identity-locked)
Меняем только `[СТИЛЬ]`, лицо держим фразой про identity:

```
[STYLE DESCRIPTION] portrait of the EXACT same woman from the reference image —
identical face, identical bone structure, same eyes, nose and lips, do NOT change
her facial identity. [WARDROBE / LIGHTING / SETTING]. premium 4K detail, natural
skin tones, medium portrait framing chest-up, centered.
```
- medias: `[{role:"image", value: <ЯКОРЬ>}]`
- 7 использованных стилей: `moody warm editorial` · `high-fashion Vogue hard flash,
  seamless colored backdrop` · `neon cyberpunk, magenta & cyan rim, wet street` ·
  `epic fantasy warrior, dramatic key light, wind in hair` · `clean LinkedIn headshot,
  soft softbox, neutral bg` · `red-carpet glam, flashbulb bokeh` · `retro 35mm film,
  grain, warm nostalgic tones`.

### 2.2 Кадр-КРЮЧОК (первый кадр ролика, `start_image`)
```
Authentic casual real iPhone mirror selfie of the EXACT same woman from the reference
image — identical face... Plain everyday bathroom, natural soft window light, minimal
makeup, slightly imperfect candid snapshot, holding up a smartphone to a mirror,
realistic amateur photo look, medium framing.
```

### 2.3 ЗАСТАВКА-CTA (последний кадр, `end_image`) — БЕЗ человека!
> ⚠️ НЕ подавать фото девушки как референс сюда — иначе на заставке появится
> «половина девушки». Генерить как чистую графику, medias пустой.
```
Premium minimalist app advertisement END CARD. Deep midnight #0B0712 solid background.
NO people, graphic only. Centered near top: a circular swirling ribbon logo mark, glossy
gradient ring magenta→purple→orange→red with a white circular center. Below: lowercase
wordmark 'Limba' (ALWAYS a CAPITAL letter L, never lowercase) in lime-green #B8FF3B, tight tracking. Then bold white uppercase two lines:
'ONE SELFIE.' / 'ENDLESS YOU.'. Near bottom a black rounded 'Download on the App Store'
badge with a white Apple logo. Under it small muted grey: 'Photos & Reels  Free on iOS  4.9 stars'.
Elegant Apple-style, subtle lime-green glow, clean negative space, crisp legible typography.
```

---

## 3. ГЛАВНЫЙ КЛИП (модель: `seedance_2_0`) — сердце ролика

### Параметры (точно как в одобренном ролике)
| Параметр | Значение |
|---|---|
| `model` | `seedance_2_0` |
| `duration` | `15` |
| `aspect_ratio` | `9:16` |
| `resolution` | `720p` (для проверки) → финал через Topaz 2160p |
| `mode` | `fast` (дёшево, ~52 кр) / `std` для макс. качества (~135 кр) |
| `genre` | `epic` |
| `generate_audio` | `true` |
| `declined_preset_id` | подставить id, если Higgsfield предложит пресет |

### medias (роли важны!)
```
start_image      → кадр-крючок (селфи)          f80cc9c9-...
end_image        → заставка-CTA                  891223a6-...
image_references → стиль 1 (editorial)           287d58a4-...
image_references → стиль 2 (cyberpunk)           06f0125a-...
image_references → стиль 3 (red-carpet)          ccd8dd49-...
```

### ТОЧНЫЙ ПРОМПТ (одобренный)
```
Hyper-dynamic premium vertical advertisement for an AI photo app. It OPENS on a young
woman taking a casual phone selfie in a plain mirror, ordinary lighting. A bright lime-green
flash bursts across the frame, and she instantly TRANSFORMS through a fast, punchy montage
of cinematic portrait styles of the SAME woman with the SAME face throughout: moody warm
editorial, glossy high-fashion flash, neon magenta-cyan cyberpunk, luxurious red-carpet
glam. Each look holds for a beat with energetic camera push-ins and snappy whip transitions,
premium and high-fashion, deep midnight background with lime-green accents. The energy peaks,
then the montage resolves and settles onto a clean branded end screen showing the logo and
the download call to action. Consistent identity, no face distortion, silky cinematic
motion, vertical 9:16, premium commercial look.
```

**Структура промпта (чтобы редактировать):**
1. `It OPENS on ...` — первая сцена (крючок).
2. `A [X] flash ... TRANSFORMS through ...` — переход + перечисление стилей.
3. `Each look holds for a beat with [движение камеры]` — ритм и динамика.
4. `resolves and settles onto a clean branded end screen ... call to action` — финал/CTA.
5. Хвост качества: `consistent identity, no face distortion, silky motion, 9:16, premium`.

---

## 4. ФИНАЛ — апскейл в 4K (модель: `topaz` video)
```
provider: topaz
video_id: <id одобренного клипа>
resolution: 2160p
aspect_ratio: 9:16
```
Апскейлить ИМЕННО одобренный клип (не перегенерировать!), чтобы сохранить то,
что понравилось. 720p → 3840×2160.

---

## 5. МУЗЫКА (если нужна своя дорожка)
Higgsfield `generate_audio` умеет только речь (TTS), музыку не делает. Приёмы:
- оставить `generate_audio:true` у Seedance — даёт нативный саунд/бит под клип;
- ИЛИ своя дорожка: нарезать mp3 локально (ffmpeg), закоммитить в ветку, затем
  `media_import_url` по raw-URL GitHub (прямой upload в Higgsfield заблокирован сетью).
  Готовые сегменты лежат в `assets/ad-music/`.

---

## 6. ЧЕК-ЛИСТ / ГРАБЛИ
- ✅ Один клип Seedance = точные 15 сек. НЕ использовать `explainer_video` для монтажа.
- ✅ Один якорный портрет на все стили → лицо стабильно.
- ✅ `end_image` = чистая CTA-заставка, БЕЗ человека.
- ✅ Предлагают пресет → повторить с `declined_preset_id`, чтобы генерить буквально.
- ✅ Сначала `fast/720p` (дёшево) → одобрение → `Topaz 2160p`.
- ⚠️ Текст на заставке модель может исказить — проверять глазами (или заранее
  готовить заставку с гарантированно верным текстом).

---

## 7. Как быстро сделать ДРУГОЙ такой же ролик
1. Новый якорный портрет героини (или тот же).
2. 3–5 стиль-портретов по шаблону из §2.1 (меняешь `[STYLE]`).
3. Новая заставка-CTA (§2.3) — меняешь текст/лого.
4. Один Seedance-клип (§3): подставляешь start/end/references + правишь промпт под сцены.
5. Topaz 4K (§4). Готово.
