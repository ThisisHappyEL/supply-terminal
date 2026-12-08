# USER
Привет! Откликнулся на вакансию, по которой теперь нужно сделать с тобой в команде тестовое. Из предложенных вариантов тестовых мне больше всего приглянулось это:

Тестовое задание: От ларька до торговой сети
Создайте игру про работу магазина и развитие бизнеса. Игрок начинает с небольшого ларька и постепенно открывает магазин, а затем торговую сеть.
Покупатели приходят за товарами, поставщики привозят партии, а игрок следит за остатками и деньгами. По мере роста становится больше операций и появляются новые задачи.
Что нужно сделать
Добавить товары, деньги магазина, покупателей, закупки и продажи.
Показать развитие от ларька к магазину и затем к сети. Условия перехода и новые возможности выберите сами.
Хранить количество и цены товаров, а также историю операций по каждому магазину.
Показывать выручку, расходы, остатки и деньги. Игрок может забирать часть заработанных денег себе.
Создать таблицы с поиском и фильтрацией товаров и операций. Дать возможность сверить итоги с записями.
Добавить способ создать большой поток операций. Например, сгенерировать покупки за несколько игровых дней.
Дать игроку настроить правило автоматизации. Например, заказ товара при низком остатке.
Добавить адаптацию одной из систем по накопленным данным. Например, менять спрос на основе прошлых продаж.
Важная логика
Поставка увеличивает запас и уменьшает деньги. Продажа уменьшает запас и увеличивает деньги.
Нельзя продать товар, которого нет. Объясните, что происходит, если не хватает денег на заказ.
Деньги, которые игрок забрал себе, показывайте отдельно. Итоги должны сходиться с операциями.
Покажите, когда автоматизация сработала и что она изменила.
Адаптация влияет на будущие действия, но не меняет проведённые операции. Сохраняйте её параметры и добавьте сброс.
Сохраняйте прогресс игры после перезапуска.
Для каждой операции сохраняйте её тип, магазин, товары, количество и связанные суммы. Игрок должен видеть, как операция изменила остатки и деньги.
Объясните, какие расходы входят в итог и как рассчитывается результат за период. Не смешивайте деньги магазина с суммой, которую забрал игрок.
Покажите условия перехода между этапами и новые возможности после расширения. Игрок должен понимать, зачем принимать решения и к чему они приводят.
Визуальная часть
Создайте интерфейс игры, а не только таблицу. Покажите магазин, покупателей или другие элементы мира, которые помогают понять происходящее.
Выделите важные показатели и действия игрока. Таблицы должны оставаться читаемыми при большом количестве операций. Продумайте работу на широком и узком экране. Стиль, анимации и игровые детали выберите сами.
Как проверить
Примите поставку и проведите продажу. Проверьте остатки и деньги. Настройте правило, создайте большой набор операций и сверьте итоги. Покажите развитие бизнеса и изменение поведения после накопления данных.
Что сдать
Репозиторий, скриншоты, README и историю работы с AI. Общие требования описаны в файле «СНАЧАЛА_ПРОЧИТАЙТЕ.md».

--------------------------------------------------------------------------------------

В свою очередь вот документ, в котором описана общая работа:

Тестовые задания для программистов
Выберите одно задание и создайте работающий прототип. Нам важно увидеть, как вы мыслите, используете AI, работаете с данными и проверяете результат.
Варианты заданий
Личный календарь и новости — персональная страница с привычками, календарём и новостями.
Фабрика опросников — создание викторин на основе популярных тем.
Живой собеседник — персонаж с характером, эмоциями и собственной жизнью.
Переводчик животных — трактовка сигналов животных на основе источников.
От ларька до торговой сети — игра про магазин, учёт и автоматизацию.
Общие правила
Выберите любые технологии, AI-инструменты, библиотеки и API. Можно использовать AI на всех этапах работы.
Мы не предоставляем платные доступы. Используйте бесплатные сервисы или свои подписки. Для проверки проекта платная подписка не должна быть обязательной.
Выберите дизайн, архитектуру и дополнительные возможности самостоятельно. Основной сценарий должен работать.
Продумайте визуальный стиль и удобство интерфейса. Проверяющий должен понимать, что происходит после каждого действия.
Добавьте адаптацию к новым данным или действиям пользователя. Например, меняйте веса факторов или правила. Переобучать AI-модель не обязательно.
Покажите, какие данные изменили поведение системы. Сохраните параметры адаптации и добавьте возможность их сбросить.
Что прислать
Ссылку на репозиторий с исходным кодом.
Скриншоты основных экранов. При желании добавьте ссылку на работающую версию.
README: запуск, проверка, данные, логика, внешние сервисы и известные ограничения.
Читаемую историю работы с AI: ваши сообщения и ответы инструмента.
В README объясните сигналы адаптации, начальные параметры, правила изменения и ограничения. Укажите, где хранится состояние и как его сбросить.
Объясните ключевые решения в коде и дизайне. На следующем этапе мы можем попросить вас показать работу проекта и ответить на вопросы о реализации.
Историю работы с AI можно выгрузить из инструмента или сохранить в файлах. Отдельный отчёт после каждого действия не нужен. Если диалогов несколько, приложите их и укажите порядок. Если часть истории недоступна, напишите об этом.
Удалите из проекта и истории ключи, пароли и личные данные. Если для запуска нужен ключ, объясните, как его получить и куда добавить. Для недоступных сервисов приложите примеры данных и объясните, как включить реальные запросы.

--------------------------------------------------------------------------------------

В рамках обсуждения задания в главной ветке пришли к этим вещам:

Стек и формат работы
- Стек: React + TypeScript + Vite + Tailwind CSS + Lucide Icons + Vitest (юнит-тесты для ядра экономики, сверки, ограничений и адаптации).
- Хранение прогресса и параметров адаптации: localStorage (сохраняется после перезапуска браузера).
Ну и описанное в ТЗ: отсутствие платных LLM и чистый README

Сеттинг и этапы развития
- Предметная область: снабжение шахтерской экспедиции (понятная классическая модель: закупка партий у поставщиков за деньги -> продажа покупателям-шахтерам за деньги, без сложного крафта, чтобы бухгалтерия оставалась прозрачной).
- Товары: понятные с первого взгляда позиции вроде «Тормозок (паек)», «Налобный фонарь», «Фильтр респиратора», «Усиленная кирка», «Спецовка», «Аптечка», «Кристалл-батарея» и т.п.
- Этапы развития (условия перехода и новые возможности четко видны в интерфейсе):
  1) Полевой ларек: 1 точка, базовый ассортимент, ручные закупки/продажи.
  2) Магазин сектора: открывается при достижении порога выручки/денег/операций - расширяется ассортимент и вместимость, открываются правила автоматизации и генерация потока дней.
  3) Торговая сеть: открываются 2-3 филиала («Ствол №1», «Глубокий горизонт», «База снабжения») со своими остатками, ценами и историей операций.
(выше описаны примеры. Не бери их за аксиому. По ходу дела разберёмся)

Критичная бизнес-логика и математика (строгие инварианты)
- Мультимагазинность (storeId у остатков, цен и операций) закладывается в модель данных с самого начала.
- Все деньги хранятся и считаются строго в целых числах (целые рубли или копейки, без float).
- Единый неизменяемый журнал операций (ledger): каждая запись хранит тип (поставка, продажа, вывод владельцу, автозаказ, отказ из-за нехватки товара/денег, апгрейд), магазин, товар, количество, сумму, а также влияние на кассу и остатки.
- Деньги магазина и деньги, которые игрок забрал себе (личный капитал), строго разделены и не смешиваются. Вывод себе уменьшает кассу магазина, но не является операционным расходом магазина.
- В интерфейсе и README четко расписано, какие расходы входят в итог и как считается результат за период (выручка - расходы = прибыль).
- Встроенная математическая «Сверка итогов»: функция и индикатор в UI, которые пересчитывают баланс кассы и остатки по записям журнала и показывают, что итоги сходятся.
- Защита от минусов: нельзя продать товар при нулевом остатке (фиксируется отказ/упущенный спрос), а при нехватке денег на ручной или автоматический заказ касса в минус не уходит (заказ отклоняется с явной записью причины в логе/журнале).

Поток операций, автоматизация и адаптация
- Генерация большого потока операций: кнопки симуляции (например, «+1 игровой день», «+5 дней», «+30 покупателей») для быстрого накопления истории.
- Правила автоматизации: настраиваемое игроком правило по товару/магазину (например, автозаказ Y шт., если остаток <= порога X, при наличии денег в кассе). Каждое срабатывание явно помечено в журнале и уведомлениях.
- Адаптация по накопленным данным: влияет только на будущие события и никогда не меняет прошлые операции. Например, динамический коэффициент спроса (demandMultiplier) по паре «товар + магазин» меняется от прошлых серий успешных продаж (повышает спрос) и отказов из-за пустых полок (снижает лояльность и спрос), и/или скидка поставщика при регулярных закупках.
- В интерфейсе есть наглядная панель «Инспектор адаптации»: текущие коэффициенты, какие именно накопленные события их сдвинули («Было -> Стало: причина»), сохранение в localStorage и отдельная кнопка «Сбросить адаптацию» (не сбрасывает всю игру).

Визуальная часть и UX
- Стиль: темная индустриальная тема («Терминал снабжения»: графит + теплый янтарный акцент), иконки lucide-react + инлайн-SVG визуал точки, меняющийся по мере роста от ларька к магазину и сети (без ручного рисования спрайтов).
- Игровая сцена (не просто голая таблица): зона поставок (реагирует на автозаказ), витрина с полками товаров и индикаторами заполненности, очередь покупателей-шахтеров с реакциями («купил» / «ушел без товара») и легкими CSS-анимациями сумм (+450 руб.).
- Таблицы товаров и операций: поиск, фильтрация (по магазину, товару, типу операции), пагинация для комфортной работы при сотнях записей и адаптивная верстка под широкий и узкий экраны.

--------------------------------------------------------------------------------

Как тебе? Всё понятно? В виду ориентированности вакансии и тестового на работу с нейросетью нам не придётся "симулировать" для отчётности по истории переписки с тобой какую-то нереально серьёзную переписку, но держи в голове то, что потом нужно будет её прикрепить. Ранее уже это делал. Вроде бы лучше способа, чем ткнуть Raw mode в Google AI Studio и "втупую" копировать каждый мой запрос и твой ответ, ещё не придумали. Так и поступим, но это уже в конце. А пока - дай обратную связь и сможем приступать. Работа, если что, из под WSL (Ubuntu) и VS Code.

А, и самое главное для плодотворной и комфортной работы - весь код и создание файлов, пожалуйста, облачи в формат скриптов для консоли через Echo или что-то схожее. Это безумно ускоряет и упрощает работу и даже приближает к полноценной работе с AI-агентом с доступом к файлам

# ASSISTANT


Привет! Всё абсолютно понятно, концепция и требования выверены отлично. Постановка задачи с сеттингом снабжения шахтёрской экспедиции — прямо в яблочко: она сразу даёт понятную экономику без искусственного усложнения, но при этом позволяет сделать сочный, атмосферный UI в духе промышленного терминала, а не «очередную скучную админку».

Ниже короткая обратная связь по ключевым моментам и план, как мы построим работу.

### 1. Формат выдачи кода для WSL (Ubuntu)
Использовать `echo` для многострочного TypeScript/JSX-кода опасно — легко сломаться на кавычках, переносах строк, знаках `$` (шаблонные строки) и спецсимволах.
Поэтому для создания и обновления файлов я буду давать блоки через **`cat << 'EOF'`** с предварительным `mkdir -p`. В одинарных кавычках `'EOF'` bash вообще ничего не экранирует и не интерпретирует — копируешь блок в терминал WSL, жмёшь Enter, и файл создаётся ровно в том виде, в каком задуман.

### 2. Архитектура и математика (что важно заложить сразу)
Чтобы приложение прошло любую проверку дотошного ревьюера, разделим **чистое игровое ядро** и **React-интерфейс**:

1. **Ядро (`src/engine/`) на чистом TypeScript (без привязки к React):**
   * Вся логика переходов состояния (`dispatch` / чистые функции): закупка, продажа, вывод средств, апгрейд этапа, тик симуляции (покупатели), срабатывание автоматизации, пересчёт адаптации.
   * **Деньги — строго целые числа** (например, кредиты / ₽ без копеек/float). Никаких погрешностей округления `0.1 + 0.2`.
   * **Строгий учёт и Сверка (Reconciliation):**
     * Выручка = сумма успешных продаж.
     * Расходы = сумма оплаченных поставок (+ отдельно отображаем расходы на расширение/открытие филиалов, чтобы не было путаницы).
     * Вывод средств владельцу (`Личный капитал`) уменьшает кассу магазина, но **не попадает в операционные расходы** и считается отдельно.
     * Напишем функцию `reconcileLedger(state)`, которая проходит по всему неизменяемому журналу с самого первого шага (начальный капитал + все движения денег и остатков) и сверяет его с текущим состоянием каждого магазина. Если всё сходится — в шапке горит зелёный индикатор сверки (и можно открыть модалку/панель с подробной разбивкой расчёта).
   * **Адаптация (прозрачная и обратимая):**
     * Например, `demandMultiplier` (от `0.60` до `1.60`, хранится в процентах/целых базисных пунктах или с чётким округлением при расчёте шанса спроса) для связки `(storeId, productId)` + опционально `supplierDiscountPct` (скидка за серию закупок).
     * Успешная продажа подталкивает спрос вверх (доверие растёт), отказ из-за пустой полки — снижает.
     * Адаптация пишется в лог адаптации (`Было -> Стало: причина`) и **никогда** не пересчитывает прошлые записи журнала. Сброс адаптации обнуляет только коэффициенты и историю изменений адаптации, не трогая деньги, товары и журнал операций.

2. **Тесты (`Vitest`):**
   * Покроем тестами: запрет продажи при остатке 0, запрет закупки при нехватке денег, корректность разделения кассы и личного капитала, работу автозаказа, неизменность прошлых операций после адаптации + сброс адаптации, и главное — математическую сверку после сотни случайных операций.

3. **Этапы развития (прозрачные условия и мотивация):**
   * **Этап 1: Полевой ларёк («Ствол №1»)** — базовые 4 товара, ручные закупки и приём покупателей.
   * **Этап 2: Магазин сектора** — открывается при накоплении условий (например, проведено ≥ 15 успешных операций и накоплена целевая сумма в кассе/выручке + кнопка оплаты апгрейда). Даёт: +3 новых высокомаржинальных товара, увеличенный лимит склада, **Автоматизацию закупок** и **Симулятор потока дней**.
   * **Этап 3: Торговая сеть** — открываются ещё 2 филиала («Глубокий горизонт», «База снабжения») со своими складами, своими ценами/наценками, независимыми правилами автозаказа и сводной аналитикой по всей сети.

4. **Визуал («Терминал снабжения»):**
   * Не просто таблица, а живой экран локации: SVG-схема точки (меняется с ростом от ларька к сети), блок приёмки поставок (мигает при автозаказе), полки витрины с полосками заполненности, и лента/очередь шахтёров-покупателей со статусами («Купил на +320 ₽», «Ушёл: пустая полка») + всплывающие суммы.
   * Таблицы с поиском, фильтрами (магазин, товар, тип операции) и пагинацией.
   * Адаптивность под десктоп и мобильные/узкие экраны.

---

### Наш пошаговый план
1. **Шаг 1:** Инициализируем проект (Vite + React + TS + Tailwind + Lucide + Vitest) и проверяем, что всё собирается и запускается.
2. **Шаг 2:** Пишем типы, константы (товары, этапы, филиалы) и всё экономическое ядро + функцию сверки.
3. **Шаг 3:** Пишем и прогоняем unit-тесты в Vitest, чтобы на 100% зацементировать математику.
4. **Шаг 4:** Собираем визуальную часть (Игровая сцена, панель управления, таблицы с фильтрами и пагинацией, инспектор адаптации, правила автоматизации, модалка сверки и правил расчёта прибыли).
5. **Шаг 5:** Финальное тестирование сценариев, доработка UX/адаптивности, написание подробного `README.md` (с описанием всех формул, адаптации, ограничений и хранения в `localStorage`).

Если всё устраивает — скажи, и в следующем сообщении я дам команды для **Шага 1: разворачивание проекта в WSL** (уточни только, есть ли уже папка с git-репозиторием или создаём с нуля).

# USER

Да, вроде всё по делу и в порядке. Давай приступать. Нет, директории проекта, как и инициализированного гита и/или гитхаб репозитория пока нет

# ASSISTANT


Отлично, начинаем с чистого листа!

**Шаг 1: Инициализация проекта и окружения**

Создадим папку `supply-terminal`, инициализируем Git, установим React, TypeScript, Vite, Tailwind CSS (v4 через официальный плагин для Vite), Lucide Icons и Vitest.

Скопируй и выполни первый блок команд в терминале WSL (в той папке, где хочешь разместить проект):

```bash
mkdir -p supply-terminal/src && cd supply-terminal
git init

npm init -y
npm pkg set type="module" \
  scripts.dev="vite" \
  scripts.build="tsc --noEmit && vite build" \
  scripts.preview="vite preview" \
  scripts.test="vitest" \
  scripts.test:run="vitest run" \
  scripts.typecheck="tsc --noEmit"

npm install react react-dom lucide-react
npm install -D vite @vitejs/plugin-react typescript @types/react @types/react-dom tailwindcss @tailwindcss/vite vitest
```

Теперь вторым блоком создадим все базовые конфиги и стартовую заглушку приложения:

```bash
cat << 'EOF' > .gitignore
node_modules
dist
.DS_Store
*.local
.env
.env.*
EOF

cat << 'EOF' > tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
EOF

cat << 'EOF' > vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
EOF

cat << 'EOF' > vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
  },
});
EOF

cat << 'EOF' > index.html
<!doctype html>
<html lang="ru" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Терминал снабжения — От ларька до торговой сети</title>
  </head>
  <body class="bg-zinc-950 text-zinc-100 antialiased selection:bg-amber-500/30 selection:text-amber-200">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

cat << 'EOF' > src/index.css
@import "tailwindcss";

@layer base {
  body {
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
}

/* Индустриальный скроллбар */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: #18181b;
}
::-webkit-scrollbar-thumb {
  background: #3f3f46;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #f59e0b;
}
EOF

cat << 'EOF' > src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
EOF

cat << 'EOF' > src/App.tsx
import { Pickaxe, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-950 text-zinc-100">
      <div className="max-w-md w-full rounded-xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Pickaxe className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Терминал снабжения</h1>
            <p className="text-xs text-zinc-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              Стенд готов к разработке
            </p>
          </div>
        </div>
        <p className="text-sm text-zinc-300">
          React + TypeScript + Tailwind CSS + Lucide Icons успешно инициализированы.
        </p>
      </div>
    </div>
  );
}
EOF
```

Теперь проверь, что сборка и проверка типов проходят чисто (и при желании сразу открой VS Code):

```bash
npm run build
```

Если команда завершится без ошибок, можно заодно сделать первый коммит (`git add . && git commit -m "chore: init project"`) и написать мне — сразу перейдём к **Шагу 2: проектированию и написанию ядра экономики, этапов, автоматизации, адаптации и сверки**.

# USER

Все команды выполнены. После билда выскочила только ошибка импорта

> supply-terminal@1.0.0 build
> tsc --noEmit && vite build

src/main.tsx:3:8 - error TS2882: Cannot find module or type declarations for side-effect import of './index.css'.

3 import './index.css';
         ~~~~~~~~~~~~~


Found 1 error in src/main.tsx

# ASSISTANT

Отличный улов! В TypeScript 5.6+ при сборке без `vite-env.d.ts` возникает ошибка `TS2882` на импорт CSS. Добавим декларации типов Vite и сразу перейдём к **Шагу 2: созданию чистого экономического ядра в `src/engine/`**.

В ядре мы заложим:
1. **`types.ts`** — строгие типы (все денежные суммы и количества строго целые).
2. **`catalog.ts`** — товары шахтёрской экспедиции, 3 филиала и этапы развития (Ларёк -> Магазин сектора -> Торговая сеть) с понятными условиями перехода.
3. **`reconcile.ts`** — математическая сверка: пересчёт кассы и остатков по неизменяемому журналу операций + расчёт выручки, закупок, вложений в развитие и отдельного личного капитала владельца.
4. **`gameEngine.ts`** — все операции (закупка, продажа, отказы при нуле, вывод владельцу, апгрейд этапов, автозаказ при низком остатке, адаптация спроса и скидок поставщика, симулятор покупателей и дней).
5. **`storage.ts`** — сохранение и загрузка состояния из `localStorage`.

Выполни этот блок в терминале WSL:

```bash
mkdir -p src/engine

cat << 'EOF' > src/vite-env.d.ts
/// <reference types="vite/client" />
EOF

cat << 'EOF' > src/engine/types.ts
export type StageId = 'stall' | 'store' | 'network';

export type StoreId = 'stvol-1' | 'horizon' | 'base';

export type ProductId =
  | 'ration'
  | 'headlamp'
  | 'filter'
  | 'pickaxe'
  | 'suit'
  | 'medkit'
  | 'battery'
  | 'scanner';

export type LedgerEntryType =
  | 'initial_capital'
  | 'supply'
  | 'auto_supply'
  | 'sale'
  | 'rejected_sale'
  | 'rejected_supply'
  | 'owner_withdrawal'
  | 'upgrade'
  | 'transfer_out'
  | 'transfer_in';

export interface ProductDefinition {
  id: ProductId;
  name: string;
  unit: string;
  category: string;
  baseCost: number;
  defaultPrice: number;
  unlockStage: StageId;
  baseDemandWeight: number;
  description: string;
}

export interface StageConfig {
  id: StageId;
  title: string;
  subtitle: string;
  maxStockPerProduct: number;
  nextStage: StageId | null;
  features: string[];
}

export interface UpgradeRequirements {
  targetStage: StageId;
  minOperations: number;
  minRevenue: number;
  cost: number;
  branchSeedCash?: number;
}

export interface StoreState {
  id: StoreId;
  name: string;
  sector: string;
  description: string;
  unlocked: boolean;
  cash: number;
  inventory: Record<ProductId, number>;
  prices: Record<ProductId, number>;
}

export interface LedgerEntry {
  id: string;
  seq: number;
  day: number;
  timestamp: number;
  type: LedgerEntryType;
  storeId: StoreId;
  relatedStoreId?: StoreId;
  productId?: ProductId;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  cashDelta: number;
  stockDelta: number;
  ownerDelta: number;
  balanceAfter: number;
  stockAfter?: number;
  note: string;
  isAuto?: boolean;
  automationRuleId?: string;
}

export interface AutomationRule {
  id: string;
  storeId: StoreId;
  productId: ProductId;
  enabled: boolean;
  threshold: number;
  orderQty: number;
}

export interface AdaptationLogEntry {
  id: string;
  seq: number;
  day: number;
  timestamp: number;
  storeId?: StoreId;
  productId: ProductId;
  metric: 'demand' | 'discount';
  oldValue: number;
  newValue: number;
  reason: string;
}

export interface AdaptationState {
  demandPercent: Record<StoreId, Record<ProductId, number>>;
  successStreak: Record<StoreId, Record<ProductId, number>>;
  purchasedUnits: Record<ProductId, number>;
  supplierDiscountPct: Record<ProductId, number>;
  logs: AdaptationLogEntry[];
}

export interface SimulationEvent {
  id: string;
  day: number;
  timestamp: number;
  storeId: StoreId;
  productId?: ProductId;
  kind: 'sale' | 'rejected_sale' | 'supply' | 'auto_supply' | 'rejected_supply' | 'upgrade';
  amount: number;
  quantity: number;
  message: string;
}

export interface GameState {
  version: number;
  stage: StageId;
  day: number;
  nextSeq: number;
  ownerCapital: number;
  activeStoreId: StoreId;
  stores: Record<StoreId, StoreState>;
  ledger: LedgerEntry[];
  automationRules: AutomationRule[];
  adaptation: AdaptationState;
  recentEvents: SimulationEvent[];
}

export interface ActionResult {
  state: GameState;
  ok: boolean;
  message: string;
  reason?:
    | 'insufficient_funds'
    | 'out_of_stock'
    | 'capacity_exceeded'
    | 'locked'
    | 'invalid_input'
    | 'requirements_not_met';
}

export interface SimulationSummary {
  daysSimulated: number;
  customersServed: number;
  salesCount: number;
  rejectedSalesCount: number;
  autoOrdersTriggered: number;
  autoOrdersRejected: number;
  revenueGenerated: number;
}
EOF

cat << 'EOF' > src/engine/catalog.ts
import { ProductDefinition, ProductId, StageConfig, StageId, StoreId, UpgradeRequirements } from './types';

export const PRODUCTS: ProductDefinition[] = [
  {
    id: 'ration',
    name: 'Тормозок (паёк)',
    unit: 'шт.',
    category: 'Провизия',
    baseCost: 80,
    defaultPrice: 130,
    unlockStage: 'stall',
    baseDemandWeight: 32,
    description: 'Горячий рацион смены для работы в забое.',
  },
  {
    id: 'headlamp',
    name: 'Налобный фонарь',
    unit: 'шт.',
    category: 'Освещение',
    baseCost: 180,
    defaultPrice: 280,
    unlockStage: 'stall',
    baseDemandWeight: 20,
    description: 'Пылевлагозащищённый светодиодный фонарь.',
  },
  {
    id: 'filter',
    name: 'Фильтр респиратора',
    unit: 'шт.',
    category: 'СИЗ',
    baseCost: 110,
    defaultPrice: 175,
    unlockStage: 'stall',
    baseDemandWeight: 26,
    description: 'Сменный картридж от угольной и породной пыли.',
  },
  {
    id: 'pickaxe',
    name: 'Усиленная кирка',
    unit: 'шт.',
    category: 'Инструмент',
    baseCost: 340,
    defaultPrice: 510,
    unlockStage: 'stall',
    baseDemandWeight: 12,
    description: 'Кованый инструмент для плотных рудных жил.',
  },
  {
    id: 'suit',
    name: 'Защитная спецовка',
    unit: 'компл.',
    category: 'СИЗ',
    baseCost: 580,
    defaultPrice: 870,
    unlockStage: 'store',
    baseDemandWeight: 10,
    description: 'Усиленный комбинезон со светоотражающими вставками.',
  },
  {
    id: 'medkit',
    name: 'Шахтёрская аптечка',
    unit: 'шт.',
    category: 'Медицина',
    baseCost: 230,
    defaultPrice: 360,
    unlockStage: 'store',
    baseDemandWeight: 15,
    description: 'Индивидуальный комплект первой помощи.',
  },
  {
    id: 'battery',
    name: 'Кристалл-батарея',
    unit: 'шт.',
    category: 'Энергия',
    baseCost: 900,
    defaultPrice: 1380,
    unlockStage: 'network',
    baseDemandWeight: 8,
    description: 'Ёмкий энергоблок для бурового оборудования.',
  },
  {
    id: 'scanner',
    name: 'Газоанализатор',
    unit: 'шт.',
    category: 'Приборы',
    baseCost: 1350,
    defaultPrice: 2050,
    unlockStage: 'network',
    baseDemandWeight: 6,
    description: 'Карманный датчик метана и угарного газа.',
  },
];

export const PRODUCT_IDS: ProductId[] = PRODUCTS.map((p) => p.id);

export const PRODUCT_MAP: Record<ProductId, ProductDefinition> = PRODUCTS.reduce(
  (acc, product) => {
    acc[product.id] = product;
    return acc;
  },
  {} as Record<ProductId, ProductDefinition>
);

export const STORE_IDS: StoreId[] = ['stvol-1', 'horizon', 'base'];

export const STORES_META: Record<
  StoreId,
  { id: StoreId; name: string; sector: string; description: string }
> = {
  'stvol-1': {
    id: 'stvol-1',
    name: 'Ствол №1',
    sector: 'Верхний ярус',
    description: 'Главная точка у подъёмника первой шахты.',
  },
  horizon: {
    id: 'horizon',
    name: 'Глубокий горизонт',
    sector: 'Уровень -420 м',
    description: 'Подземный пункт выдачи снаряжения у дальнего забоя.',
  },
  base: {
    id: 'base',
    name: 'База снабжения',
    sector: 'Транспортный узел',
    description: 'Крупный терминал на перекрёстке грузовых веток.',
  },
};

export const STAGE_ORDER: StageId[] = ['stall', 'store', 'network'];

export const STAGES: Record<StageId, StageConfig> = {
  stall: {
    id: 'stall',
    title: 'Полевой ларёк',
    subtitle: 'Этап 1 · Ручное управление базовой точкой',
    maxStockPerProduct: 25,
    nextStage: 'store',
    features: [
      '1 торговая точка («Ствол №1»)',
      '4 базовых товара первой необходимости',
      'Вместимость полок: до 25 ед. на позицию',
    ],
  },
  store: {
    id: 'store',
    title: 'Магазин сектора',
    subtitle: 'Этап 2 · Расширение склада и автоматизация',
    maxStockPerProduct: 60,
    nextStage: 'network',
    features: [
      'Доступны правила автозаказа при низком остатке',
      '+2 новых товара: спецовка и аптечка',
      'Вместимость полок увеличена до 60 ед. на позицию',
    ],
  },
  network: {
    id: 'network',
    title: 'Торговая сеть',
    subtitle: 'Этап 3 · Многофилиальное снабжение экспедиции',
    maxStockPerProduct: 120,
    nextStage: null,
    features: [
      'Открываются филиалы «Глубокий горизонт» и «База снабжения»',
      '+2 высокомаржинальных товара: батарея и газоанализатор',
      'Вместимость полок увеличена до 120 ед. на позицию',
    ],
  },
};

export const UPGRADE_REQUIREMENTS: Record<'store' | 'network', UpgradeRequirements> = {
  store: {
    targetStage: 'store',
    minOperations: 10,
    minRevenue: 2500,
    cost: 1000,
  },
  network: {
    targetStage: 'network',
    minOperations: 30,
    minRevenue: 12000,
    cost: 4500, // 2500 ₽ — плата за расширение + по 1000 ₽ стартовой кассы в 2 новых филиала
    branchSeedCash: 1000,
  },
};

export function isProductUnlockedAtStage(productId: ProductId, stage: StageId): boolean {
  const productStage = PRODUCT_MAP[productId].unlockStage;
  return STAGE_ORDER.indexOf(stage) >= STAGE_ORDER.indexOf(productStage);
}

export function getUnlockedProducts(stage: StageId): ProductDefinition[] {
  return PRODUCTS.filter((p) => isProductUnlockedAtStage(p.id, stage));
}
EOF

cat << 'EOF' > src/engine/reconcile.ts
import { PRODUCT_IDS, STORE_IDS } from './catalog';
import { GameState, ProductId, StoreId } from './types';

export interface StoreReconciliation {
  storeId: StoreId;
  actualCash: number;
  ledgerCash: number;
  cashMatches: boolean;
  revenue: number;
  supplyExpenses: number;
  expansionExpenses: number;
  ownerWithdrawn: number;
  stockMismatches: Array<{
    productId: ProductId;
    actual: number;
    ledger: number;
  }>;
  stockMatches: boolean;
}

export interface ReconciliationReport {
  isBalanced: boolean;
  storeChecks: Record<StoreId, StoreReconciliation>;
  totals: {
    initialCapital: number;
    revenue: number;
    supplyExpenses: number;
    expansionExpenses: number;
    operatingProfit: number;
    netBusinessResult: number;
    ownerWithdrawn: number;
    actualOwnerCapital: number;
    ownerMatches: boolean;
    totalNetworkCash: number;
    expectedNetworkCash: number;
    networkCashMatches: boolean;
    successfulOperations: number;
    salesCount: number;
    suppliesCount: number;
    autoSupplyCount: number;
    rejectedSalesCount: number;
    rejectedSupplyCount: number;
  };
}

export function reconcileLedger(state: GameState): ReconciliationReport {
  const ledgerCashByStore: Record<StoreId, number> = {
    'stvol-1': 0,
    horizon: 0,
    base: 0,
  };

  const storeStats: Record<
    StoreId,
    { revenue: number; supplyExpenses: number; expansionExpenses: number; ownerWithdrawn: number }
  > = {
    'stvol-1': { revenue: 0, supplyExpenses: 0, expansionExpenses: 0, ownerWithdrawn: 0 },
    horizon: { revenue: 0, supplyExpenses: 0, expansionExpenses: 0, ownerWithdrawn: 0 },
    base: { revenue: 0, supplyExpenses: 0, expansionExpenses: 0, ownerWithdrawn: 0 },
  };

  const emptyStock = (): Record<ProductId, number> =>
    PRODUCT_IDS.reduce((acc, id) => {
      acc[id] = 0;
      return acc;
    }, {} as Record<ProductId, number>);

  const ledgerStockByStore: Record<StoreId, Record<ProductId, number>> = {
    'stvol-1': emptyStock(),
    horizon: emptyStock(),
    base: emptyStock(),
  };

  let initialCapital = 0;
  let revenue = 0;
  let supplyExpenses = 0;
  let expansionExpenses = 0;
  let ownerWithdrawn = 0;
  let salesCount = 0;
  let suppliesCount = 0;
  let autoSupplyCount = 0;
  let rejectedSalesCount = 0;
  let rejectedSupplyCount = 0;

  for (const entry of state.ledger) {
    ledgerCashByStore[entry.storeId] += entry.cashDelta;

    if (entry.productId && entry.stockDelta !== 0) {
      ledgerStockByStore[entry.storeId][entry.productId] += entry.stockDelta;
    }

    switch (entry.type) {
      case 'initial_capital':
        initialCapital += entry.cashDelta;
        break;
      case 'sale':
        revenue += entry.totalAmount;
        storeStats[entry.storeId].revenue += entry.totalAmount;
        salesCount += 1;
        break;
      case 'supply':
        supplyExpenses += entry.totalAmount;
        storeStats[entry.storeId].supplyExpenses += entry.totalAmount;
        suppliesCount += 1;
        break;
      case 'auto_supply':
        supplyExpenses += entry.totalAmount;
        storeStats[entry.storeId].supplyExpenses += entry.totalAmount;
        suppliesCount += 1;
        autoSupplyCount += 1;
        break;
      case 'upgrade':
        expansionExpenses += entry.totalAmount;
        storeStats[entry.storeId].expansionExpenses += entry.totalAmount;
        break;
      case 'owner_withdrawal':
        ownerWithdrawn += entry.ownerDelta;
        storeStats[entry.storeId].ownerWithdrawn += entry.ownerDelta;
        break;
      case 'rejected_sale':
        rejectedSalesCount += 1;
        break;
      case 'rejected_supply':
        rejectedSupplyCount += 1;
        break;
      case 'transfer_out':
      case 'transfer_in':
        break;
    }
  }

  const storeChecks = {} as Record<StoreId, StoreReconciliation>;
  let allStoresMatch = true;
  let totalNetworkCash = 0;

  for (const storeId of STORE_IDS) {
    const store = state.stores[storeId];
    const ledgerCash = ledgerCashByStore[storeId];
    const cashMatches = store.cash === ledgerCash;
    totalNetworkCash += store.cash;

    const stockMismatches: StoreReconciliation['stockMismatches'] = [];
    for (const productId of PRODUCT_IDS) {
      const actual = store.inventory[productId];
      const ledger = ledgerStockByStore[storeId][productId];
      if (actual !== ledger) {
        stockMismatches.push({ productId, actual, ledger });
      }
    }

    const stockMatches = stockMismatches.length === 0;
    if (!cashMatches || !stockMatches) {
      allStoresMatch = false;
    }

    storeChecks[storeId] = {
      storeId,
      actualCash: store.cash,
      ledgerCash,
      cashMatches,
      revenue: storeStats[storeId].revenue,
      supplyExpenses: storeStats[storeId].supplyExpenses,
      expansionExpenses: storeStats[storeId].expansionExpenses,
      ownerWithdrawn: storeStats[storeId].ownerWithdrawn,
      stockMismatches,
      stockMatches,
    };
  }

  const operatingProfit = revenue - supplyExpenses;
  const netBusinessResult = revenue - supplyExpenses - expansionExpenses;
  const expectedNetworkCash = initialCapital + netBusinessResult - ownerWithdrawn;
  const networkCashMatches = totalNetworkCash === expectedNetworkCash;
  const ownerMatches = state.ownerCapital === ownerWithdrawn;

  return {
    isBalanced: allStoresMatch && networkCashMatches && ownerMatches,
    storeChecks,
    totals: {
      initialCapital,
      revenue,
      supplyExpenses,
      expansionExpenses,
      operatingProfit,
      netBusinessResult,
      ownerWithdrawn,
      actualOwnerCapital: state.ownerCapital,
      ownerMatches,
      totalNetworkCash,
      expectedNetworkCash,
      networkCashMatches,
      successfulOperations: salesCount + suppliesCount,
      salesCount,
      suppliesCount,
      autoSupplyCount,
      rejectedSalesCount,
      rejectedSupplyCount,
    },
  };
}
EOF

cat << 'EOF' > src/engine/gameEngine.ts
import {
  getUnlockedProducts,
  isProductUnlockedAtStage,
  PRODUCT_IDS,
  PRODUCT_MAP,
  STAGES,
  STORE_IDS,
  STORES_META,
  UPGRADE_REQUIREMENTS,
} from './catalog';
import { reconcileLedger } from './reconcile';
import {
  ActionResult,
  AdaptationLogEntry,
  AutomationRule,
  GameState,
  LedgerEntry,
  ProductId,
  SimulationEvent,
  SimulationSummary,
  StoreId,
  StoreState,
} from './types';

export const INITIAL_STORE_CASH = 2500;
const MAX_RECENT_EVENTS = 16;

function createEmptyInventory(): Record<ProductId, number> {
  return PRODUCT_IDS.reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {} as Record<ProductId, number>);
}

function createDefaultPrices(): Record<ProductId, number> {
  return PRODUCT_IDS.reduce((acc, id) => {
    acc[id] = PRODUCT_MAP[id].defaultPrice;
    return acc;
  }, {} as Record<ProductId, number>);
}

function createDemandMatrix(value: number): Record<StoreId, Record<ProductId, number>> {
  return STORE_IDS.reduce((acc, storeId) => {
    acc[storeId] = PRODUCT_IDS.reduce((pAcc, productId) => {
      pAcc[productId] = value;
      return pAcc;
    }, {} as Record<ProductId, number>);
    return acc;
  }, {} as Record<StoreId, Record<ProductId, number>>);
}

function createZeroProductMap(): Record<ProductId, number> {
  return PRODUCT_IDS.reduce((acc, productId) => {
    acc[productId] = 0;
    return acc;
  }, {} as Record<ProductId, number>);
}

export function createInitialState(now = Date.now()): GameState {
  const stores = STORE_IDS.reduce((acc, storeId) => {
    const meta = STORES_META[storeId];
    acc[storeId] = {
      id: storeId,
      name: meta.name,
      sector: meta.sector,
      description: meta.description,
      unlocked: storeId === 'stvol-1',
      cash: storeId === 'stvol-1' ? INITIAL_STORE_CASH : 0,
      inventory: createEmptyInventory(),
      prices: createDefaultPrices(),
    };
    return acc;
  }, {} as Record<StoreId, StoreState>);

  const initialEntry: LedgerEntry = {
    id: 'op-1',
    seq: 1,
    day: 1,
    timestamp: now,
    type: 'initial_capital',
    storeId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: INITIAL_STORE_CASH,
    cashDelta: INITIAL_STORE_CASH,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: INITIAL_STORE_CASH,
    note: 'Стартовый бюджет полевого ларька «Ствол №1»',
  };

  return {
    version: 1,
    stage: 'stall',
    day: 1,
    nextSeq: 2,
    ownerCapital: 0,
    activeStoreId: 'stvol-1',
    stores,
    ledger: [initialEntry],
    automationRules: [],
    adaptation: {
      demandPercent: createDemandMatrix(100),
      successStreak: createDemandMatrix(0),
      purchasedUnits: createZeroProductMap(),
      supplierDiscountPct: createZeroProductMap(),
      logs: [],
    },
    recentEvents: [],
  };
}

function pushEvent(events: SimulationEvent[], event: SimulationEvent): SimulationEvent[] {
  return [event, ...events].slice(0, MAX_RECENT_EVENTS);
}

export function getEffectiveUnitCost(state: GameState, productId: ProductId): number {
  const baseCost = PRODUCT_MAP[productId].baseCost;
  const discountPct = state.adaptation.supplierDiscountPct[productId] ?? 0;
  return Math.max(1, Math.round((baseCost * (100 - discountPct)) / 100));
}

export function getMaxStockForStage(state: GameState): number {
  return STAGES[state.stage].maxStockPerProduct;
}

export function buySupply(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  rawQty: number,
  options?: { isAuto?: boolean; ruleId?: string; now?: number }
): ActionResult {
  const quantity = Math.floor(rawQty);
  const now = options?.now ?? Date.now();
  const isAuto = Boolean(options?.isAuto);
  const store = state.stores[storeId];

  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал ещё не открыт.' };
  }
  if (!isProductUnlockedAtStage(productId, state.stage)) {
    return { state, ok: false, reason: 'locked', message: 'Товар недоступен на текущем этапе.' };
  }
  if (!Number.isFinite(quantity) || quantity <= 0) {
    return { state, ok: false, reason: 'invalid_input', message: 'Укажите количество больше нуля.' };
  }

  const maxStock = getMaxStockForStage(state);
  const currentStock = store.inventory[productId];
  if (currentStock + quantity > maxStock) {
    return {
      state,
      ok: false,
      reason: 'capacity_exceeded',
      message: `Недостаточно места на полке: максимум ${maxStock} ед., свободно ${Math.max(0, maxStock - currentStock)} ед.`,
    };
  }

  const unitCost = getEffectiveUnitCost(state, productId);
  const totalCost = unitCost * quantity;
  const product = PRODUCT_MAP[productId];

  if (store.cash < totalCost) {
    const seq = state.nextSeq;
    const rejectNote = isAuto
      ? `Автозаказ отклонён: нужно ${totalCost} ₽, в кассе ${store.cash} ₽`
      : `Заказ отклонён: не хватает ${totalCost - store.cash} ₽ (в кассе ${store.cash} ₽)`;

    const rejectedEntry: LedgerEntry = {
      id: `op-${seq}`,
      seq,
      day: state.day,
      timestamp: now,
      type: 'rejected_supply',
      storeId,
      productId,
      quantity,
      unitPrice: unitCost,
      totalAmount: totalCost,
      cashDelta: 0,
      stockDelta: 0,
      ownerDelta: 0,
      balanceAfter: store.cash,
      stockAfter: currentStock,
      note: rejectNote,
      isAuto,
      automationRuleId: options?.ruleId,
    };

    const nextState: GameState = {
      ...state,
      nextSeq: seq + 1,
      ledger: [...state.ledger, rejectedEntry],
      recentEvents: pushEvent(state.recentEvents, {
        id: `ev-${seq}`,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        kind: 'rejected_supply',
        amount: totalCost,
        quantity,
        message: `${store.name}: ${rejectNote}`,
      }),
    };

    return { state: nextState, ok: false, reason: 'insufficient_funds', message: rejectNote };
  }

  const newCash = store.cash - totalCost;
  const newStock = currentStock + quantity;
  const seq = state.nextSeq;

  const entry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: isAuto ? 'auto_supply' : 'supply',
    storeId,
    productId,
    quantity,
    unitPrice: unitCost,
    totalAmount: totalCost,
    cashDelta: -totalCost,
    stockDelta: quantity,
    ownerDelta: 0,
    balanceAfter: newCash,
    stockAfter: newStock,
    note: isAuto
      ? `Автозаказ: ${product.name} × ${quantity} по правилу`
      : `Поставка: ${product.name} × ${quantity}`,
    isAuto,
    automationRuleId: options?.ruleId,
  };

  // Адаптация скидки поставщика (влияет только на будущие закупки)
  const prevPurchased = state.adaptation.purchasedUnits[productId] ?? 0;
  const nextPurchased = prevPurchased + quantity;
  const prevDiscount = state.adaptation.supplierDiscountPct[productId] ?? 0;
  const calculatedDiscount = Math.min(15, Math.floor(nextPurchased / 20) * 3);
  let nextLogs = state.adaptation.logs;
  let nextSeq = seq + 1;

  if (calculatedDiscount > prevDiscount) {
    const adaptLog: AdaptationLogEntry = {
      id: `ad-${nextSeq}`,
      seq: nextSeq,
      day: state.day,
      timestamp: now,
      productId,
      metric: 'discount',
      oldValue: prevDiscount,
      newValue: calculatedDiscount,
      reason: `Накоплено ${nextPurchased} ед. закупок по позиции «${product.name}» — поставщик дал оптовую скидку`,
    };
    nextLogs = [adaptLog, ...nextLogs];
    nextSeq += 1;
  }

  const nextState: GameState = {
    ...state,
    nextSeq,
    stores: {
      ...state.stores,
      [storeId]: {
        ...store,
        cash: newCash,
        inventory: {
          ...store.inventory,
          [productId]: newStock,
        },
      },
    },
    ledger: [...state.ledger, entry],
    adaptation: {
      ...state.adaptation,
      purchasedUnits: {
        ...state.adaptation.purchasedUnits,
        [productId]: nextPurchased,
      },
      supplierDiscountPct: {
        ...state.adaptation.supplierDiscountPct,
        [productId]: calculatedDiscount,
      },
      logs: nextLogs,
    },
    recentEvents: pushEvent(state.recentEvents, {
      id: `ev-${seq}`,
      day: state.day,
      timestamp: now,
      storeId,
      productId,
      kind: isAuto ? 'auto_supply' : 'supply',
      amount: totalCost,
      quantity,
      message: `${store.name}: ${isAuto ? 'автопоставка' : 'поставка'} «${product.name}» +${quantity} шт. (-${totalCost} ₽)`,
    }),
  };

  return {
    state: nextState,
    ok: true,
    message: isAuto
      ? `Автозаказ: привезено ${quantity} шт. «${product.name}» за ${totalCost} ₽`
      : `Принята поставка: ${quantity} шт. «${product.name}» за ${totalCost} ₽`,
  };
}

function evaluateAutomationForProduct(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  now: number
): { state: GameState; triggered: boolean; rejected: boolean } {
  if (state.stage === 'stall') {
    return { state, triggered: false, rejected: false };
  }

  const rule = state.automationRules.find(
    (r) => r.enabled && r.storeId === storeId && r.productId === productId
  );
  if (!rule) {
    return { state, triggered: false, rejected: false };
  }

  const store = state.stores[storeId];
  const currentStock = store.inventory[productId];
  if (currentStock > rule.threshold) {
    return { state, triggered: false, rejected: false };
  }

  const maxStock = getMaxStockForStage(state);
  const availableSpace = Math.max(0, maxStock - currentStock);
  const qtyToOrder = Math.min(rule.orderQty, availableSpace);
  if (qtyToOrder <= 0) {
    return { state, triggered: false, rejected: false };
  }

  const res = buySupply(state, storeId, productId, qtyToOrder, {
    isAuto: true,
    ruleId: rule.id,
    now,
  });

  return {
    state: res.state,
    triggered: res.ok,
    rejected: !res.ok && res.reason === 'insufficient_funds',
  };
}

export function sellToCustomer(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  rawQty = 1,
  options?: { now?: number; skipAutomation?: boolean }
): ActionResult & { autoTriggered?: boolean; autoRejected?: boolean } {
  const quantity = Math.floor(rawQty);
  const now = options?.now ?? Date.now();
  const store = state.stores[storeId];

  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал ещё не открыт.' };
  }
  if (!isProductUnlockedAtStage(productId, state.stage)) {
    return { state, ok: false, reason: 'locked', message: 'Товар недоступен на текущем этапе.' };
  }
  if (!Number.isFinite(quantity) || quantity <= 0) {
    return { state, ok: false, reason: 'invalid_input', message: 'Некорректное количество.' };
  }

  const currentStock = store.inventory[productId];
  const unitPrice = store.prices[productId];
  const product = PRODUCT_MAP[productId];

  if (currentStock < quantity) {
    const seq = state.nextSeq;
    const rejectNote = `Отказ покупателю: нет «${product.name}» (запрос ${quantity}, остаток ${currentStock})`;

    const rejectedEntry: LedgerEntry = {
      id: `op-${seq}`,
      seq,
      day: state.day,
      timestamp: now,
      type: 'rejected_sale',
      storeId,
      productId,
      quantity,
      unitPrice,
      totalAmount: 0,
      cashDelta: 0,
      stockDelta: 0,
      ownerDelta: 0,
      balanceAfter: store.cash,
      stockAfter: currentStock,
      note: rejectNote,
    };

    const prevDemand = state.adaptation.demandPercent[storeId][productId];
    const nextDemand = Math.max(50, prevDemand - 8);
    let nextSeq = seq + 1;
    let nextLogs = state.adaptation.logs;

    if (nextDemand !== prevDemand) {
      const adaptLog: AdaptationLogEntry = {
        id: `ad-${nextSeq}`,
        seq: nextSeq,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        metric: 'demand',
        oldValue: prevDemand,
        newValue: nextDemand,
        reason: `Пустая полка (${store.name}): отказ покупателю по позиции «${product.name}» снизил спрос`,
      };
      nextLogs = [adaptLog, ...nextLogs];
      nextSeq += 1;
    }

    let nextState: GameState = {
      ...state,
      nextSeq,
      ledger: [...state.ledger, rejectedEntry],
      adaptation: {
        ...state.adaptation,
        demandPercent: {
          ...state.adaptation.demandPercent,
          [storeId]: {
            ...state.adaptation.demandPercent[storeId],
            [productId]: nextDemand,
          },
        },
        successStreak: {
          ...state.adaptation.successStreak,
          [storeId]: {
            ...state.adaptation.successStreak[storeId],
            [productId]: 0,
          },
        },
        logs: nextLogs,
      },
      recentEvents: pushEvent(state.recentEvents, {
        id: `ev-${seq}`,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        kind: 'rejected_sale',
        amount: 0,
        quantity,
        message: `${store.name}: шахтёр ушёл без «${product.name}» (нет на полке)`,
      }),
    };

    let autoTriggered = false;
    let autoRejected = false;
    if (!options?.skipAutomation) {
      const autoRes = evaluateAutomationForProduct(nextState, storeId, productId, now + 1);
      nextState = autoRes.state;
      autoTriggered = autoRes.triggered;
      autoRejected = autoRes.rejected;
    }

    return {
      state: nextState,
      ok: false,
      reason: 'out_of_stock',
      message: rejectNote,
      autoTriggered,
      autoRejected,
    };
  }

  const totalAmount = unitPrice * quantity;
  const newCash = store.cash + totalAmount;
  const newStock = currentStock - quantity;
  const seq = state.nextSeq;

  const entry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'sale',
    storeId,
    productId,
    quantity,
    unitPrice,
    totalAmount,
    cashDelta: totalAmount,
    stockDelta: -quantity,
    ownerDelta: 0,
    balanceAfter: newCash,
    stockAfter: newStock,
    note: `Продажа: ${product.name} × ${quantity}`,
  };

  const prevStreak = state.adaptation.successStreak[storeId][productId];
  const nextStreakRaw = prevStreak + 1;
  const prevDemand = state.adaptation.demandPercent[storeId][productId];
  let nextDemand = prevDemand;
  let finalStreak = nextStreakRaw;
  let nextSeq = seq + 1;
  let nextLogs = state.adaptation.logs;

  if (nextStreakRaw >= 3) {
    finalStreak = 0;
    const boosted = Math.min(160, prevDemand + 5);
    if (boosted !== prevDemand) {
      nextDemand = boosted;
      const adaptLog: AdaptationLogEntry = {
        id: `ad-${nextSeq}`,
        seq: nextSeq,
        day: state.day,
        timestamp: now,
        storeId,
        productId,
        metric: 'demand',
        oldValue: prevDemand,
        newValue: nextDemand,
        reason: `Серия из 3 стабильных продаж «${product.name}» (${store.name}) укрепила спрос`,
      };
      nextLogs = [adaptLog, ...nextLogs];
      nextSeq += 1;
    }
  }

  let nextState: GameState = {
    ...state,
    nextSeq,
    stores: {
      ...state.stores,
      [storeId]: {
        ...store,
        cash: newCash,
        inventory: {
          ...store.inventory,
          [productId]: newStock,
        },
      },
    },
    ledger: [...state.ledger, entry],
    adaptation: {
      ...state.adaptation,
      demandPercent: {
        ...state.adaptation.demandPercent,
        [storeId]: {
          ...state.adaptation.demandPercent[storeId],
          [productId]: nextDemand,
        },
      },
      successStreak: {
        ...state.adaptation.successStreak,
        [storeId]: {
          ...state.adaptation.successStreak[storeId],
          [productId]: finalStreak,
        },
      },
      logs: nextLogs,
    },
    recentEvents: pushEvent(state.recentEvents, {
      id: `ev-${seq}`,
      day: state.day,
      timestamp: now,
      storeId,
      productId,
      kind: 'sale',
      amount: totalAmount,
      quantity,
      message: `${store.name}: продано «${product.name}» × ${quantity} (+${totalAmount} ₽)`,
    }),
  };

  let autoTriggered = false;
  let autoRejected = false;
  if (!options?.skipAutomation) {
    const autoRes = evaluateAutomationForProduct(nextState, storeId, productId, now + 1);
    nextState = autoRes.state;
    autoTriggered = autoRes.triggered;
    autoRejected = autoRes.rejected;
  }

  return {
    state: nextState,
    ok: true,
    message: `Продано ${quantity} шт. «${product.name}» за ${totalAmount} ₽`,
    autoTriggered,
    autoRejected,
  };
}

export function setProductPrice(
  state: GameState,
  storeId: StoreId,
  productId: ProductId,
  rawPrice: number
): ActionResult {
  const price = Math.floor(rawPrice);
  const store = state.stores[storeId];
  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал не открыт.' };
  }
  if (!Number.isFinite(price) || price < 1) {
    return { state, ok: false, reason: 'invalid_input', message: 'Цена должна быть не ниже 1 ₽.' };
  }

  return {
    state: {
      ...state,
      stores: {
        ...state.stores,
        [storeId]: {
          ...store,
          prices: {
            ...store.prices,
            [productId]: price,
          },
        },
      },
    },
    ok: true,
    message: `Цена «${PRODUCT_MAP[productId].name}» в точке «${store.name}» установлена: ${price} ₽`,
  };
}

export function withdrawToOwner(
  state: GameState,
  storeId: StoreId,
  rawAmount: number,
  now = Date.now()
): ActionResult {
  const amount = Math.floor(rawAmount);
  const store = state.stores[storeId];

  if (!store || !store.unlocked) {
    return { state, ok: false, reason: 'locked', message: 'Филиал не открыт.' };
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return { state, ok: false, reason: 'invalid_input', message: 'Сумма вывода должна быть больше нуля.' };
  }
  if (store.cash < amount) {
    return {
      state,
      ok: false,
      reason: 'insufficient_funds',
      message: `В кассе точки «${store.name}» только ${store.cash} ₽.`,
    };
  }

  const newCash = store.cash - amount;
  const seq = state.nextSeq;

  const entry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'owner_withdrawal',
    storeId,
    quantity: 0,
    unitPrice: 0,
    totalAmount: amount,
    cashDelta: -amount,
    stockDelta: 0,
    ownerDelta: amount,
    balanceAfter: newCash,
    note: `Вывод средств владельцу из кассы «${store.name}»`,
  };

  return {
    state: {
      ...state,
      nextSeq: seq + 1,
      ownerCapital: state.ownerCapital + amount,
      stores: {
        ...state.stores,
        [storeId]: {
          ...store,
          cash: newCash,
        },
      },
      ledger: [...state.ledger, entry],
    },
    ok: true,
    message: `Выведено ${amount} ₽ на личный счёт владельца`,
  };
}

export function getUpgradeStatus(state: GameState): {
  canUpgrade: boolean;
  nextStage: 'store' | 'network' | null;
  requirements: (typeof UPGRADE_REQUIREMENTS)['store'] | null;
  currentOperations: number;
  currentRevenue: number;
  primaryCash: number;
} {
  if (state.stage === 'network') {
    return {
      canUpgrade: false,
      nextStage: null,
      requirements: null,
      currentOperations: 0,
      currentRevenue: 0,
      primaryCash: state.stores['stvol-1'].cash,
    };
  }

  const nextStage = state.stage === 'stall' ? 'store' : 'network';
  const req = UPGRADE_REQUIREMENTS[nextStage];
  const report = reconcileLedger(state);
  const currentOperations = report.totals.successfulOperations;
  const currentRevenue = report.totals.revenue;
  const primaryCash = state.stores['stvol-1'].cash;

  const canUpgrade =
    currentOperations >= req.minOperations &&
    currentRevenue >= req.minRevenue &&
    primaryCash >= req.cost;

  return {
    canUpgrade,
    nextStage,
    requirements: req,
    currentOperations,
    currentRevenue,
    primaryCash,
  };
}

export function upgradeStage(state: GameState, now = Date.now()): ActionResult {
  const status = getUpgradeStatus(state);
  if (!status.nextStage || !status.requirements) {
    return { state, ok: false, reason: 'invalid_input', message: 'Достигнут максимальный этап развития.' };
  }

  const req = status.requirements;
  if (status.currentOperations < req.minOperations || status.currentRevenue < req.minRevenue) {
    return {
      state,
      ok: false,
      reason: 'requirements_not_met',
      message: 'Условия по обороту или операциям ещё не выполнены.',
    };
  }
  if (status.primaryCash < req.cost) {
    return {
      state,
      ok: false,
      reason: 'insufficient_funds',
      message: `В кассе «Ствол №1» недостаточно средств: нужно ${req.cost} ₽.`,
    };
  }

  const mainStore = state.stores['stvol-1'];
  let seq = state.nextSeq;

  if (status.nextStage === 'store') {
    const newCash = mainStore.cash - req.cost;
    const upgradeEntry: LedgerEntry = {
      id: `op-${seq}`,
      seq,
      day: state.day,
      timestamp: now,
      type: 'upgrade',
      storeId: 'stvol-1',
      quantity: 0,
      unitPrice: 0,
      totalAmount: req.cost,
      cashDelta: -req.cost,
      stockDelta: 0,
      ownerDelta: 0,
      balanceAfter: newCash,
      note: 'Расширение бизнеса: Полевой ларёк → Магазин сектора',
    };

    return {
      state: {
        ...state,
        stage: 'store',
        nextSeq: seq + 1,
        stores: {
          ...state.stores,
          'stvol-1': {
            ...mainStore,
            cash: newCash,
          },
        },
        ledger: [...state.ledger, upgradeEntry],
        recentEvents: pushEvent(state.recentEvents, {
          id: `ev-${seq}`,
          day: state.day,
          timestamp: now,
          storeId: 'stvol-1',
          kind: 'upgrade',
          amount: req.cost,
          quantity: 0,
          message: 'Бизнес вырос до «Магазина сектора»! Открыта автоматизация.',
        }),
      },
      ok: true,
      message: 'Поздравляем! Открыт «Магазин сектора».',
    };
  }

  // Переход store -> network:
  // 2500 ₽ — плата за расширение инфраструктуры, и по 1000 ₽ переводится в 2 новых филиала
  const seedCash = req.branchSeedCash ?? 1000;
  const expansionFee = req.cost - seedCash * 2;
  const newMainCashAfterFee = mainStore.cash - expansionFee;

  const feeEntry: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'upgrade',
    storeId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: expansionFee,
    cashDelta: -expansionFee,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: newMainCashAfterFee,
    note: 'Расширение бизнеса: создание торговой сети',
  };
  seq += 1;

  const mainCashAfterH = newMainCashAfterFee - seedCash;
  const tOutH: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_out',
    storeId: 'stvol-1',
    relatedStoreId: 'horizon',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: -seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: mainCashAfterH,
    note: 'Выделение стартовой кассы филиалу «Глубокий горизонт»',
  };
  seq += 1;

  const tInH: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_in',
    storeId: 'horizon',
    relatedStoreId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: seedCash,
    note: 'Получена стартовая касса от «Ствол №1»',
  };
  seq += 1;

  const mainCashAfterB = mainCashAfterH - seedCash;
  const tOutB: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_out',
    storeId: 'stvol-1',
    relatedStoreId: 'base',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: -seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: mainCashAfterB,
    note: 'Выделение стартовой кассы филиалу «База снабжения»',
  };
  seq += 1;

  const tInB: LedgerEntry = {
    id: `op-${seq}`,
    seq,
    day: state.day,
    timestamp: now,
    type: 'transfer_in',
    storeId: 'base',
    relatedStoreId: 'stvol-1',
    quantity: 0,
    unitPrice: 0,
    totalAmount: seedCash,
    cashDelta: seedCash,
    stockDelta: 0,
    ownerDelta: 0,
    balanceAfter: seedCash,
    note: 'Получена стартовая касса от «Ствол №1»',
  };
  seq += 1;

  return {
    state: {
      ...state,
      stage: 'network',
      nextSeq: seq,
      stores: {
        'stvol-1': {
          ...mainStore,
          cash: mainCashAfterB,
        },
        horizon: {
          ...state.stores.horizon,
          unlocked: true,
          cash: seedCash,
        },
        base: {
          ...state.stores.base,
          unlocked: true,
          cash: seedCash,
        },
      },
      ledger: [...state.ledger, feeEntry, tOutH, tInH, tOutB, tInB],
      recentEvents: pushEvent(state.recentEvents, {
        id: `ev-${seq}`,
        day: state.day,
        timestamp: now,
        storeId: 'stvol-1',
        kind: 'upgrade',
        amount: req.cost,
        quantity: 0,
        message: 'Открыта «Торговая сеть»! Запущены филиалы «Глубокий горизонт» и «База снабжения».',
      }),
    },
    ok: true,
    message: 'Поздравляем! Вы управляете полноценной торговой сетью.',
  };
}

export function upsertAutomationRule(
  state: GameState,
  input: Omit<AutomationRule, 'id'> & { id?: string }
): GameState {
  const threshold = Math.max(0, Math.floor(input.threshold));
  const orderQty = Math.max(1, Math.floor(input.orderQty));

  const existingIdx = state.automationRules.findIndex(
    (r) =>
      (input.id && r.id === input.id) ||
      (r.storeId === input.storeId && r.productId === input.productId)
  );

  if (existingIdx >= 0) {
    const updated = [...state.automationRules];
    updated[existingIdx] = {
      ...updated[existingIdx],
      enabled: input.enabled,
      threshold,
      orderQty,
    };
    return { ...state, automationRules: updated };
  }

  const newRule: AutomationRule = {
    id: `rule-${state.nextSeq}-${input.storeId}-${input.productId}`,
    storeId: input.storeId,
    productId: input.productId,
    enabled: input.enabled,
    threshold,
    orderQty,
  };

  return {
    ...state,
    nextSeq: state.nextSeq + 1,
    automationRules: [...state.automationRules, newRule],
  };
}

export function toggleAutomationRule(state: GameState, ruleId: string): GameState {
  return {
    ...state,
    automationRules: state.automationRules.map((r) =>
      r.id === ruleId ? { ...r, enabled: !r.enabled } : r
    ),
  };
}

export function deleteAutomationRule(state: GameState, ruleId: string): GameState {
  return {
    ...state,
    automationRules: state.automationRules.filter((r) => r.id !== ruleId),
  };
}

export function resetAdaptation(state: GameState): GameState {
  return {
    ...state,
    adaptation: {
      demandPercent: createDemandMatrix(100),
      successStreak: createDemandMatrix(0),
      purchasedUnits: createZeroProductMap(),
      supplierDiscountPct: createZeroProductMap(),
      logs: [],
    },
  };
}

export function pickWeightedProduct(
  state: GameState,
  storeId: StoreId,
  rng: () => number = Math.random
): ProductId {
  const unlocked = getUnlockedProducts(state.stage);
  const store = state.stores[storeId];

  const weights = unlocked.map((product) => {
    const demandPct = state.adaptation.demandPercent[storeId][product.id] ?? 100;
    const price = store.prices[product.id];
    const priceRatio = product.defaultPrice / Math.max(1, price);
    const priceFactor = price <= product.defaultPrice ? Math.min(1.25, priceRatio) : Math.max(0.2, priceRatio);
    return Math.max(1, product.baseDemandWeight * (demandPct / 100) * priceFactor);
  });

  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let roll = rng() * totalWeight;

  for (let i = 0; i < unlocked.length; i += 1) {
    roll -= weights[i];
    if (roll <= 0) {
      return unlocked[i].id;
    }
  }
  return unlocked[unlocked.length - 1].id;
}

export function simulateCustomerWave(
  state: GameState,
  customerCount: number,
  options?: { storeId?: StoreId; advanceDays?: number; rng?: () => number; now?: number }
): { state: GameState; summary: SimulationSummary } {
  const rng = options?.rng ?? Math.random;
  const baseNow = options?.now ?? Date.now();
  const daysToAdvance = Math.max(0, Math.floor(options?.advanceDays ?? 0));

  const unlockedStores = STORE_IDS.filter((id) => state.stores[id].unlocked);
  const targetStores =
    options?.storeId && state.stores[options.storeId]?.unlocked ? [options.storeId] : unlockedStores;

  let currentState = state;
  let salesCount = 0;
  let rejectedSalesCount = 0;
  let autoOrdersTriggered = 0;
  let autoOrdersRejected = 0;
  let revenueGenerated = 0;

  for (let i = 0; i < customerCount; i += 1) {
    const storeId = targetStores[i % targetStores.length];
    const productId = pickWeightedProduct(currentState, storeId, rng);
    const qty = productId === 'ration' || productId === 'filter' ? (rng() < 0.25 ? 2 : 1) : 1;

    const beforeCash = currentState.stores[storeId].cash;
    const res = sellToCustomer(currentState, storeId, productId, qty, {
      now: baseNow + i * 2,
    });
    currentState = res.state;

    if (res.ok) {
      salesCount += 1;
      // Доход от самой продажи без учёта возможного последующего автозаказа
      const lastSale = [...currentState.ledger]
        .reverse()
        .find((e) => e.type === 'sale' && e.storeId === storeId);
      revenueGenerated += lastSale ? lastSale.totalAmount : currentState.stores[storeId].cash - beforeCash;
    } else if (res.reason === 'out_of_stock') {
      rejectedSalesCount += 1;
    }

    if (res.autoTriggered) autoOrdersTriggered += 1;
    if (res.autoRejected) autoOrdersRejected += 1;
  }

  if (daysToAdvance > 0) {
    currentState = {
      ...currentState,
      day: currentState.day + daysToAdvance,
    };
  }

  return {
    state: currentState,
    summary: {
      daysSimulated: daysToAdvance,
      customersServed: customerCount,
      salesCount,
      rejectedSalesCount,
      autoOrdersTriggered,
      autoOrdersRejected,
      revenueGenerated,
    },
  };
}

export function simulateDays(
  state: GameState,
  days: number,
  rng: () => number = Math.random
): { state: GameState; summary: SimulationSummary } {
  const safeDays = Math.max(1, Math.floor(days));
  const unlockedStoresCount = STORE_IDS.filter((id) => state.stores[id].unlocked).length;
  const customersPerDayPerStore = state.stage === 'stall' ? 6 : state.stage === 'store' ? 8 : 9;

  let currentState = state;
  const totals: SimulationSummary = {
    daysSimulated: safeDays,
    customersServed: 0,
    salesCount: 0,
    rejectedSalesCount: 0,
    autoOrdersTriggered: 0,
    autoOrdersRejected: 0,
    revenueGenerated: 0,
  };

  for (let d = 0; d < safeDays; d += 1) {
    const waveSize = customersPerDayPerStore * unlockedStoresCount;
    const { state: nextState, summary } = simulateCustomerWave(currentState, waveSize, {
      advanceDays: 1,
      rng,
    });
    currentState = nextState;
    totals.customersServed += summary.customersServed;
    totals.salesCount += summary.salesCount;
    totals.rejectedSalesCount += summary.rejectedSalesCount;
    totals.autoOrdersTriggered += summary.autoOrdersTriggered;
    totals.autoOrdersRejected += summary.autoOrdersRejected;
    totals.revenueGenerated += summary.revenueGenerated;
  }

  return { state: currentState, summary: totals };
}
EOF

cat << 'EOF' > src/engine/storage.ts
import { createInitialState } from './gameEngine';
import { GameState } from './types';

export const STORAGE_KEY = 'supply_terminal_save_v1';

export function loadGameState(): GameState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || parsed.version !== 1 || !parsed.stores || !Array.isArray(parsed.ledger)) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

export function saveGameState(state: GameState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Игнорируем ошибку квоты хранилища в браузере
  }
}

export function clearSavedGameState(): GameState {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return createInitialState();
}
EOF
```

Проверим, что весь код ядра компилируется абсолютно чисто:

```bash
npm run build
```

Если сборка пройдёт без ошибок, напиши мне — и на **Шаге 3** мы покроем всё экономическое ядро, сверку, инварианты и адаптацию автотестами на **Vitest**.

# USER

Без ошибок. Можем переходить к следующему шагу

# ASSISTANT

Теперь переходим к **Шагу 3: написанию автотестов на Vitest**.

Тесты зафиксируют все критические инварианты из ТЗ:
- запрет отрицательного остатка и отрицательной кассы;
- строгое разделение кассы магазина и личного капитала владельца;
- переходы между этапами (`stall` -> `store` -> `network`) с сохранением баланса между филиалами;
- срабатывание и отклонение правил автоматизации;
- адаптацию спроса/скидки без изменения прошлых записей журнала и независимый сброс адаптации;
- стресс-тест симуляции нескольких игровых дней с проверкой математической сверки `reconcileLedger`.

Создай тест-файл и запусти тесты:

```bash
mkdir -p src/engine/__tests__

cat << 'EOF' > src/engine/__tests__/gameEngine.test.ts
import { describe, expect, it } from 'vitest';
import {
  buySupply,
  createInitialState,
  getEffectiveUnitCost,
  resetAdaptation,
  sellToCustomer,
  setProductPrice,
  simulateDays,
  upgradeStage,
  upsertAutomationRule,
  withdrawToOwner,
} from '../gameEngine';
import { reconcileLedger } from '../reconcile';

function makeDeterministicRng(seed = 42): () => number {
  let x = seed;
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
}

describe('Economic Engine & Accounting Invariants', () => {
  it('handles supply and sale correctly and keeps ledger balanced', () => {
    let state = createInitialState(1000);
    expect(state.stores['stvol-1'].cash).toBe(2500);

    // Закупаем 10 пайков по 80 ₽ = 800 ₽
    const supplyRes = buySupply(state, 'stvol-1', 'ration', 10, { now: 1100 });
    expect(supplyRes.ok).toBe(true);
    state = supplyRes.state;
    expect(state.stores['stvol-1'].cash).toBe(1700);
    expect(state.stores['stvol-1'].inventory.ration).toBe(10);

    // Продаём 3 пайка по 130 ₽ = 390 ₽
    const saleRes = sellToCustomer(state, 'stvol-1', 'ration', 3, { now: 1200 });
    expect(saleRes.ok).toBe(true);
    state = saleRes.state;
    expect(state.stores['stvol-1'].cash).toBe(2090);
    expect(state.stores['stvol-1'].inventory.ration).toBe(7);

    const report = reconcileLedger(state);
    expect(report.isBalanced).toBe(true);
    expect(report.totals.revenue).toBe(390);
    expect(report.totals.supplyExpenses).toBe(800);
    expect(report.totals.operatingProfit).toBe(-410);
  });

  it('prevents negative stock and negative cash on rejections', () => {
    let state = createInitialState(1000);

    // Продажа при нулевом остатке запрещена
    const badSale = sellToCustomer(state, 'stvol-1', 'ration', 1, { now: 1100 });
    expect(badSale.ok).toBe(false);
    expect(badSale.reason).toBe('out_of_stock');
    state = badSale.state;
    expect(state.stores['stvol-1'].inventory.ration).toBe(0);
    expect(state.stores['stvol-1'].cash).toBe(2500);
    expect(state.ledger.at(-1)?.type).toBe('rejected_sale');

    // Покупка дороже кассы (10 кирок * 340 = 3400 > 2500) запрещена
    const badSupply = buySupply(state, 'stvol-1', 'pickaxe', 10, { now: 1200 });
    expect(badSupply.ok).toBe(false);
    expect(badSupply.reason).toBe('insufficient_funds');
    state = badSupply.state;
    expect(state.stores['stvol-1'].cash).toBe(2500);
    expect(state.stores['stvol-1'].inventory.pickaxe).toBe(0);
    expect(state.ledger.at(-1)?.type).toBe('rejected_supply');

    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('separates owner withdrawals from store cash and operating expenses', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 10, { now: 1100 }).state; // -800
    state = sellToCustomer(state, 'stvol-1', 'ration', 5, { now: 1200 }).state; // +650 -> касса 2350

    const withdrawRes = withdrawToOwner(state, 'stvol-1', 500, 1300);
    expect(withdrawRes.ok).toBe(true);
    state = withdrawRes.state;

    expect(state.stores['stvol-1'].cash).toBe(1850);
    expect(state.ownerCapital).toBe(500);

    const report = reconcileLedger(state);
    expect(report.isBalanced).toBe(true);
    expect(report.totals.ownerWithdrawn).toBe(500);
    expect(report.totals.supplyExpenses).toBe(800); // Вывод владельцу не попал в расходы
    expect(report.totals.revenue).toBe(650);
  });

  it('progresses from stall to store and network while preserving balanced transfers', () => {
    let state = createInitialState(1000);

    // Нельзя улучшиться сразу
    expect(upgradeStage(state).ok).toBe(false);

    // Закупаем 20 пайков (1600 ₽) и делаем 10 продаж по 2 пайка (2600 ₽ выручки)
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    for (let i = 0; i < 10; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 2).state;
    }

    const upg1 = upgradeStage(state);
    expect(upg1.ok).toBe(true);
    state = upg1.state;
    expect(state.stage).toBe('store');
    expect(reconcileLedger(state).isBalanced).toBe(true);

    // Доводим оборот для перехода в торговую сеть (нужно >= 30 операций и >= 12000 ₽ выручки, касса >= 4500 ₽)
    state = buySupply(state, 'stvol-1', 'suit', 20).state; // 20 * 580 = 11600? В кассе пока 2500 -> закупим кирки/спецовки постепенно
    // Проверим сколько в кассе: 2500 - 1600 + 2600 - 1000 = 2500. Покупаем 4 спецовки (2320) и продаём по 1 (3480)
    expect(state.stores['stvol-1'].cash).toBe(2500);
    for (let round = 0; round < 5; round += 1) {
      state = buySupply(state, 'stvol-1', 'suit', 4).state;
      for (let s = 0; s < 4; s += 1) {
        state = sellToCustomer(state, 'stvol-1', 'suit', 1).state;
      }
    }

    const reportBeforeNetwork = reconcileLedger(state);
    expect(reportBeforeNetwork.totals.revenue).toBeGreaterThanOrEqual(12000);
    expect(reportBeforeNetwork.totals.successfulOperations).toBeGreaterThanOrEqual(30);

    const upg2 = upgradeStage(state);
    expect(upg2.ok).toBe(true);
    state = upg2.state;
    expect(state.stage).toBe('network');
    expect(state.stores.horizon.unlocked).toBe(true);
    expect(state.stores.base.unlocked).toBe(true);
    expect(state.stores.horizon.cash).toBe(1000);
    expect(state.stores.base.cash).toBe(1000);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('triggers automation rule on low stock and logs rejection if cash is insufficient', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    for (let i = 0; i < 10; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 2).state;
    }
    state = upgradeStage(state).state; // Магазин сектора, касса 2500

    state = upsertAutomationRule(state, {
      storeId: 'stvol-1',
      productId: 'headlamp',
      enabled: true,
      threshold: 2,
      orderQty: 5,
    });

    // Закупаем 3 фонаря (3 * 180 = 540 -> касса 1960)
    state = buySupply(state, 'stvol-1', 'headlamp', 3).state;
    // Продаём 1 фонарь -> остаток 2 <= порога 2 -> срабатывает автозаказ 5 шт. (5 * 180 = 900)
    const saleRes = sellToCustomer(state, 'stvol-1', 'headlamp', 1);
    expect(saleRes.ok).toBe(true);
    expect(saleRes.autoTriggered).toBe(true);
    state = saleRes.state;

    expect(state.stores['stvol-1'].inventory.headlamp).toBe(7); // 3 - 1 + 5
    expect(state.ledger.some((e) => e.type === 'auto_supply' && e.productId === 'headlamp')).toBe(true);

    // Выводим почти все деньги, оставляем 100 ₽ и меняем правило на 5 шт., продаём до порога -> автозаказ должен быть отклонён
    const cashToLeave = 100;
    state = withdrawToOwner(state, 'stvol-1', state.stores['stvol-1'].cash - cashToLeave).state;
    state = sellToCustomer(state, 'stvol-1', 'headlamp', 5).state; // остаток 2 <= порога 2 -> попытка автозаказа 5 шт. за 900 ₽
    expect(state.stores['stvol-1'].cash).toBeGreaterThanOrEqual(0);
    const lastEntry = state.ledger.at(-1);
    expect(lastEntry?.type).toBe('rejected_supply');
    expect(lastEntry?.isAuto).toBe(true);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('adapts demand and supplier discount without mutating past ledger entries, and supports reset', () => {
    let state = createInitialState(1000);

    // Закупим 20 пайков (цена до скидки 80 ₽/шт = 1600 ₽)
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    const pastSupplyEntry = state.ledger.find((e) => e.type === 'supply');
    expect(pastSupplyEntry?.unitPrice).toBe(80);
    expect(pastSupplyEntry?.totalAmount).toBe(1600);

    // После 20 ед. закупок скидка поставщика должна вырасти до 3%
    expect(state.adaptation.supplierDiscountPct.ration).toBe(3);
    expect(getEffectiveUnitCost(state, 'ration')).toBe(78); // round(80 * 0.97) = 78

    // Новая закупка использует новую цену, а старая запись не изменилась
    state = buySupply(state, 'stvol-1', 'ration', 1).state;
    expect(state.ledger.at(-1)?.unitPrice).toBe(78);
    expect(state.ledger.find((e) => e.id === pastSupplyEntry?.id)?.unitPrice).toBe(80);

    // Серия из 3 продаж подряд поднимает спрос со 100% до 105%
    for (let i = 0; i < 3; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 1).state;
    }
    expect(state.adaptation.demandPercent['stvol-1'].ration).toBe(105);

    // Отказ по отсутствующему товару снижает спрос со 100% до 92%
    state = sellToCustomer(state, 'stvol-1', 'pickaxe', 1).state;
    expect(state.adaptation.demandPercent['stvol-1'].pickaxe).toBe(92);

    // Сброс адаптации сбрасывает коэффициенты и логи адаптации, но не трогает деньги, остатки и журнал
    const cashBeforeReset = state.stores['stvol-1'].cash;
    const ledgerLengthBeforeReset = state.ledger.length;
    state = resetAdaptation(state);

    expect(state.adaptation.demandPercent['stvol-1'].ration).toBe(100);
    expect(state.adaptation.demandPercent['stvol-1'].pickaxe).toBe(100);
    expect(state.adaptation.supplierDiscountPct.ration).toBe(0);
    expect(state.adaptation.logs).toHaveLength(0);
    expect(state.stores['stvol-1'].cash).toBe(cashBeforeReset);
    expect(state.ledger).toHaveLength(ledgerLengthBeforeReset);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('maintains 100% ledger reconciliation across multi-day bulk simulation', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    state = buySupply(state, 'stvol-1', 'filter', 5).state;
    state = setProductPrice(state, 'stvol-1', 'ration', 140).state;

    const sim = simulateDays(state, 5, makeDeterministicRng(12345));
    state = sim.state;

    expect(state.day).toBe(6);
    expect(sim.summary.customersServed).toBe(30);
    expect(state.ledger.length).toBeGreaterThan(25);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });
});
EOF

npm run test:run && npm run build
```

Если все 7 тестов загорятся зелёным и билд пройдёт чисто — фиксируем коммит и переходим к **Шагу 4: визуальной части и интерфейсу игры («Терминал снабжения»)**.

# USER

Одна ошибка:

npm run test:run && npm run build

> supply-terminal@1.0.0 test:run
> vitest run


 RUN  v5.1.2 /mnt/d/Dev/supply-terminal

 ❯ src/engine/__tests__/gameEngine.test.ts (7 tests | 1 failed) 15ms
   ❯ Economic Engine & Accounting Invariants (7)
     ✓ handles supply and sale correctly and keeps ledger balanced 3ms
     ✓ prevents negative stock and negative cash on rejections 1ms
     ✓ separates owner withdrawals from store cash and operating expenses 0ms
     ✓ progresses from stall to store and network while preserving balanced transfers 1ms
     × triggers automation rule on low stock and logs rejection if cash is insufficient 6ms
     ✓ adapts demand and supplier discount without mutating past ledger entries, and supports reset 1ms
     ✓ maintains 100% ledger reconciliation across multi-day bulk simulation 2ms

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/engine/__tests__/gameEngine.test.ts > Economic Engine & Accounting Invariants > triggers automation rule on low stock and logs rejection if cash is insufficient
AssertionError: expected 'auto_supply' to be 'rejected_supply' // Object.is equality

Expected: "rejected_supply"
Received: "auto_supply"

 ❯ src/engine/__tests__/gameEngine.test.ts:170:29
    168|     expect(state.stores['stvol-1'].cash).toBeGreaterThanOrEqual(0);
    169|     const lastEntry = state.ledger.at(-1);
    170|     expect(lastEntry?.type).toBe('rejected_supply');
       |                             ^
    171|     expect(lastEntry?.isAuto).toBe(true);
    172|     expect(reconcileLedger(state).isBalanced).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  16:32:02
   Duration  696ms (transform 52%, import 35%, worker 7%, tests 6%)


# ASSISTANT

А, всё логично — сам тест заработал слишком много денег на продаже!
Перед продажей 5 фонарей мы оставили в кассе `100 ₽`, но сама продажа принесла `5 × 280 = 1400 ₽`, в кассе стало `1500 ₽`, и автозаказ на `900 ₽` честно прошёл.

Поправим в этом тесте `orderQty: 10` (тогда для автозаказа потребуется `10 × 180 = 1800 ₽`, что больше `1500 ₽` в кассе) — и заодно проверим флаг `autoRejected === true`. Обновим тест и прогоним проверку:

```bash
cat << 'EOF' > src/engine/__tests__/gameEngine.test.ts
import { describe, expect, it } from 'vitest';
import {
  buySupply,
  createInitialState,
  getEffectiveUnitCost,
  resetAdaptation,
  sellToCustomer,
  setProductPrice,
  simulateDays,
  upgradeStage,
  upsertAutomationRule,
  withdrawToOwner,
} from '../gameEngine';
import { reconcileLedger } from '../reconcile';

function makeDeterministicRng(seed = 42): () => number {
  let x = seed;
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
}

describe('Economic Engine & Accounting Invariants', () => {
  it('handles supply and sale correctly and keeps ledger balanced', () => {
    let state = createInitialState(1000);
    expect(state.stores['stvol-1'].cash).toBe(2500);

    // Закупаем 10 пайков по 80 ₽ = 800 ₽
    const supplyRes = buySupply(state, 'stvol-1', 'ration', 10, { now: 1100 });
    expect(supplyRes.ok).toBe(true);
    state = supplyRes.state;
    expect(state.stores['stvol-1'].cash).toBe(1700);
    expect(state.stores['stvol-1'].inventory.ration).toBe(10);

    // Продаём 3 пайка по 130 ₽ = 390 ₽
    const saleRes = sellToCustomer(state, 'stvol-1', 'ration', 3, { now: 1200 });
    expect(saleRes.ok).toBe(true);
    state = saleRes.state;
    expect(state.stores['stvol-1'].cash).toBe(2090);
    expect(state.stores['stvol-1'].inventory.ration).toBe(7);

    const report = reconcileLedger(state);
    expect(report.isBalanced).toBe(true);
    expect(report.totals.revenue).toBe(390);
    expect(report.totals.supplyExpenses).toBe(800);
    expect(report.totals.operatingProfit).toBe(-410);
  });

  it('prevents negative stock and negative cash on rejections', () => {
    let state = createInitialState(1000);

    // Продажа при нулевом остатке запрещена
    const badSale = sellToCustomer(state, 'stvol-1', 'ration', 1, { now: 1100 });
    expect(badSale.ok).toBe(false);
    expect(badSale.reason).toBe('out_of_stock');
    state = badSale.state;
    expect(state.stores['stvol-1'].inventory.ration).toBe(0);
    expect(state.stores['stvol-1'].cash).toBe(2500);
    expect(state.ledger.at(-1)?.type).toBe('rejected_sale');

    // Покупка дороже кассы (10 кирок * 340 = 3400 > 2500) запрещена
    const badSupply = buySupply(state, 'stvol-1', 'pickaxe', 10, { now: 1200 });
    expect(badSupply.ok).toBe(false);
    expect(badSupply.reason).toBe('insufficient_funds');
    state = badSupply.state;
    expect(state.stores['stvol-1'].cash).toBe(2500);
    expect(state.stores['stvol-1'].inventory.pickaxe).toBe(0);
    expect(state.ledger.at(-1)?.type).toBe('rejected_supply');

    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('separates owner withdrawals from store cash and operating expenses', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 10, { now: 1100 }).state;
    state = sellToCustomer(state, 'stvol-1', 'ration', 5, { now: 1200 }).state;

    const withdrawRes = withdrawToOwner(state, 'stvol-1', 500, 1300);
    expect(withdrawRes.ok).toBe(true);
    state = withdrawRes.state;

    expect(state.stores['stvol-1'].cash).toBe(1850);
    expect(state.ownerCapital).toBe(500);

    const report = reconcileLedger(state);
    expect(report.isBalanced).toBe(true);
    expect(report.totals.ownerWithdrawn).toBe(500);
    expect(report.totals.supplyExpenses).toBe(800);
    expect(report.totals.revenue).toBe(650);
  });

  it('progresses from stall to store and network while preserving balanced transfers', () => {
    let state = createInitialState(1000);
    expect(upgradeStage(state).ok).toBe(false);

    // Закупаем 20 пайков (1600 ₽) и делаем 10 продаж по 2 пайка (2600 ₽ выручки)
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    for (let i = 0; i < 10; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 2).state;
    }

    const upg1 = upgradeStage(state);
    expect(upg1.ok).toBe(true);
    state = upg1.state;
    expect(state.stage).toBe('store');
    expect(reconcileLedger(state).isBalanced).toBe(true);

    // Закупаем и продаём спецовки (4 * 580 = 2320 ₽, продажа 4 * 870 = 3480 ₽)
    expect(state.stores['stvol-1'].cash).toBe(2500);
    for (let round = 0; round < 5; round += 1) {
      state = buySupply(state, 'stvol-1', 'suit', 4).state;
      for (let s = 0; s < 4; s += 1) {
        state = sellToCustomer(state, 'stvol-1', 'suit', 1).state;
      }
    }

    const reportBeforeNetwork = reconcileLedger(state);
    expect(reportBeforeNetwork.totals.revenue).toBeGreaterThanOrEqual(12000);
    expect(reportBeforeNetwork.totals.successfulOperations).toBeGreaterThanOrEqual(30);

    const upg2 = upgradeStage(state);
    expect(upg2.ok).toBe(true);
    state = upg2.state;
    expect(state.stage).toBe('network');
    expect(state.stores.horizon.unlocked).toBe(true);
    expect(state.stores.base.unlocked).toBe(true);
    expect(state.stores.horizon.cash).toBe(1000);
    expect(state.stores.base.cash).toBe(1000);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('triggers automation rule on low stock and logs rejection if cash is insufficient', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    for (let i = 0; i < 10; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 2).state;
    }
    state = upgradeStage(state).state;

    state = upsertAutomationRule(state, {
      storeId: 'stvol-1',
      productId: 'headlamp',
      enabled: true,
      threshold: 2,
      orderQty: 5,
    });

    // Закупаем 3 фонаря (540 ₽ -> касса 1960 ₽)
    state = buySupply(state, 'stvol-1', 'headlamp', 3).state;
    // Продаём 1 фонарь -> остаток 2 <= порога 2 -> срабатывает автозаказ 5 шт. (900 ₽)
    const saleRes = sellToCustomer(state, 'stvol-1', 'headlamp', 1);
    expect(saleRes.ok).toBe(true);
    expect(saleRes.autoTriggered).toBe(true);
    state = saleRes.state;

    expect(state.stores['stvol-1'].inventory.headlamp).toBe(7);
    expect(state.ledger.some((e) => e.type === 'auto_supply' && e.productId === 'headlamp')).toBe(true);

    // Ставим автозаказ на 10 шт. (1800 ₽) и оставляем в кассе 100 ₽ -> после продажи будет 1500 ₽ (< 1800 ₽)
    state = upsertAutomationRule(state, {
      storeId: 'stvol-1',
      productId: 'headlamp',
      enabled: true,
      threshold: 2,
      orderQty: 10,
    });
    state = withdrawToOwner(state, 'stvol-1', state.stores['stvol-1'].cash - 100).state;

    const saleWithReject = sellToCustomer(state, 'stvol-1', 'headlamp', 5);
    expect(saleWithReject.ok).toBe(true);
    expect(saleWithReject.autoRejected).toBe(true);
    state = saleWithReject.state;

    expect(state.stores['stvol-1'].cash).toBe(1500);
    const lastEntry = state.ledger.at(-1);
    expect(lastEntry?.type).toBe('rejected_supply');
    expect(lastEntry?.isAuto).toBe(true);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('adapts demand and supplier discount without mutating past ledger entries, and supports reset', () => {
    let state = createInitialState(1000);

    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    const pastSupplyEntry = state.ledger.find((e) => e.type === 'supply');
    expect(pastSupplyEntry?.unitPrice).toBe(80);
    expect(pastSupplyEntry?.totalAmount).toBe(1600);

    expect(state.adaptation.supplierDiscountPct.ration).toBe(3);
    expect(getEffectiveUnitCost(state, 'ration')).toBe(78);

    state = buySupply(state, 'stvol-1', 'ration', 1).state;
    expect(state.ledger.at(-1)?.unitPrice).toBe(78);
    expect(state.ledger.find((e) => e.id === pastSupplyEntry?.id)?.unitPrice).toBe(80);

    for (let i = 0; i < 3; i += 1) {
      state = sellToCustomer(state, 'stvol-1', 'ration', 1).state;
    }
    expect(state.adaptation.demandPercent['stvol-1'].ration).toBe(105);

    state = sellToCustomer(state, 'stvol-1', 'pickaxe', 1).state;
    expect(state.adaptation.demandPercent['stvol-1'].pickaxe).toBe(92);

    const cashBeforeReset = state.stores['stvol-1'].cash;
    const ledgerLengthBeforeReset = state.ledger.length;
    state = resetAdaptation(state);

    expect(state.adaptation.demandPercent['stvol-1'].ration).toBe(100);
    expect(state.adaptation.demandPercent['stvol-1'].pickaxe).toBe(100);
    expect(state.adaptation.supplierDiscountPct.ration).toBe(0);
    expect(state.adaptation.logs).toHaveLength(0);
    expect(state.stores['stvol-1'].cash).toBe(cashBeforeReset);
    expect(state.ledger).toHaveLength(ledgerLengthBeforeReset);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });

  it('maintains 100% ledger reconciliation across multi-day bulk simulation', () => {
    let state = createInitialState(1000);
    state = buySupply(state, 'stvol-1', 'ration', 20).state;
    state = buySupply(state, 'stvol-1', 'filter', 5).state;
    state = setProductPrice(state, 'stvol-1', 'ration', 140).state;

    const sim = simulateDays(state, 5, makeDeterministicRng(12345));
    state = sim.state;

    expect(state.day).toBe(6);
    expect(sim.summary.customersServed).toBe(30);
    expect(state.ledger.length).toBeGreaterThan(25);
    expect(reconcileLedger(state).isBalanced).toBe(true);
  });
});
EOF

npm run test:run && npm run build
```

Напиши, когда тесты станут зелёными — и сразу приступим к **Шагу 4: разработке интерфейса игры**!


# USER

Теперь порядок

# ASSISTANT

Отлично, все 7 тестов зелёные и сборка чистая! Теперь переходим к **Шагу 4: разработке интерфейса игры «Терминал снабжения»**.

Чтобы код оставался поддерживаемым и читаемым, разобьём UI на модули в `src/components/`. Сделаем это в два захода:
1. Сначала обновим `src/index.css` (добавим лёгкие CSS-анимации) и создадим `format.ts`, живую игровую сцену `StoreScene.tsx` (с динамическим SVG локации под каждый этап, витриной, доком поставок и лентой покупателей), карточку прогресса `ProgressionCard.tsx` и модалки сверки/вывода средств `Modals.tsx`.
2. Затем создадим таблицы и панели управления (`InventoryPanel.tsx`, `LedgerPanel.tsx`, `AutomationPanel.tsx`, `AdaptationPanel.tsx`) и соберём всё в `App.tsx`.

Выполни первый блок создания UI-компонентов:

```bash
mkdir -p src/components

cat << 'EOF' > src/index.css
@import "tailwindcss";

@layer base {
  body {
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
}

@keyframes popIn {
  0% {
    opacity: 0;
    transform: translateY(6px) scale(0.97);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-pop-in {
  animation: popIn 0.22s ease-out forwards;
}

/* Индустриальный скроллбар */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: #18181b;
}
::-webkit-scrollbar-thumb {
  background: #3f3f46;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #f59e0b;
}
EOF

cat << 'EOF' > src/components/format.ts
import { LedgerEntryType } from '../engine/types';

export function formatRub(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} ₽`;
}

export function formatSignedRub(amount: number): string {
  if (amount > 0) return `+${amount.toLocaleString('ru-RU')} ₽`;
  if (amount < 0) return `${amount.toLocaleString('ru-RU')} ₽`;
  return '0 ₽';
}

export const LEDGER_TYPE_META: Record<
  LedgerEntryType,
  { label: string; badgeClass: string }
> = {
  initial_capital: {
    label: 'Стартовый капитал',
    badgeClass: 'bg-zinc-800 text-zinc-200 border-zinc-700',
  },
  supply: {
    label: 'Поставка',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  auto_supply: {
    label: 'Автозаказ',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  sale: {
    label: 'Продажа',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  rejected_sale: {
    label: 'Отказ (нет товара)',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
  rejected_supply: {
    label: 'Отклонён (нет денег)',
    badgeClass: 'bg-red-500/15 text-red-300 border-red-500/30',
  },
  owner_withdrawal: {
    label: 'Вывод владельцу',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  },
  upgrade: {
    label: 'Расширение',
    badgeClass: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
  },
  transfer_out: {
    label: 'Перевод в филиал',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  },
  transfer_in: {
    label: 'Получено от базы',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  },
};
EOF

cat << 'EOF' > src/components/StoreScene.tsx
import {
  Bot,
  CalendarPlus,
  FastForward,
  HardHat,
  PackagePlus,
  ShoppingBag,
  Truck,
  UserCheck,
  UserX,
  Users,
} from 'lucide-react';
import { getUnlockedProducts, PRODUCT_MAP, STAGES } from '../engine/catalog';
import { getEffectiveUnitCost, getMaxStockForStage } from '../engine/gameEngine';
import { GameState, ProductId, StageId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface StoreSceneProps {
  state: GameState;
  activeStoreId: StoreId;
  onQuickBuy: (productId: ProductId, qty: number) => void;
  onQuickSell: (productId: ProductId) => void;
  onServeOneCustomer: () => void;
  onSimulateDays: (days: number) => void;
  onSimulateWave: (count: number) => void;
}

function StageIllustration({ stage, hasAutoSupply }: { stage: StageId; hasAutoSupply: boolean }) {
  return (
    <svg
      viewBox="0 0 360 132"
      className="w-full h-32 rounded-lg bg-zinc-950/90 border border-zinc-800/90"
      aria-label={`Схема объекта: ${STAGES[stage].title}`}
    >
      <defs>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#27272a" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="360" height="132" fill="url(#grid)" />
      {/* Линия горизонта / рельсы */}
      <line x1="0" y1="112" x2="360" y2="112" stroke="#52525b" strokeWidth="2" />
      <line x1="0" y1="117" x2="360" y2="117" stroke="#3f3f46" strokeWidth="1" strokeDasharray="6 4" />

      {/* Шахтный копер (фон) */}
      <g opacity="0.45">
        <path d="M24 112 L42 26 L58 112" fill="none" stroke="#71717a" strokeWidth="2" />
        <line x1="30" y1="74" x2="52" y2="74" stroke="#71717a" strokeWidth="1.5" />
        <circle cx="42" cy="26" r="8" fill="none" stroke="#f59e0b" strokeWidth="2" />
      </g>

      {stage === 'stall' && (
        <g>
          {/* Полевой ларёк */}
          <rect x="115" y="54" width="128" height="58" rx="4" fill="#27272a" stroke="#71717a" strokeWidth="2" />
          <path d="M108 54 L250 54 L240 42 L118 42 Z" fill="#f59e0b" opacity="0.85" />
          <rect x="132" y="68" width="58" height="24" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="204" y="66" width="24" height="46" rx="2" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
          <text x="161" y="84" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            ЛАРЁК
          </text>
        </g>
      )}

      {stage === 'store' && (
        <g>
          {/* Магазин сектора */}
          <rect x="86" y="42" width="186" height="70" rx="4" fill="#27272a" stroke="#a1a1aa" strokeWidth="2" />
          <rect x="80" y="34" width="198" height="10" rx="2" fill="#f59e0b" />
          <rect x="100" y="58" width="84" height="30" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="198" y="64" width="56" height="48" rx="2" fill="#18181b" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Антенна автоматизации */}
          <line x1="252" y1="34" x2="252" y2="14" stroke="#a1a1aa" strokeWidth="2" />
          <circle cx="252" cy="14" r="4" fill={hasAutoSupply ? '#f59e0b' : '#52525b'} />
          <text x="142" y="77" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            МАГАЗИН СЕКТОРА
          </text>
          <text x="226" y="86" textAnchor="middle" fill="#7dd3fc" fontSize="8">
            ДОК
          </text>
        </g>
      )}

      {stage === 'network' && (
        <g>
          {/* Торговая сеть */}
          <rect x="74" y="34" width="212" height="78" rx="5" fill="#1f2937" stroke="#f59e0b" strokeWidth="2" />
          <rect x="88" y="22" width="70" height="12" rx="2" fill="#f59e0b" />
          <rect x="198" y="22" width="72" height="12" rx="2" fill="#10b981" />
          <rect x="90" y="50" width="96" height="36" rx="2" fill="#09090b" stroke="#fbbf24" strokeWidth="1.5" />
          <rect x="200" y="56" width="70" height="56" rx="2" fill="#111827" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Узлы сети */}
          <circle cx="312" cy="40" r="8" fill="#18181b" stroke="#10b981" strokeWidth="2" />
          <circle cx="334" cy="70" r="8" fill="#18181b" stroke="#38bdf8" strokeWidth="2" />
          <line x1="286" y1="54" x2="306" y2="43" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="286" y1="70" x2="326" y2="70" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="138" y="72" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            ХАБ СНАБЖЕНИЯ
          </text>
          <text x="235" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="8">
            РАМПА ×3
          </text>
        </g>
      )}

      {/* Грузовик снабжения */}
      <g transform="translate(290, 88)">
        <rect x="0" y="6" width="38" height="16" rx="2" fill="#3f3f46" stroke="#71717a" strokeWidth="1.2" />
        <rect x="38" y="10" width="14" height="12" rx="2" fill="#f59e0b" />
        <circle cx="10" cy="23" r="4" fill="#09090b" stroke="#a1a1aa" strokeWidth="1.5" />
        <circle cx="42" cy="23" r="4" fill="#09090b" stroke="#a1a1aa" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function StoreScene({
  state,
  activeStoreId,
  onQuickBuy,
  onQuickSell,
  onServeOneCustomer,
  onSimulateDays,
  onSimulateWave,
}: StoreSceneProps) {
  const store = state.stores[activeStoreId];
  const unlockedProducts = getUnlockedProducts(state.stage);
  const maxStock = getMaxStockForStage(state);
  const storeEvents = state.recentEvents.filter((e) => e.storeId === activeStoreId).slice(0, 5);
  const lastSupplyEvent = storeEvents.find(
    (e) => e.kind === 'supply' || e.kind === 'auto_supply' || e.kind === 'rejected_supply'
  );
  const hasEnabledRules = state.automationRules.some((r) => r.enabled);

  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 pb-4 border-b border-zinc-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 text-xs font-semibold rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {store.sector}
            </span>
            <h2 className="text-lg font-bold text-zinc-100">{store.name} — Оперативная сцена</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">{store.description}</p>
        </div>

        {/* Пульт потока операций */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onServeOneCustomer}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
          >
            <HardHat className="w-4 h-4" />
            Принять покупателя
          </button>
          <button
            type="button"
            onClick={() => onSimulateDays(1)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 transition cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4" />
            +1 игровой день
          </button>
          <button
            type="button"
            onClick={() => onSimulateDays(5)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition cursor-pointer"
          >
            <FastForward className="w-4 h-4 text-amber-400" />
            +5 дней
          </button>
          <button
            type="button"
            onClick={() => onSimulateWave(30)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition cursor-pointer"
          >
            <Users className="w-4 h-4 text-sky-400" />
            +30 покупателей
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Левая колонка: Схема локации и рампа поставок */}
        <div className="xl:col-span-4 space-y-3">
          <StageIllustration stage={state.stage} hasAutoSupply={hasEnabledRules} />

          <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-3">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-300 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-sky-400" />
                Зона разгрузки поставщика
              </span>
              {state.stage !== 'stall' && (
                <span className="inline-flex items-center gap-1 text-[11px] text-amber-400">
                  <Bot className="w-3.5 h-3.5" />
                  {hasEnabledRules ? 'Автозаказ активен' : 'Автозаказ выкл.'}
                </span>
              )}
            </div>
            {lastSupplyEvent ? (
              <p
                key={lastSupplyEvent.id}
                className={`text-xs animate-pop-in ${
                  lastSupplyEvent.kind === 'rejected_supply'
                    ? 'text-rose-400'
                    : lastSupplyEvent.kind === 'auto_supply'
                    ? 'text-amber-300'
                    : 'text-sky-300'
                }`}
              >
                {lastSupplyEvent.message}
              </p>
            ) : (
              <p className="text-xs text-zinc-500">Рампа свободна. Закажите партию товаров со склада.</p>
            )}
          </div>
        </div>

        {/* Средняя колонка: Полки витрины */}
        <div className="xl:col-span-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
              Витрина точки (ёмкость полки: {maxStock} ед.)
            </h3>
            <span className="text-xs text-zinc-400">
              Касса точки: <strong className="text-emerald-400">{formatRub(store.cash)}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {unlockedProducts.map((product) => {
              const stock = store.inventory[product.id];
              const pct = Math.min(100, Math.round((stock / maxStock) * 100));
              const unitCost = getEffectiveUnitCost(state, product.id);
              const price = store.prices[product.id];
              const demandPct = state.adaptation.demandPercent[activeStoreId][product.id];
              const hasRule = state.automationRules.some(
                (r) => r.enabled && r.storeId === activeStoreId && r.productId === product.id
              );

              return (
                <div
                  key={product.id}
                  className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-2.5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-xs font-semibold text-zinc-100 leading-tight">
                        {product.name}
                      </span>
                      {hasRule && (
                        <span
                          title="Настроено правило автозаказа"
                          className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold"
                        >
                          АВТО
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-400">
                      <span>
                        Закуп: <strong className="text-zinc-200">{unitCost} ₽</strong> · Прод:{' '}
                        <strong className="text-emerald-400">{price} ₽</strong>
                      </span>
                      <span
                        className={
                          demandPct > 100
                            ? 'text-emerald-400'
                            : demandPct < 100
                            ? 'text-rose-400'
                            : 'text-zinc-400'
                        }
                      >
                        Спрос {demandPct}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className={stock === 0 ? 'text-rose-400 font-semibold' : 'text-zinc-300'}>
                        Остаток: {stock} / {maxStock}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden mb-2">
                      <div
                        className={`h-full transition-all duration-300 ${
                          stock === 0
                            ? 'bg-rose-500'
                            : pct <= 25
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onQuickBuy(product.id, 5)}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-[11px] font-semibold transition cursor-pointer"
                      >
                        <PackagePlus className="w-3 h-3" />
                        +5 ({unitCost * 5} ₽)
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickSell(product.id)}
                        className="px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold transition cursor-pointer"
                      >
                        Продать 1
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Правая колонка: Очередь шахтёров / лента реакций */}
        <div className="xl:col-span-3 flex flex-col">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
            <HardHat className="w-3.5 h-3.5 text-amber-400" />
            Поток покупателей ({store.name})
          </h3>
          <div className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950/70 p-2.5 space-y-2 max-h-72 overflow-y-auto">
            {storeEvents.length === 0 ? (
              <div className="h-full min-h-36 flex flex-col items-center justify-center text-center text-xs text-zinc-500 px-3">
                <HardHat className="w-7 h-7 text-zinc-700 mb-2" />
                Покупателей пока нет. Закупите товары на полку и примите первую смену шахтёров.
              </div>
            ) : (
              storeEvents.map((ev) => {
                const isReject = ev.kind === 'rejected_sale' || ev.kind === 'rejected_supply';
                const isSale = ev.kind === 'sale';
                return (
                  <div
                    key={ev.id}
                    className={`animate-pop-in rounded-md border p-2 text-xs flex items-start gap-2 ${
                      isReject
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        : isSale
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                        : ev.kind === 'auto_supply'
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                    }`}
                  >
                    {isReject ? (
                      <UserX className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    ) : isSale ? (
                      <UserCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    ) : (
                      <Truck className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="leading-snug">{ev.message}</p>
                      <span className="text-[10px] opacity-65">День {ev.day}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
EOF

cat << 'EOF' > src/components/ProgressionCard.tsx
import { ArrowUpRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { STAGES } from '../engine/catalog';
import { getUpgradeStatus } from '../engine/gameEngine';
import { GameState } from '../engine/types';
import { formatRub } from './format';

interface ProgressionCardProps {
  state: GameState;
  onUpgrade: () => void;
}

export function ProgressionCard({ state, onUpgrade }: ProgressionCardProps) {
  const currentStage = STAGES[state.stage];
  const status = getUpgradeStatus(state);

  if (!status.nextStage || !status.requirements) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-emerald-300">
              Этап 3 достигнут: {currentStage.title}
            </h3>
            <p className="text-xs text-zinc-300 mt-0.5">
              Открыты все 3 филиала и полный ассортимент оборудования. Управляйте ценами, остатками и автозаказами по всей сети.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const nextConfig = STAGES[status.nextStage];
  const req = status.requirements;
  const opsDone = status.currentOperations >= req.minOperations;
  const revDone = status.currentRevenue >= req.minRevenue;
  const cashDone = status.primaryCash >= req.cost;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Развитие бизнеса
            </span>
            <span className="text-xs text-zinc-500">→</span>
            <span className="text-sm font-bold text-zinc-100">
              Следующий этап: {nextConfig.title}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
            {nextConfig.features.map((feat) => (
              <span
                key={feat}
                className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300"
              >
                + {feat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <div
              className={`rounded-lg border px-3 py-2 text-xs ${
                opsDone
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-950/80 text-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Успешных операций</span>
                {opsDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
              <div className="font-bold mt-0.5">
                {status.currentOperations} / {req.minOperations}
              </div>
            </div>

            <div
              className={`rounded-lg border px-3 py-2 text-xs ${
                revDone
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-950/80 text-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Выручка бизнеса</span>
                {revDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
              <div className="font-bold mt-0.5">
                {formatRub(status.currentRevenue)} / {formatRub(req.minRevenue)}
              </div>
            </div>

            <div
              className={`rounded-lg border px-3 py-2 text-xs ${
                cashDone
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-950/80 text-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Касса «Ствол №1»</span>
                {cashDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-zinc-500" />}
              </div>
              <div className="font-bold mt-0.5">
                {formatRub(status.primaryCash)} / {formatRub(req.cost)}
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            disabled={!status.canUpgrade}
            onClick={onUpgrade}
            className={`w-full lg:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition ${
              status.canUpgrade
                ? 'bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-lg shadow-amber-500/20 cursor-pointer'
                : 'bg-zinc-800 text-zinc-500 border border-zinc-700 cursor-not-allowed'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
            Открыть «{nextConfig.title}» ({formatRub(req.cost)})
          </button>
        </div>
      </div>
    </div>
  );
}
EOF

cat << 'EOF' > src/components/Modals.tsx
import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Wallet, X, Calculator } from 'lucide-react';
import { STORE_IDS, STORES_META } from '../engine/catalog';
import { ReconciliationReport } from '../engine/reconcile';
import { GameState, StoreId } from '../engine/types';
import { formatRub } from './format';

interface ReconciliationModalProps {
  open: boolean;
  onClose: () => void;
  report: ReconciliationReport;
  state: GameState;
}

export function ReconciliationModal({
  open,
  onClose,
  report,
  state,
}: ReconciliationModalProps) {
  if (!open) return null;

  const { totals } = report;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-zinc-100">
              Сверка итогов и методика расчёта
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-xs">
          <div
            className={`rounded-xl border p-3 flex items-center gap-2.5 ${
              report.isBalanced
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
            }`}
          >
            {report.isBalanced ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <div>
              <div className="font-bold text-sm">
                {report.isBalanced
                  ? 'Все итоги сходятся с журналом операций (100%)'
                  : 'Обнаружено расхождение при сверке'}
              </div>
              <div className="opacity-85">
                Пересчитано записей журнала: {state.ledger.length}. Проверены касса, остатки и личный капитал.
              </div>
            </div>
          </div>

          {/* Методика расчёта */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-2">
            <h3 className="font-bold text-zinc-200 text-sm">Как считается итог периода</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Начальный капитал:</span>
                <span className="font-semibold text-zinc-200">{formatRub(totals.initialCapital)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Выручка (продажи):</span>
                <span className="font-semibold text-emerald-400">+{formatRub(totals.revenue)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Закупки (ручные + автозаказы):</span>
                <span className="font-semibold text-rose-400">-{formatRub(totals.supplyExpenses)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Операционная прибыль:</span>
                <span className="font-semibold text-zinc-100">{formatRub(totals.operatingProfit)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Вложения в расширение этапов:</span>
                <span className="font-semibold text-fuchsia-300">-{formatRub(totals.expansionExpenses)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-800/80">
                <span className="text-zinc-400">Чистый результат бизнеса:</span>
                <span className="font-bold text-amber-300">{formatRub(totals.netBusinessResult)}</span>
              </div>
            </div>

            <div className="pt-2 text-zinc-400 leading-relaxed space-y-1">
              <p>
                <strong className="text-zinc-200">Разделение средств:</strong> вывод денег владельцу (
                <strong className="text-violet-300">{formatRub(totals.ownerWithdrawn)}</strong>) уменьшает кассу магазина, но{' '}
                <strong className="text-zinc-200">не включается в операционные расходы</strong>.
              </p>
              <p>
                <strong className="text-zinc-200">Контрольная формула кассы сети:</strong>{' '}
                {formatRub(totals.initialCapital)} + ({formatRub(totals.netBusinessResult)}) −{' '}
                {formatRub(totals.ownerWithdrawn)} ={' '}
                <strong className="text-emerald-400">{formatRub(totals.expectedNetworkCash)}</strong> (факт:{' '}
                <strong className="text-emerald-400">{formatRub(totals.totalNetworkCash)}</strong>).
              </p>
            </div>
          </div>

          {/* Сверка по филиалам */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
                  <th className="p-2.5">Филиал</th>
                  <th className="p-2.5 text-right">Касса факт</th>
                  <th className="p-2.5 text-right">По журналу</th>
                  <th className="p-2.5 text-right">Выручка</th>
                  <th className="p-2.5 text-right">Закупки</th>
                  <th className="p-2.5 text-center">Сверка</th>
                </tr>
              </thead>
              <tbody>
                {STORE_IDS.filter((id) => state.stores[id].unlocked).map((storeId) => {
                  const check = report.storeChecks[storeId];
                  const ok = check.cashMatches && check.stockMatches;
                  return (
                    <tr key={storeId} className="border-b border-zinc-800/60 last:border-b-0">
                      <td className="p-2.5 font-medium text-zinc-200">{STORES_META[storeId].name}</td>
                      <td className="p-2.5 text-right text-zinc-200">{formatRub(check.actualCash)}</td>
                      <td className="p-2.5 text-right text-zinc-300">{formatRub(check.ledgerCash)}</td>
                      <td className="p-2.5 text-right text-emerald-400">{formatRub(check.revenue)}</td>
                      <td className="p-2.5 text-right text-sky-300">{formatRub(check.supplyExpenses)}</td>
                      <td className="p-2.5 text-center">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold ${
                            ok ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'
                          }`}
                        >
                          {ok ? 'OK' : 'Ошибка'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

interface WithdrawModalProps {
  open: boolean;
  onClose: () => void;
  state: GameState;
  defaultStoreId: StoreId;
  onWithdraw: (storeId: StoreId, amount: number) => void;
}

export function WithdrawModal({
  open,
  onClose,
  state,
  defaultStoreId,
  onWithdraw,
}: WithdrawModalProps) {
  const [storeId, setStoreId] = useState<StoreId>(defaultStoreId);
  const [amountInput, setAmountInput] = useState('500');

  if (!open) return null;

  const unlockedStores = STORE_IDS.filter((id) => state.stores[id].unlocked);
  const currentStore = state.stores[storeId] ?? state.stores[defaultStoreId];
  const parsed = Math.floor(Number(amountInput) || 0);
  const valid = parsed > 0 && parsed <= currentStore.cash;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-violet-400" />
            <h2 className="text-base font-bold text-zinc-100">Вывод средств владельцу</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <p className="text-zinc-400 leading-relaxed">
            Деньги переводятся из кассы магазина в ваш <strong className="text-violet-300">личный капитал</strong>. Они учитываются отдельно и не смешиваются с расходами на закупки.
          </p>

          <div>
            <label className="block text-zinc-300 font-semibold mb-1">Магазин-источник</label>
            <select
              value={currentStore.id}
              onChange={(e) => setStoreId(e.target.value as StoreId)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100"
            >
              {unlockedStores.map((id) => (
                <option key={id} value={id}>
                  {state.stores[id].name} (в кассе: {formatRub(state.stores[id].cash)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-zinc-300 font-semibold mb-1">Сумма вывода (₽)</label>
            <input
              type="number"
              min={1}
              max={currentStore.cash}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100"
            />
            <div className="flex gap-2 mt-2">
              {[250, 500, 1000, Math.floor(currentStore.cash / 2)].map(
                (preset, idx) =>
                  preset > 0 && (
                    <button
                      key={`${preset}-${idx}`}
                      type="button"
                      onClick={() => setAmountInput(String(preset))}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer"
                    >
                      {idx === 3 ? `50% (${formatRub(preset)})` : formatRub(preset)}
                    </button>
                  )
              )}
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="button"
              disabled={!valid}
              onClick={() => {
                onWithdraw(currentStore.id, parsed);
                onClose();
              }}
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-semibold cursor-pointer"
            >
              Забрать {valid ? formatRub(parsed) : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
EOF
```

Теперь создадим оставшиеся 4 панели (`InventoryPanel.tsx`, `LedgerPanel.tsx`, `AutomationPanel.tsx`, `AdaptationPanel.tsx`) и соберём главное приложение в `src/App.tsx`.

Let's carefully double-check all props and interactions for the remaining 4 panels and `App.tsx`:
- **`InventoryPanel.tsx`**:
  - Search by product name/description, filter by category, filter by stock status (`all` | `low` | `empty`), and toggle to view `active` store or `all` unlocked stores!
  - Editable selling price per store (`-10` / `+10` + direct number input).
  - Quantity input for purchase (`Закупить N шт.`) with instant cost preview (showing effective unit cost & discount badge if any).
  - Quick sell button (`Продать 1`).
- **`LedgerPanel.tsx`**:
  - Search by note / ID / product name.
  - Filters: Store (`all` or unlocked/all stores), Product (`all` or any product), Type (`all` or any `LedgerEntryType`).
  - Pagination (12 rows per page, Next/Prev, page indicator).
  - Shows filtered summary strip (count, total revenue in filter, total supplies in filter) + button to open `ReconciliationModal`.
  - Responsive: clean table on desktop (`overflow-x-auto`) + readable compact formatting.
- **`AutomationPanel.tsx`**:
  - Locked explanation on Stage 1 (`stall`), unlocked on Stage 2+.
  - Form to add/update rule (`storeId`, `productId`, `threshold`, `orderQty`, `enabled`).
  - List of rules with toggle, delete, current stock vs threshold indicator, cost per trigger, and trigger history from `ledger` (`auto_supply` / auto `rejected_supply`).
- **`AdaptationPanel.tsx`**:
  - Clear explanation cards of both adaptation systems (Demand Adaptation & Supplier Discount) + initial parameters + constraints.
  - Current state table for active store's demand% + supplier discount% per product.
  - Adaptation history log (`Было -> Стало` + reason).
  - Independent `Сбросить адаптацию` button (with inline confirmation or instant clear + clear notice that money/ledger are untouched).
- **`App.tsx`**:
  - Loads from `loadGameState()`, auto-saves via `useEffect` -> `saveGameState(state)`.
  - Top sticky/clean industrial header with KPIs: Касса сети/точки, Личный капитал (+ кнопка «Забрать себе»), Выручка, Расходы (Закупки + Расширение), Прибыль, и кнопка «Сверка: OK» (opens `ReconciliationModal`).
  - Toast banner for the latest action result (clearly shows errors like insufficient funds, out of stock, or automation triggers!).
  - Store switcher tabs (showing `Ствол №1`, plus `Глубокий горизонт` and `База снабжения` — unlocked at Stage 3, locked preview before Stage 3).
  - `StoreScene` + `ProgressionCard` + 4 main workspace tabs (`Торговый зал и склад`, `Журнал операций`, `Автоматизация`, `Инспектор адаптации`).
  - Reset Game button in header (with two-click confirm or `window.confirm` -> actually, two-click inline confirm `Точно сбросить?` is much nicer and works even in automated/headless browsers where `window.confirm` might behave oddly!).

Let's write this second batch of UI files and run `npm run build && npm run test:run`.Теперь добавим оставшиеся 4 функциональные панели (склад и цены с фильтрами, журнал операций с поиском и пагинацией, правила автоматизации и инспектор адаптации) и соберём главное приложение `src/App.tsx`:

```bash
cat << 'EOF' > src/components/InventoryPanel.tsx
import { useMemo, useState } from 'react';
import { PackagePlus, Search, ShoppingBag, Tag } from 'lucide-react';
import { getUnlockedProducts, STORE_IDS } from '../engine/catalog';
import { getEffectiveUnitCost, getMaxStockForStage } from '../engine/gameEngine';
import { GameState, ProductId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface InventoryPanelProps {
  state: GameState;
  activeStoreId: StoreId;
  onBuy: (storeId: StoreId, productId: ProductId, qty: number) => void;
  onSell: (storeId: StoreId, productId: ProductId) => void;
  onPriceChange: (storeId: StoreId, productId: ProductId, price: number) => void;
}

export function InventoryPanel({
  state,
  activeStoreId,
  onBuy,
  onSell,
  onPriceChange,
}: InventoryPanelProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'empty'>('all');
  const [scope, setScope] = useState<'active' | 'all'>('active');
  const [qtyInputs, setQtyInputs] = useState<Record<string, number>>({});

  const unlockedProducts = getUnlockedProducts(state.stage);
  const categories = useMemo(
    () => Array.from(new Set(unlockedProducts.map((p) => p.category))),
    [unlockedProducts]
  );
  const maxStock = getMaxStockForStage(state);

  const visibleStores = useMemo(() => {
    if (scope === 'active') return [state.stores[activeStoreId]];
    return STORE_IDS.filter((id) => state.stores[id].unlocked).map((id) => state.stores[id]);
  }, [scope, state.stores, activeStoreId]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list: Array<{ storeId: StoreId; productId: ProductId }> = [];

    for (const store of visibleStores) {
      for (const product of unlockedProducts) {
        if (categoryFilter !== 'all' && product.category !== categoryFilter) continue;
        if (
          q &&
          !product.name.toLowerCase().includes(q) &&
          !product.category.toLowerCase().includes(q) &&
          !store.name.toLowerCase().includes(q)
        ) {
          continue;
        }
        const stock = store.inventory[product.id];
        if (stockFilter === 'empty' && stock !== 0) continue;
        if (stockFilter === 'low' && stock > Math.ceil(maxStock * 0.25)) continue;

        list.push({ storeId: store.id, productId: product.id });
      }
    }
    return list;
  }, [visibleStores, unlockedProducts, categoryFilter, search, stockFilter, maxStock]);

  const getQty = (storeId: StoreId, productId: ProductId) =>
    qtyInputs[`${storeId}:${productId}`] ?? 5;

  const setQty = (storeId: StoreId, productId: ProductId, value: number) => {
    setQtyInputs((prev) => ({
      ...prev,
      [`${storeId}:${productId}`]: Math.max(1, Math.floor(value || 1)),
    }));
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-zinc-100">Товары, цены и остатки</h3>
          <p className="text-xs text-zinc-400">
            Управляйте закупками, наценкой и остатками по каждой точке. Повышение цены снижает спрос, скидки его стимулируют.
          </p>
        </div>

        {state.stage === 'network' && (
          <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-1 text-xs self-start">
            <button
              type="button"
              onClick={() => setScope('active')}
              className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                scope === 'active' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Текущий филиал
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                scope === 'all' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Все филиалы
            </button>
          </div>
        )}
      </div>

      {/* Фильтры */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск товара или категории..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-100 placeholder:text-zinc-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все категории</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value as 'all' | 'low' | 'empty')}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Любой остаток</option>
          <option value="low">Низкий остаток (&le; 25%)</option>
          <option value="empty">Пустая полка (0 ед.)</option>
        </select>
      </div>

      {/* Таблица товаров */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950/60">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
              <th className="p-3">Товар</th>
              {scope === 'all' && <th className="p-3">Филиал</th>}
              <th className="p-3 text-right">Закуп</th>
              <th className="p-3">Цена продажи</th>
              <th className="p-3 text-right">Маржа</th>
              <th className="p-3">Остаток</th>
              <th className="p-3 text-center">Спрос</th>
              <th className="p-3 text-right">Операции</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={scope === 'all' ? 8 : 7} className="p-6 text-center text-zinc-500">
                  По выбранным фильтрам товары не найдены.
                </td>
              </tr>
            ) : (
              rows.map(({ storeId, productId }) => {
                const store = state.stores[storeId];
                const product = unlockedProducts.find((p) => p.id === productId)!;
                const stock = store.inventory[productId];
                const unitCost = getEffectiveUnitCost(state, productId);
                const discount = state.adaptation.supplierDiscountPct[productId] ?? 0;
                const price = store.prices[productId];
                const margin = price - unitCost;
                const demandPct = state.adaptation.demandPercent[storeId][productId];
                const qty = getQty(storeId, productId);

                return (
                  <tr
                    key={`${storeId}-${productId}`}
                    className="border-b border-zinc-800/60 last:border-b-0 hover:bg-zinc-900/40"
                  >
                    <td className="p-3">
                      <div className="font-semibold text-zinc-100">{product.name}</div>
                      <div className="text-[11px] text-zinc-500 flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {product.category}
                      </div>
                    </td>

                    {scope === 'all' && (
                      <td className="p-3 text-zinc-300 font-medium">{store.name}</td>
                    )}

                    <td className="p-3 text-right whitespace-nowrap">
                      <span className="font-semibold text-zinc-200">{formatRub(unitCost)}</span>
                      {discount > 0 && (
                        <div className="text-[10px] text-emerald-400">-{discount}% опт</div>
                      )}
                    </td>

                    <td className="p-3">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onPriceChange(storeId, productId, Math.max(1, price - 10))}
                          className="px-1.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                        >
                          -10
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={price}
                          onChange={(e) =>
                            onPriceChange(storeId, productId, Math.max(1, Number(e.target.value) || 1))
                          }
                          className="w-16 rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-center text-zinc-100 font-semibold"
                        />
                        <button
                          type="button"
                          onClick={() => onPriceChange(storeId, productId, price + 10)}
                          className="px-1.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                        >
                          +10
                        </button>
                      </div>
                    </td>

                    <td className="p-3 text-right whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          margin > 0 ? 'text-emerald-400' : margin < 0 ? 'text-rose-400' : 'text-zinc-400'
                        }`}
                      >
                        {margin > 0 ? `+${formatRub(margin)}` : formatRub(margin)}
                      </span>
                    </td>

                    <td className="p-3 whitespace-nowrap">
                      <span
                        className={`font-bold ${
                          stock === 0
                            ? 'text-rose-400'
                            : stock <= Math.ceil(maxStock * 0.25)
                            ? 'text-amber-400'
                            : 'text-zinc-100'
                        }`}
                      >
                        {stock}
                      </span>{' '}
                      <span className="text-zinc-500">/ {maxStock}</span>
                    </td>

                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          demandPct > 100
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : demandPct < 100
                            ? 'bg-rose-500/15 text-rose-300'
                            : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {demandPct}%
                      </span>
                    </td>

                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <input
                          type="number"
                          min={1}
                          max={maxStock}
                          value={qty}
                          onChange={(e) => setQty(storeId, productId, Number(e.target.value))}
                          className="w-12 rounded border border-zinc-700 bg-zinc-900 px-1.5 py-1 text-center text-zinc-100"
                        />
                        <button
                          type="button"
                          onClick={() => onBuy(storeId, productId, qty)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 font-semibold cursor-pointer"
                        >
                          <PackagePlus className="w-3.5 h-3.5" />
                          Закупить ({formatRub(unitCost * qty)})
                        </button>
                        <button
                          type="button"
                          onClick={() => onSell(storeId, productId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 font-semibold cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Продать 1
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
EOF

cat << 'EOF' > src/components/LedgerPanel.tsx
import { useMemo, useState } from 'react';
import { Calculator, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { PRODUCT_MAP, PRODUCTS, STORE_IDS, STORES_META } from '../engine/catalog';
import { ReconciliationReport } from '../engine/reconcile';
import { GameState, LedgerEntryType, ProductId, StoreId } from '../engine/types';
import { formatRub, formatSignedRub, LEDGER_TYPE_META } from './format';

interface LedgerPanelProps {
  state: GameState;
  report: ReconciliationReport;
  onOpenReconciliation: () => void;
}

const PAGE_SIZE = 12;

export function LedgerPanel({ state, report, onOpenReconciliation }: LedgerPanelProps) {
  const [search, setSearch] = useState('');
  const [storeFilter, setStoreFilter] = useState<'all' | StoreId>('all');
  const [productFilter, setProductFilter] = useState<'all' | ProductId>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | LedgerEntryType>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    // Показываем свежие операции сверху
    const reversed = [...state.ledger].reverse();
    return reversed.filter((entry) => {
      if (storeFilter !== 'all' && entry.storeId !== storeFilter) return false;
      if (productFilter !== 'all' && entry.productId !== productFilter) return false;
      if (typeFilter !== 'all' && entry.type !== typeFilter) return false;
      if (q) {
        const productName = entry.productId ? PRODUCT_MAP[entry.productId].name.toLowerCase() : '';
        const storeName = STORES_META[entry.storeId].name.toLowerCase();
        const matches =
          entry.note.toLowerCase().includes(q) ||
          entry.id.toLowerCase().includes(q) ||
          productName.includes(q) ||
          storeName.includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [state.ledger, storeFilter, productFilter, typeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const filteredStats = useMemo(() => {
    let salesSum = 0;
    let supplySum = 0;
    for (const e of filtered) {
      if (e.type === 'sale') salesSum += e.totalAmount;
      if (e.type === 'supply' || e.type === 'auto_supply') supplySum += e.totalAmount;
    }
    return { salesSum, supplySum };
  }, [filtered]);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-zinc-100">Неизменяемый журнал операций</h3>
          <p className="text-xs text-zinc-400">
            Каждая запись отражает движение денег, изменение остатков и баланс точки после операции.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenReconciliation}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer self-start ${
            report.isBalanced
              ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
          }`}
        >
          <Calculator className="w-4 h-4" />
          {report.isBalanced ? 'Сверка с журналом: Сходится' : 'Сверка: Расхождение'}
        </button>
      </div>

      {/* Фильтры */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Поиск по описанию, ID, товару..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-zinc-100 placeholder:text-zinc-500"
          />
        </div>

        <select
          value={storeFilter}
          onChange={(e) => {
            setStoreFilter(e.target.value as 'all' | StoreId);
            setPage(1);
          }}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все магазины</option>
          {STORE_IDS.map((id) => (
            <option key={id} value={id}>
              {STORES_META[id].name}
            </option>
          ))}
        </select>

        <select
          value={productFilter}
          onChange={(e) => {
            setProductFilter(e.target.value as 'all' | ProductId);
            setPage(1);
          }}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все товары</option>
          {PRODUCTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value as 'all' | LedgerEntryType);
            setPage(1);
          }}
          className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100"
        >
          <option value="all">Все типы операций</option>
          {(Object.keys(LEDGER_TYPE_META) as LedgerEntryType[]).map((t) => (
            <option key={t} value={t}>
              {LEDGER_TYPE_META[t].label}
            </option>
          ))}
        </select>
      </div>

      {/* Сводка по выборке */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-2 text-xs">
        <div className="text-zinc-400">
          Найдено записей: <strong className="text-zinc-100">{filtered.length}</strong> из{' '}
          {state.ledger.length}
        </div>
        <div className="flex flex-wrap gap-4">
          <span>
            Продажи в выборке:{' '}
            <strong className="text-emerald-400">{formatRub(filteredStats.salesSum)}</strong>
          </span>
          <span>
            Закупки в выборке:{' '}
            <strong className="text-sky-300">{formatRub(filteredStats.supplySum)}</strong>
          </span>
        </div>
      </div>

      {/* Таблица операций */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950/60">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
              <th className="p-2.5"># / День</th>
              <th className="p-2.5">Магазин</th>
              <th className="p-2.5">Операция</th>
              <th className="p-2.5">Товар и кол-во</th>
              <th className="p-2.5 text-right">Касса Δ</th>
              <th className="p-2.5 text-right">Остаток Δ</th>
              <th className="p-2.5 text-right">Касса после</th>
              <th className="p-2.5">Комментарий</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-zinc-500">
                  Операции по заданным фильтрам отсутствуют.
                </td>
              </tr>
            ) : (
              pageItems.map((entry) => {
                const meta = LEDGER_TYPE_META[entry.type];
                const product = entry.productId ? PRODUCT_MAP[entry.productId] : null;
                return (
                  <tr
                    key={entry.id}
                    className="border-b border-zinc-800/60 last:border-b-0 hover:bg-zinc-900/40"
                  >
                    <td className="p-2.5 whitespace-nowrap text-zinc-400">
                      <span className="font-mono text-zinc-300">#{entry.seq}</span> · Д{entry.day}
                    </td>
                    <td className="p-2.5 whitespace-nowrap font-medium text-zinc-200">
                      {STORES_META[entry.storeId].name}
                    </td>
                    <td className="p-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-semibold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      {entry.isAuto && entry.type === 'rejected_supply' && (
                        <span className="ml-1 text-[10px] text-amber-400 font-semibold">[АВТО]</span>
                      )}
                    </td>
                    <td className="p-2.5 whitespace-nowrap text-zinc-300">
                      {product ? `${product.name} × ${entry.quantity}` : '—'}
                    </td>
                    <td
                      className={`p-2.5 text-right whitespace-nowrap font-semibold ${
                        entry.cashDelta > 0
                          ? 'text-emerald-400'
                          : entry.cashDelta < 0
                          ? 'text-rose-400'
                          : 'text-zinc-500'
                      }`}
                    >
                      {formatSignedRub(entry.cashDelta)}
                    </td>
                    <td
                      className={`p-2.5 text-right whitespace-nowrap font-semibold ${
                        entry.stockDelta > 0
                          ? 'text-sky-300'
                          : entry.stockDelta < 0
                          ? 'text-amber-300'
                          : 'text-zinc-500'
                      }`}
                    >
                      {entry.stockDelta > 0 ? `+${entry.stockDelta}` : entry.stockDelta}
                      {entry.stockAfter !== undefined && (
                        <span className="text-[10px] text-zinc-500 ml-1">({entry.stockAfter})</span>
                      )}
                    </td>
                    <td className="p-2.5 text-right whitespace-nowrap font-semibold text-zinc-200">
                      {formatRub(entry.balanceAfter)}
                    </td>
                    <td className="p-2.5 text-zinc-400 max-w-xs truncate" title={entry.note}>
                      {entry.note}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Пагинация */}
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>
          Страница {safePage} из {totalPages}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 disabled:opacity-40 text-zinc-200 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Назад
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 disabled:opacity-40 text-zinc-200 cursor-pointer"
          >
            Вперёд
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
EOF

cat << 'EOF' > src/components/AutomationPanel.tsx
import { useState } from 'react';
import { Bot, Lock, Plus, Power, Trash2 } from 'lucide-react';
import { getUnlockedProducts, PRODUCT_MAP, STORE_IDS, STORES_META } from '../engine/catalog';
import { getEffectiveUnitCost } from '../engine/gameEngine';
import { AutomationRule, GameState, ProductId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface AutomationPanelProps {
  state: GameState;
  activeStoreId: StoreId;
  onUpsertRule: (rule: Omit<AutomationRule, 'id'>) => void;
  onToggleRule: (ruleId: string) => void;
  onDeleteRule: (ruleId: string) => void;
}

export function AutomationPanel({
  state,
  activeStoreId,
  onUpsertRule,
  onToggleRule,
  onDeleteRule,
}: AutomationPanelProps) {
  const [storeId, setStoreId] = useState<StoreId>(activeStoreId);
  const [productId, setProductId] = useState<ProductId>('ration');
  const [threshold, setThreshold] = useState(4);
  const [orderQty, setOrderQty] = useState(10);

  if (state.stage === 'stall') {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-8 text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-xl bg-zinc-800 flex items-center justify-center text-amber-400">
          <Lock className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-zinc-100">
          Автоматизация откроется на этапе «Магазин сектора»
        </h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
          На этапе полевого ларька закупки выполняются вручную. После перехода на Этап 2 вы сможете настраивать правила автозаказа при снижении остатков ниже заданного порога.
        </p>
      </div>
    );
  }

  const unlockedStores = STORE_IDS.filter((id) => state.stores[id].unlocked);
  const unlockedProducts = getUnlockedProducts(state.stage);
  const effectiveStoreId = state.stores[storeId]?.unlocked ? storeId : activeStoreId;
  const autoHistory = [...state.ledger]
    .reverse()
    .filter((e) => e.type === 'auto_supply' || (e.type === 'rejected_supply' && e.isAuto))
    .slice(0, 10);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-5">
      <div>
        <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
          <Bot className="w-5 h-5 text-amber-400" />
          Правила автоматической закупки
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          После каждой продажи или попытки покупки при нехватке товара система проверяет остаток. Если остаток &le; порога и в кассе хватает денег — создаётся автозаказ.
        </p>
      </div>

      {/* Форма создания/обновления правила */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onUpsertRule({
            storeId: effectiveStoreId,
            productId,
            enabled: true,
            threshold: Math.max(0, threshold),
            orderQty: Math.max(1, orderQty),
          });
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 text-xs items-end"
      >
        <div>
          <label className="block text-zinc-400 mb-1">Магазин</label>
          <select
            value={effectiveStoreId}
            onChange={(e) => setStoreId(e.target.value as StoreId)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          >
            {unlockedStores.map((id) => (
              <option key={id} value={id}>
                {STORES_META[id].name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Товар</label>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value as ProductId)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          >
            {unlockedProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Порог остатка (&le;)</label>
          <input
            type="number"
            min={0}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          />
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Заказать (шт.)</label>
          <input
            type="number"
            min={1}
            value={orderQty}
            onChange={(e) => setOrderQty(Number(e.target.value))}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Сохранить правило
        </button>
      </form>

      {/* Список правил */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Настроенные правила ({state.automationRules.length})
        </h4>
        {state.automationRules.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-4 text-center text-xs text-zinc-500">
            Правил пока нет. Создайте первое правило выше, например: «Тормозок, порог &le; 4, заказать 10 шт.».
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {state.automationRules.map((rule) => {
              const product = PRODUCT_MAP[rule.productId];
              const store = state.stores[rule.storeId];
              const currentStock = store.inventory[rule.productId];
              const estCost = getEffectiveUnitCost(state, rule.productId) * rule.orderQty;
              const triggeredCount = state.ledger.filter(
                (e) => e.automationRuleId === rule.id && e.type === 'auto_supply'
              ).length;

              return (
                <div
                  key={rule.id}
                  className={`rounded-xl border p-3 text-xs flex items-center justify-between gap-3 ${
                    rule.enabled
                      ? 'border-amber-500/30 bg-amber-500/5'
                      : 'border-zinc-800 bg-zinc-950/60 opacity-70'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-bold text-zinc-100">
                      {store.name} · {product.name}
                    </div>
                    <div className="text-zinc-300">
                      Если остаток &le; <strong>{rule.threshold}</strong> → заказать{' '}
                      <strong>{rule.orderQty} шт.</strong> (~{formatRub(estCost)})
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Сейчас на полке: <strong>{currentStock} шт.</strong> · Сработало раз:{' '}
                      <strong className="text-amber-300">{triggeredCount}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleRule(rule.id)}
                      title={rule.enabled ? 'Выключить' : 'Включить'}
                      className={`p-2 rounded-lg border cursor-pointer ${
                        rule.enabled
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRule(rule.id)}
                      title="Удалить правило"
                      className="p-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-rose-500/15 hover:text-rose-300 text-zinc-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Лог срабатываний автоматизации */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Последние срабатывания автоматизации
        </h4>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 divide-y divide-zinc-800/70 text-xs">
          {autoHistory.length === 0 ? (
            <div className="p-4 text-zinc-500 text-center">
              Срабатываний пока не зафиксировано.
            </div>
          ) : (
            autoHistory.map((entry) => (
              <div key={entry.id} className="p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className={`font-semibold ${
                      entry.type === 'auto_supply' ? 'text-amber-300' : 'text-rose-400'
                    }`}
                  >
                    {entry.type === 'auto_supply' ? 'Автопоставка' : 'Отказ автозаказа'}
                  </span>{' '}
                  <span className="text-zinc-300">
                    ({STORES_META[entry.storeId].name}, День {entry.day}): {entry.note}
                  </span>
                </div>
                <span className="text-zinc-400 font-mono">
                  {entry.type === 'auto_supply' ? `-${formatRub(entry.totalAmount)}` : '0 ₽'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
EOF

cat << 'EOF' > src/components/AdaptationPanel.tsx
import { Brain, RotateCcw, TrendingDown, TrendingUp } from 'lucide-react';
import { getUnlockedProducts, PRODUCT_MAP, STORES_META } from '../engine/catalog';
import { GameState, StoreId } from '../engine/types';

interface AdaptationPanelProps {
  state: GameState;
  activeStoreId: StoreId;
  onResetAdaptation: () => void;
}

export function AdaptationPanel({
  state,
  activeStoreId,
  onResetAdaptation,
}: AdaptationPanelProps) {
  const store = state.stores[activeStoreId];
  const unlockedProducts = getUnlockedProducts(state.stage);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
            <Brain className="w-5 h-5 text-amber-400" />
            Инспектор адаптации по накопленным данным
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Параметры обучаются на прошлых событиях и влияют только на будущие заказы и поток покупателей. Проведённые операции в журнале не переписываются.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetAdaptation}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-semibold cursor-pointer self-start"
        >
          <RotateCcw className="w-4 h-4" />
          Сбросить адаптацию
        </button>
      </div>

      {/* Пояснение механики */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-1.5">
          <div className="font-bold text-emerald-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            1. Адаптация спроса покупателей (точка + товар)
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Начальное значение: <strong className="text-zinc-200">100%</strong> (диапазон 50%–160%). Серия из{' '}
            <strong className="text-emerald-300">3 успешных продаж подряд</strong> повышает спрос на{' '}
            <strong className="text-emerald-300">+5%</strong>. Отказ покупателю при пустой полке снижает спрос на{' '}
            <strong className="text-rose-400">-8%</strong>.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-1.5">
          <div className="font-bold text-sky-300 flex items-center gap-1.5">
            <TrendingDown className="w-4 h-4" />
            2. Лояльность поставщика (скидка на закупку)
          </div>
          <p className="text-zinc-400 leading-relaxed">
            Начальное значение: <strong className="text-zinc-200">0%</strong> (максимум 15%). Каждые{' '}
            <strong className="text-sky-300">20 закупленных единиц</strong> товара открывают дополнительную скидку{' '}
            <strong className="text-sky-300">+3%</strong> на будущие закупки этой позиции.
          </p>
        </div>
      </div>

      {/* Текущие коэффициенты */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950/60">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400">
              <th className="p-2.5">Товар ({store.name})</th>
              <th className="p-2.5 text-center">Текущий спрос</th>
              <th className="p-2.5 text-center">Серия продаж</th>
              <th className="p-2.5 text-center">Закуплено всего</th>
              <th className="p-2.5 text-center">Скидка поставщика</th>
            </tr>
          </thead>
          <tbody>
            {unlockedProducts.map((p) => {
              const demand = state.adaptation.demandPercent[activeStoreId][p.id];
              const streak = state.adaptation.successStreak[activeStoreId][p.id];
              const purchased = state.adaptation.purchasedUnits[p.id];
              const discount = state.adaptation.supplierDiscountPct[p.id];
              return (
                <tr key={p.id} className="border-b border-zinc-800/60 last:border-b-0">
                  <td className="p-2.5 font-semibold text-zinc-200">{p.name}</td>
                  <td className="p-2.5 text-center">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        demand > 100
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : demand < 100
                          ? 'bg-rose-500/15 text-rose-300'
                          : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {demand}%
                    </span>
                  </td>
                  <td className="p-2.5 text-center text-zinc-400">{streak} / 3</td>
                  <td className="p-2.5 text-center text-zinc-300">{purchased} ед.</td>
                  <td className="p-2.5 text-center">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        discount > 0
                          ? 'bg-sky-500/15 text-sky-300'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {discount}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Лог изменений */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Какие данные изменили поведение ({state.adaptation.logs.length})
        </h4>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 divide-y divide-zinc-800/70 max-h-60 overflow-y-auto text-xs">
          {state.adaptation.logs.length === 0 ? (
            <div className="p-4 text-center text-zinc-500">
              Коэффициенты находятся на стартовых значениях (100% спрос, 0% скидка).
            </div>
          ) : (
            state.adaptation.logs.slice(0, 25).map((log) => (
              <div key={log.id} className="p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="text-zinc-200">
                    <span className="font-semibold text-amber-300">
                      {log.metric === 'demand' ? 'Спрос' : 'Скидка'}
                    </span>{' '}
                    · {PRODUCT_MAP[log.productId].name}
                    {log.storeId ? ` (${STORES_META[log.storeId].name})` : ''}
                  </div>
                  <div className="text-zinc-400">{log.reason}</div>
                </div>
                <div className="font-mono font-bold text-zinc-100 shrink-0">
                  {log.oldValue}% →{' '}
                  <span className={log.newValue > log.oldValue ? 'text-emerald-400' : 'text-rose-400'}>
                    {log.newValue}%
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
EOF

cat << 'EOF' > src/App.tsx
import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Brain,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Lock,
  Package,
  Pickaxe,
  RotateCcw,
  Store,
  Wallet,
} from 'lucide-react';
import { AdaptationPanel } from './components/AdaptationPanel';
import { AutomationPanel } from './components/AutomationPanel';
import { formatRub } from './components/format';
import { InventoryPanel } from './components/InventoryPanel';
import { LedgerPanel } from './components/LedgerPanel';
import { ReconciliationModal, WithdrawModal } from './components/Modals';
import { ProgressionCard } from './components/ProgressionCard';
import { StoreScene } from './components/StoreScene';
import { STAGES, STORE_IDS } from './engine/catalog';
import {
  buySupply,
  deleteAutomationRule,
  pickWeightedProduct,
  resetAdaptation,
  sellToCustomer,
  setProductPrice,
  simulateCustomerWave,
  simulateDays,
  toggleAutomationRule,
  upgradeStage,
  upsertAutomationRule,
  withdrawToOwner,
} from './engine/gameEngine';
import { reconcileLedger } from './engine/reconcile';
import { clearSavedGameState, loadGameState, saveGameState } from './engine/storage';
import { GameState, ProductId, StoreId } from './engine/types';

type ActiveTab = 'inventory' | 'ledger' | 'automation' | 'adaptation';

export default function App() {
  const [state, setState] = useState<GameState>(() => loadGameState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('inventory');
  const [banner, setBanner] = useState<{ ok: boolean; text: string } | null>(null);
  const [showReconcileModal, setShowReconcileModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [confirmResetGame, setConfirmResetGame] = useState(false);

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  const report = useMemo(() => reconcileLedger(state), [state]);
  const activeStore = state.stores[state.activeStoreId];
  const stageConfig = STAGES[state.stage];

  const notify = (ok: boolean, text: string) => {
    setBanner({ ok, text });
  };

  const handleSelectStore = (storeId: StoreId) => {
    if (!state.stores[storeId].unlocked) return;
    setState((prev) => ({ ...prev, activeStoreId: storeId }));
  };

  const handleBuy = (storeId: StoreId, productId: ProductId, qty: number) => {
    const res = buySupply(state, storeId, productId, qty);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleSell = (storeId: StoreId, productId: ProductId) => {
    const res = sellToCustomer(state, storeId, productId, 1);
    setState(res.state);
    if (res.autoTriggered) {
      notify(res.ok, `${res.message} · Сработал автозаказ поставщику!`);
    } else if (res.autoRejected) {
      notify(false, `${res.message} · Автозаказ отклонён из-за нехватки денег в кассе.`);
    } else {
      notify(res.ok, res.message);
    }
  };

  const handleServeOneCustomer = () => {
    const productId = pickWeightedProduct(state, state.activeStoreId);
    handleSell(state.activeStoreId, productId);
  };

  const handleSimulateDays = (days: number) => {
    const { state: next, summary } = simulateDays(state, days);
    setState(next);
    notify(
      true,
      `Прошло дней: +${summary.daysSimulated}. Продаж: ${summary.salesCount}, отказов (нет товара): ${summary.rejectedSalesCount}, автозаказов: ${summary.autoOrdersTriggered}, выручка: +${formatRub(summary.revenueGenerated)}.`
    );
  };

  const handleSimulateWave = (count: number) => {
    const { state: next, summary } = simulateCustomerWave(state, count);
    setState(next);
    notify(
      true,
      `Волна из ${summary.customersServed} покупателей: продаж ${summary.salesCount}, отказов ${summary.rejectedSalesCount}, автозаказов ${summary.autoOrdersTriggered}.`
    );
  };

  const handlePriceChange = (storeId: StoreId, productId: ProductId, price: number) => {
    const res = setProductPrice(state, storeId, productId, price);
    setState(res.state);
  };

  const handleWithdraw = (storeId: StoreId, amount: number) => {
    const res = withdrawToOwner(state, storeId, amount);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleUpgrade = () => {
    const res = upgradeStage(state);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleResetGame = () => {
    if (!confirmResetGame) {
      setConfirmResetGame(true);
      setTimeout(() => setConfirmResetGame(false), 3500);
      return;
    }
    const fresh = clearSavedGameState();
    setState(fresh);
    setConfirmResetGame(false);
    setBanner({ ok: true, text: 'Прогресс игры полностью сброшен к началу.' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-12">
      {/* Верхняя панель управления и ключевые метрики */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Pickaxe className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold tracking-tight">
                    Терминал снабжения
                  </h1>
                  <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-amber-500 text-zinc-950">
                    {stageConfig.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-zinc-800 text-zinc-300 border border-zinc-700">
                    День {state.day}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 hidden sm:block">{stageConfig.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowWithdrawModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-violet-200 text-xs font-semibold cursor-pointer"
              >
                <Wallet className="w-3.5 h-3.5 text-violet-400" />
                Забрать прибыль себе
              </button>

              <button
                type="button"
                onClick={() => setShowReconcileModal(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  report.isBalanced
                    ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/35 text-emerald-300'
                    : 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                Сверка: {report.isBalanced ? 'OK' : 'Ошибка'}
              </button>

              <button
                type="button"
                onClick={handleResetGame}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  confirmResetGame
                    ? 'bg-rose-600 border-rose-500 text-white'
                    : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-300'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {confirmResetGame ? 'Нажмите ещё раз для сброса' : 'Новая игра'}
              </button>
            </div>
          </div>

          {/* KPI полоса */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Касса ({activeStore.name})</div>
              <div className="text-sm font-bold text-emerald-400">{formatRub(activeStore.cash)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Касса всей сети</div>
              <div className="text-sm font-bold text-zinc-100">
                {formatRub(report.totals.totalNetworkCash)}
              </div>
            </div>

            <div className="rounded-lg border border-violet-500/30 bg-violet-950/20 px-3 py-2">
              <div className="text-violet-300">Личный капитал игрока</div>
              <div className="text-sm font-bold text-violet-200">{formatRub(state.ownerCapital)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Выручка (продажи)</div>
              <div className="text-sm font-bold text-emerald-300">{formatRub(report.totals.revenue)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Расходы на закупки</div>
              <div className="text-sm font-bold text-sky-300">
                {formatRub(report.totals.supplyExpenses)}
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Операц. прибыль</div>
              <div
                className={`text-sm font-bold ${
                  report.totals.operatingProfit >= 0 ? 'text-amber-300' : 'text-rose-400'
                }`}
              >
                {formatRub(report.totals.operatingProfit)}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-5 space-y-5">
        {/* Уведомление о последнем действии */}
        {banner && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-xs font-medium flex items-center justify-between gap-3 ${
              banner.ok
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {banner.ok ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{banner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
            >
              Скрыть
            </button>
          </div>
        )}

        {/* Переключатель филиалов */}
        <div className="flex flex-wrap items-center gap-2">
          {STORE_IDS.map((id) => {
            const store = state.stores[id];
            const isActive = state.activeStoreId === id;
            return (
              <button
                key={id}
                type="button"
                disabled={!store.unlocked}
                onClick={() => handleSelectStore(id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                  !store.unlocked
                    ? 'border-zinc-800/80 bg-zinc-900/30 text-zinc-500 cursor-not-allowed'
                    : isActive
                    ? 'border-amber-500 bg-amber-500/15 text-amber-200 cursor-pointer'
                    : 'border-zinc-800 bg-zinc-900/70 hover:bg-zinc-800 text-zinc-300 cursor-pointer'
                }`}
              >
                {store.unlocked ? (
                  id === 'stvol-1' ? (
                    <Store className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Building2 className="w-4 h-4 text-sky-400" />
                  )
                ) : (
                  <Lock className="w-3.5 h-3.5 text-zinc-600" />
                )}
                <span>{store.name}</span>
                {store.unlocked ? (
                  <span className="text-emerald-400">{formatRub(store.cash)}</span>
                ) : (
                  <span className="text-[11px] text-zinc-600">Этап 3</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Игровая сцена */}
        <StoreScene
          state={state}
          activeStoreId={state.activeStoreId}
          onQuickBuy={(productId, qty) => handleBuy(state.activeStoreId, productId, qty)}
          onQuickSell={(productId) => handleSell(state.activeStoreId, productId)}
          onServeOneCustomer={handleServeOneCustomer}
          onSimulateDays={handleSimulateDays}
          onSimulateWave={handleSimulateWave}
        />

        {/* Панель прогресса этапов */}
        <ProgressionCard state={state} onUpgrade={handleUpgrade} />

        {/* Навигация по рабочим разделам */}
        <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-2">
          {(
            [
              { id: 'inventory', label: 'Склад и цены', icon: Package },
              {
                id: 'ledger',
                label: `Журнал операций (${state.ledger.length})`,
                icon: ClipboardList,
              },
              {
                id: 'automation',
                label: `Автоматизация (${state.automationRules.filter((r) => r.enabled).length})`,
                icon: Bot,
              },
              {
                id: 'adaptation',
                label: `Адаптация (${state.adaptation.logs.length})`,
                icon: Brain,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-zinc-950'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Активный раздел */}
        {activeTab === 'inventory' && (
          <InventoryPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onBuy={handleBuy}
            onSell={handleSell}
            onPriceChange={handlePriceChange}
          />
        )}

        {activeTab === 'ledger' && (
          <LedgerPanel
            state={state}
            report={report}
            onOpenReconciliation={() => setShowReconcileModal(true)}
          />
        )}

        {activeTab === 'automation' && (
          <AutomationPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onUpsertRule={(rule) => {
              setState((prev) => upsertAutomationRule(prev, rule));
              notify(true, 'Правило автозаказа сохранено.');
            }}
            onToggleRule={(id) => setState((prev) => toggleAutomationRule(prev, id))}
            onDeleteRule={(id) => setState((prev) => deleteAutomationRule(prev, id))}
          />
        )}

        {activeTab === 'adaptation' && (
          <AdaptationPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onResetAdaptation={() => {
              setState((prev) => resetAdaptation(prev));
              notify(
                true,
                'Параметры адаптации сброшены (100% спрос, 0% скидка). Деньги, остатки и журнал не изменены.'
              );
            }}
          />
        )}
      </main>

      <ReconciliationModal
        open={showReconcileModal}
        onClose={() => setShowReconcileModal(false)}
        report={report}
        state={state}
      />

      <WithdrawModal
        open={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        state={state}
        defaultStoreId={state.activeStoreId}
        onWithdraw={handleWithdraw}
      />
    </div>
  );
}
EOF

npm run test:run && npm run build
```

Если всё соберётся без ошибок — можно запустить `npm run dev` и пощупать игру в браузере! А потом перейдём к **Шагу 5: проверке всех сценариев, доводке деталей и написанию исчерпывающего `README.md`**.

# USER

Последний твой ответ странно сгенерировался как-то. Вклинился блок на английском тексте.

Оба блока команд применил (тот, что до кучи английского текста и тот, что после)

Результат вывода в консоль:

> supply-terminal@1.0.0 build
> tsc --noEmit && vite build

src/components/StoreScene.tsx:13:31 - error TS6133: 'PRODUCT_MAP' is declared but its value is never read.

13 import { getUnlockedProducts, PRODUCT_MAP, STAGES } from '../engine/catalog';
                                 ~~~~~~~~~~~


Found 1 error in src/components/StoreScene.tsx:13

----------------------------------------------------------------

Есть вероятность, что ответ в целом некорректный был, галючный и стоит всё переделать

# ASSISTANT

Извиняюсь за сбой — часть моих внутренних заметок на английском случайно просочилась в ответ между двумя блоками.

Но сам код из обоих блоков абсолютно рабочий и не «галлюцинированный»: строгий компилятор TypeScript проверил все 10 новых файлов и нашёл **ровно одну** мелочь — неиспользуемый импорт `PRODUCT_MAP` в `StoreScene.tsx`. Все остальные компоненты и `App.tsx` полностью валидны.

Уберём лишний импорт из `src/components/StoreScene.tsx` и заодно поправим одну мелкую UX-деталь: сделаем так, чтобы при открытии окна «Забрать прибыль себе» (`WithdrawModal`) в `src/App.tsx` всегда подхватывался текущий выбранный филиал.

Выполни этот небольшой блок:

```bash
sed -i 's/getUnlockedProducts, PRODUCT_MAP, STAGES/getUnlockedProducts, STAGES/' src/components/StoreScene.tsx

sed -i 's/<WithdrawModal/{showWithdrawModal \&\& <WithdrawModal/' src/App.tsx
sed -i 's/onWithdraw={handleWithdraw}/onWithdraw={handleWithdraw}/' src/App.tsx
```

А чтобы не рисковать с `sed` для закрывающего тега в `App.tsx`, давай просто убедимся на `StoreScene.tsx` + запустим тесты и сборку (а `WithdrawModal` при желании поправим точечно, хотя он и так корректно работает через выпадающий список филиалов):

```bash
sed -i 's/getUnlockedProducts, PRODUCT_MAP, STAGES/getUnlockedProducts, STAGES/' src/components/StoreScene.tsx
npm run test:run && npm run build
```

После этого запусти дев-сервер:

```bash
npm run dev
```

Открой ссылку (обычно `http://localhost:5173`) в браузере, покликай закупки, продажи, симуляцию дней, проверь этапы развития, автозаказ, адаптацию и сверку итогов. Напиши, как выглядит и ощущается вживую — если что-то захочется подкрутить по UX или логике, сразу поправим, а затем завершим **Шагом 5 (написание подробного `README.md` и финальный чеклист для сдачи)**.

# USER

Запуску помешало небольшое расхождение по количеству закрывающих скобов к App.tsx

> supply-terminal@1.0.0 build
> tsc --noEmit && vite build

src/App.tsx:434:5 - error TS1005: '}' expected.

434     </div>
        ~~


Found 1 error in src/App.tsx:434

# ASSISTANT

Да, это из-за незакрытой фигурной скобки после первой команды `sed` — прошу прощения! Чтобы не гадать со строками, просто перезапишем `src/App.tsx` целиком (уже с корректным `{showWithdrawModal && <WithdrawModal ... />}`) и сразу запустим тесты и сборку:

```bash
cat << 'EOF' > src/App.tsx
import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Brain,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Lock,
  Package,
  Pickaxe,
  RotateCcw,
  Store,
  Wallet,
} from 'lucide-react';
import { AdaptationPanel } from './components/AdaptationPanel';
import { AutomationPanel } from './components/AutomationPanel';
import { formatRub } from './components/format';
import { InventoryPanel } from './components/InventoryPanel';
import { LedgerPanel } from './components/LedgerPanel';
import { ReconciliationModal, WithdrawModal } from './components/Modals';
import { ProgressionCard } from './components/ProgressionCard';
import { StoreScene } from './components/StoreScene';
import { STAGES, STORE_IDS } from './engine/catalog';
import {
  buySupply,
  deleteAutomationRule,
  pickWeightedProduct,
  resetAdaptation,
  sellToCustomer,
  setProductPrice,
  simulateCustomerWave,
  simulateDays,
  toggleAutomationRule,
  upgradeStage,
  upsertAutomationRule,
  withdrawToOwner,
} from './engine/gameEngine';
import { reconcileLedger } from './engine/reconcile';
import { clearSavedGameState, loadGameState, saveGameState } from './engine/storage';
import { GameState, ProductId, StoreId } from './engine/types';

type ActiveTab = 'inventory' | 'ledger' | 'automation' | 'adaptation';

export default function App() {
  const [state, setState] = useState<GameState>(() => loadGameState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('inventory');
  const [banner, setBanner] = useState<{ ok: boolean; text: string } | null>(null);
  const [showReconcileModal, setShowReconcileModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [confirmResetGame, setConfirmResetGame] = useState(false);

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  const report = useMemo(() => reconcileLedger(state), [state]);
  const activeStore = state.stores[state.activeStoreId];
  const stageConfig = STAGES[state.stage];

  const notify = (ok: boolean, text: string) => {
    setBanner({ ok, text });
  };

  const handleSelectStore = (storeId: StoreId) => {
    if (!state.stores[storeId].unlocked) return;
    setState((prev) => ({ ...prev, activeStoreId: storeId }));
  };

  const handleBuy = (storeId: StoreId, productId: ProductId, qty: number) => {
    const res = buySupply(state, storeId, productId, qty);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleSell = (storeId: StoreId, productId: ProductId) => {
    const res = sellToCustomer(state, storeId, productId, 1);
    setState(res.state);
    if (res.autoTriggered) {
      notify(res.ok, `${res.message} · Сработал автозаказ поставщику!`);
    } else if (res.autoRejected) {
      notify(false, `${res.message} · Автозаказ отклонён из-за нехватки денег в кассе.`);
    } else {
      notify(res.ok, res.message);
    }
  };

  const handleServeOneCustomer = () => {
    const productId = pickWeightedProduct(state, state.activeStoreId);
    handleSell(state.activeStoreId, productId);
  };

  const handleSimulateDays = (days: number) => {
    const { state: next, summary } = simulateDays(state, days);
    setState(next);
    notify(
      true,
      `Прошло дней: +${summary.daysSimulated}. Продаж: ${summary.salesCount}, отказов (нет товара): ${summary.rejectedSalesCount}, автозаказов: ${summary.autoOrdersTriggered}, выручка: +${formatRub(summary.revenueGenerated)}.`
    );
  };

  const handleSimulateWave = (count: number) => {
    const { state: next, summary } = simulateCustomerWave(state, count);
    setState(next);
    notify(
      true,
      `Волна из ${summary.customersServed} покупателей: продаж ${summary.salesCount}, отказов ${summary.rejectedSalesCount}, автозаказов ${summary.autoOrdersTriggered}.`
    );
  };

  const handlePriceChange = (storeId: StoreId, productId: ProductId, price: number) => {
    const res = setProductPrice(state, storeId, productId, price);
    setState(res.state);
  };

  const handleWithdraw = (storeId: StoreId, amount: number) => {
    const res = withdrawToOwner(state, storeId, amount);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleUpgrade = () => {
    const res = upgradeStage(state);
    setState(res.state);
    notify(res.ok, res.message);
  };

  const handleResetGame = () => {
    if (!confirmResetGame) {
      setConfirmResetGame(true);
      setTimeout(() => setConfirmResetGame(false), 3500);
      return;
    }
    const fresh = clearSavedGameState();
    setState(fresh);
    setConfirmResetGame(false);
    setBanner({ ok: true, text: 'Прогресс игры полностью сброшен к началу.' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-12">
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Pickaxe className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold tracking-tight">
                    Терминал снабжения
                  </h1>
                  <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-amber-500 text-zinc-950">
                    {stageConfig.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-zinc-800 text-zinc-300 border border-zinc-700">
                    День {state.day}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 hidden sm:block">{stageConfig.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowWithdrawModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-violet-200 text-xs font-semibold cursor-pointer"
              >
                <Wallet className="w-3.5 h-3.5 text-violet-400" />
                Забрать прибыль себе
              </button>

              <button
                type="button"
                onClick={() => setShowReconcileModal(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  report.isBalanced
                    ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/35 text-emerald-300'
                    : 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                Сверка: {report.isBalanced ? 'OK' : 'Ошибка'}
              </button>

              <button
                type="button"
                onClick={handleResetGame}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  confirmResetGame
                    ? 'bg-rose-600 border-rose-500 text-white'
                    : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-300'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {confirmResetGame ? 'Нажмите ещё раз для сброса' : 'Новая игра'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Касса ({activeStore.name})</div>
              <div className="text-sm font-bold text-emerald-400">{formatRub(activeStore.cash)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Касса всей сети</div>
              <div className="text-sm font-bold text-zinc-100">
                {formatRub(report.totals.totalNetworkCash)}
              </div>
            </div>

            <div className="rounded-lg border border-violet-500/30 bg-violet-950/20 px-3 py-2">
              <div className="text-violet-300">Личный капитал игрока</div>
              <div className="text-sm font-bold text-violet-200">{formatRub(state.ownerCapital)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Выручка (продажи)</div>
              <div className="text-sm font-bold text-emerald-300">{formatRub(report.totals.revenue)}</div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Расходы на закупки</div>
              <div className="text-sm font-bold text-sky-300">
                {formatRub(report.totals.supplyExpenses)}
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
              <div className="text-zinc-400">Операц. прибыль</div>
              <div
                className={`text-sm font-bold ${
                  report.totals.operatingProfit >= 0 ? 'text-amber-300' : 'text-rose-400'
                }`}
              >
                {formatRub(report.totals.operatingProfit)}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-5 space-y-5">
        {banner && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-xs font-medium flex items-center justify-between gap-3 ${
              banner.ok
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {banner.ok ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{banner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
            >
              Скрыть
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {STORE_IDS.map((id) => {
            const store = state.stores[id];
            const isActive = state.activeStoreId === id;
            return (
              <button
                key={id}
                type="button"
                disabled={!store.unlocked}
                onClick={() => handleSelectStore(id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                  !store.unlocked
                    ? 'border-zinc-800/80 bg-zinc-900/30 text-zinc-500 cursor-not-allowed'
                    : isActive
                    ? 'border-amber-500 bg-amber-500/15 text-amber-200 cursor-pointer'
                    : 'border-zinc-800 bg-zinc-900/70 hover:bg-zinc-800 text-zinc-300 cursor-pointer'
                }`}
              >
                {store.unlocked ? (
                  id === 'stvol-1' ? (
                    <Store className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Building2 className="w-4 h-4 text-sky-400" />
                  )
                ) : (
                  <Lock className="w-3.5 h-3.5 text-zinc-600" />
                )}
                <span>{store.name}</span>
                {store.unlocked ? (
                  <span className="text-emerald-400">{formatRub(store.cash)}</span>
                ) : (
                  <span className="text-[11px] text-zinc-600">Этап 3</span>
                )}
              </button>
            );
          })}
        </div>

        <StoreScene
          state={state}
          activeStoreId={state.activeStoreId}
          onQuickBuy={(productId, qty) => handleBuy(state.activeStoreId, productId, qty)}
          onQuickSell={(productId) => handleSell(state.activeStoreId, productId)}
          onServeOneCustomer={handleServeOneCustomer}
          onSimulateDays={handleSimulateDays}
          onSimulateWave={handleSimulateWave}
        />

        <ProgressionCard state={state} onUpgrade={handleUpgrade} />

        <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-2">
          {(
            [
              { id: 'inventory', label: 'Склад и цены', icon: Package },
              {
                id: 'ledger',
                label: `Журнал операций (${state.ledger.length})`,
                icon: ClipboardList,
              },
              {
                id: 'automation',
                label: `Автоматизация (${state.automationRules.filter((r) => r.enabled).length})`,
                icon: Bot,
              },
              {
                id: 'adaptation',
                label: `Адаптация (${state.adaptation.logs.length})`,
                icon: Brain,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-zinc-950'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'inventory' && (
          <InventoryPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onBuy={handleBuy}
            onSell={handleSell}
            onPriceChange={handlePriceChange}
          />
        )}

        {activeTab === 'ledger' && (
          <LedgerPanel
            state={state}
            report={report}
            onOpenReconciliation={() => setShowReconcileModal(true)}
          />
        )}

        {activeTab === 'automation' && (
          <AutomationPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onUpsertRule={(rule) => {
              setState((prev) => upsertAutomationRule(prev, rule));
              notify(true, 'Правило автозаказа сохранено.');
            }}
            onToggleRule={(id) => setState((prev) => toggleAutomationRule(prev, id))}
            onDeleteRule={(id) => setState((prev) => deleteAutomationRule(prev, id))}
          />
        )}

        {activeTab === 'adaptation' && (
          <AdaptationPanel
            state={state}
            activeStoreId={state.activeStoreId}
            onResetAdaptation={() => {
              setState((prev) => resetAdaptation(prev));
              notify(
                true,
                'Параметры адаптации сброшены (100% спрос, 0% скидка). Деньги, остатки и журнал не изменены.'
              );
            }}
          />
        )}
      </main>

      <ReconciliationModal
        open={showReconcileModal}
        onClose={() => setShowReconcileModal(false)}
        report={report}
        state={state}
      />

      {showWithdrawModal && (
        <WithdrawModal
          open={showWithdrawModal}
          onClose={() => setShowWithdrawModal(false)}
          state={state}
          defaultStoreId={state.activeStoreId}
          onWithdraw={handleWithdraw}
        />
      )}
    </div>
  );
}
EOF

npm run test:run && npm run build
```

Теперь можно запускать `npm run dev` и смотреть приложение в браузере! Как посмотришь — скажи, всё ли нравится или хочется что-то улучшить, и перейдём к финальному **Шагу 5 (`README.md` + чеклист для сдачи)**.

# USER

Ну, игрой, конечно, это сложно назвать, скорее некое подобие кликера с циферками, но мы же не то чтобы претендуем на релиз в стиме и подобное?

По адаптиву порядок, по визуалу в целом тоже, но тут нужно будет сверяться с жётскими требованиями и тем, что реализовано по факту

Давай прямо сейчас по нему пробежимся, наверное

# ASSISTANT

Да, визуально получилось очень аккуратно и читаемо! И скриншот сразу помог поймать одну реальную нестыковку в сцене — давай прямо сейчас сверимся по каждому жёсткому требованию ТЗ и сразу закроем найденные мелочи.

---

### Сверка реализации с требованиями ТЗ

| Требование из ТЗ | Что сделано по факту | Статус / Замечание |
|---|---|---|
| Товары, деньги магазина, покупатели, закупки и продажи | 8 товаров (постепенное открытие), касса у каждого филиала, ручные и симулированные покупатели, закупки и продажи | **Готово** |
| Развитие: ларёк → магазин → торговая сеть, условия перехода и новые возможности | Этап 1 (`Полевой ларёк`) → Этап 2 (`Магазин сектора`: ≥10 операций, ≥2500 ₽, 1000 ₽) → Этап 3 (`Торговая сеть`: ≥30 операций, ≥12000 ₽, 4500 ₽). Открываются автозаказ, новые товары, ёмкость и 2 филиала | **Готово** |
| Хранить количество и цены товаров, историю операций по каждому магазину | `store.inventory`, `store.prices` (редактируются по каждой точке) и единый `ledger` с `storeId` | **Готово** |
| Выручка, расходы, остатки, деньги; игрок может забирать часть денег себе | Верхняя KPI-панель + модалка «Забрать прибыль себе» (`ownerCapital` строго отделён от кассы) | **Готово** |
| Таблицы с поиском и фильтрацией товаров и операций; сверка итогов | `InventoryPanel` (поиск, категория, остаток, филиалы), `LedgerPanel` (поиск, магазин, товар, тип, пагинация), `ReconciliationModal` (сверка кассы, остатков и формул) | **Готово** |
| Генерация большого потока операций | `+1 игровой день`, `+5 дней`, `+30 покупателей` | **Готово** |
| Правило автоматизации и показ, когда оно сработало и что изменило | Вкладка «Автоматизация»: настройка порога и объёма, счётчик срабатываний, лог автозаказов, бейдж `АВТО` на витрине и в журнале | **Готово** *(стоит синхронизировать селект филиала при переключении вкладки)* |
| Поставка (+запас, -деньги), продажа (-запас, +деньги), запрет продажи при 0, объяснение нехватки денег | Все расчёты целыми числами, при 0 — `rejected_sale`, при нехватке денег — `rejected_supply` с причиной, касса в минус не уходит | **Готово** *(добавим явную подсказку про нехватку денег прямо над таблицей закупок)* |
| Адаптация по данным, не меняет прошлое, сохранение и сброс | Спрос (50–160%) от серий продаж и отказов + скидка поставщика (0–15%) от объёма закупок. Влияет только на будущее, сохраняется в `localStorage`, есть кнопка сброса | **Готово** |
| Сохранение прогресса после перезапуска | Автосохранение в `localStorage` (`supply_terminal_save_v1`) | **Готово** |
| Объяснить, какие расходы входят в итог и как считается результат | Подробно расписано в модалке «Сверка итогов» (Выручка, Закупки, Вложения в развитие, Операционная прибыль, Чистый результат, Вывод владельцу отдельно) | **Готово** |
| Игровой интерфейс (магазин, покупатели, адаптив) | Динамическая SVG-схема по этапам, витрина, зона разгрузки, лента покупателей | **Найден баг на скриншоте!** |

---

### Что нашёл на твоём скриншоте
Посмотри на правую колонку «Поток покупателей (Ствол №1)» и левую «Зона разгрузки поставщика»:
1. Наверху **День 20**, а в ленте покупателей показаны события за **День 7**, а в зоне разгрузки написано «Рампа свободна» (хотя закуплено на 78 485 ₽).
2. Причина: массив `recentEvents` в ядре обрезался до **16 событий на всю сеть**, поэтому при симуляции или переключении филиалов события нужного магазина вытеснялись и устаревали.
3. **Решение:** читать последние события для «Зоны разгрузки» и «Потока покупателей» напрямую из **единого журнала операций `state.ledger`** с фильтром по `activeStoreId`. Тогда на сцене всегда будут самые свежие реальные операции именно выбранного филиала, и она никогда не разойдётся с журналом!

Заодно поправим ещё две мелочи:
- В `AutomationPanel.tsx` синхронизируем выбранный филиал в форме создания правила при переключении магазина в шапке.
- В `InventoryPanel.tsx` добавим короткое пояснение, что при нехватке денег в кассе заказ отклоняется без ухода баланса в минус.

Примени этот блок обновлений и проверь сборку с тестами:

```bash
cat << 'EOF' > src/components/StoreScene.tsx
import {
  Bot,
  CalendarPlus,
  FastForward,
  HardHat,
  PackagePlus,
  ShoppingBag,
  Truck,
  UserCheck,
  UserX,
  Users,
} from 'lucide-react';
import { getUnlockedProducts, STAGES } from '../engine/catalog';
import { getEffectiveUnitCost, getMaxStockForStage } from '../engine/gameEngine';
import { GameState, ProductId, StageId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface StoreSceneProps {
  state: GameState;
  activeStoreId: StoreId;
  onQuickBuy: (productId: ProductId, qty: number) => void;
  onQuickSell: (productId: ProductId) => void;
  onServeOneCustomer: () => void;
  onSimulateDays: (days: number) => void;
  onSimulateWave: (count: number) => void;
}

function StageIllustration({ stage, hasAutoSupply }: { stage: StageId; hasAutoSupply: boolean }) {
  return (
    <svg
      viewBox="0 0 360 132"
      className="w-full h-32 rounded-lg bg-zinc-950/90 border border-zinc-800/90"
      aria-label={`Схема объекта: ${STAGES[stage].title}`}
    >
      <defs>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#27272a" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="360" height="132" fill="url(#grid)" />
      <line x1="0" y1="112" x2="360" y2="112" stroke="#52525b" strokeWidth="2" />
      <line x1="0" y1="117" x2="360" y2="117" stroke="#3f3f46" strokeWidth="1" strokeDasharray="6 4" />

      <g opacity="0.45">
        <path d="M24 112 L42 26 L58 112" fill="none" stroke="#71717a" strokeWidth="2" />
        <line x1="30" y1="74" x2="52" y2="74" stroke="#71717a" strokeWidth="1.5" />
        <circle cx="42" cy="26" r="8" fill="none" stroke="#f59e0b" strokeWidth="2" />
      </g>

      {stage === 'stall' && (
        <g>
          <rect x="115" y="54" width="128" height="58" rx="4" fill="#27272a" stroke="#71717a" strokeWidth="2" />
          <path d="M108 54 L250 54 L240 42 L118 42 Z" fill="#f59e0b" opacity="0.85" />
          <rect x="132" y="68" width="58" height="24" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="204" y="66" width="24" height="46" rx="2" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
          <text x="161" y="84" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            ЛАРЁК
          </text>
        </g>
      )}

      {stage === 'store' && (
        <g>
          <rect x="86" y="42" width="186" height="70" rx="4" fill="#27272a" stroke="#a1a1aa" strokeWidth="2" />
          <rect x="80" y="34" width="198" height="10" rx="2" fill="#f59e0b" />
          <rect x="100" y="58" width="84" height="30" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="198" y="64" width="56" height="48" rx="2" fill="#18181b" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="252" y1="34" x2="252" y2="14" stroke="#a1a1aa" strokeWidth="2" />
          <circle cx="252" cy="14" r="4" fill={hasAutoSupply ? '#f59e0b' : '#52525b'} />
          <text x="142" y="77" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            МАГАЗИН СЕКТОРА
          </text>
          <text x="226" y="86" textAnchor="middle" fill="#7dd3fc" fontSize="8">
            ДОК
          </text>
        </g>
      )}

      {stage === 'network' && (
        <g>
          <rect x="74" y="34" width="212" height="78" rx="5" fill="#1f2937" stroke="#f59e0b" strokeWidth="2" />
          <rect x="88" y="22" width="70" height="12" rx="2" fill="#f59e0b" />
          <rect x="198" y="22" width="72" height="12" rx="2" fill="#10b981" />
          <rect x="90" y="50" width="96" height="36" rx="2" fill="#09090b" stroke="#fbbf24" strokeWidth="1.5" />
          <rect x="200" y="56" width="70" height="56" rx="2" fill="#111827" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="312" cy="40" r="8" fill="#18181b" stroke="#10b981" strokeWidth="2" />
          <circle cx="334" cy="70" r="8" fill="#18181b" stroke="#38bdf8" strokeWidth="2" />
          <line x1="286" y1="54" x2="306" y2="43" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="286" y1="70" x2="326" y2="70" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="138" y="72" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            ХАБ СНАБЖЕНИЯ
          </text>
          <text x="235" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="8">
            РАМПА ×3
          </text>
        </g>
      )}

      <g transform="translate(290, 88)">
        <rect x="0" y="6" width="38" height="16" rx="2" fill="#3f3f46" stroke="#71717a" strokeWidth="1.2" />
        <rect x="38" y="10" width="14" height="12" rx="2" fill="#f59e0b" />
        <circle cx="10" cy="23" r="4" fill="#09090b" stroke="#a1a1aa" strokeWidth="1.5" />
        <circle cx="42" cy="23" r="4" fill="#09090b" stroke="#a1a1aa" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function StoreScene({
  state,
  activeStoreId,
  onQuickBuy,
  onQuickSell,
  onServeOneCustomer,
  onSimulateDays,
  onSimulateWave,
}: StoreSceneProps) {
  const store = state.stores[activeStoreId];
  const unlockedProducts = getUnlockedProducts(state.stage);
  const maxStock = getMaxStockForStage(state);

  // Читаем актуальные события точки напрямую из единого журнала операций
  const storeLedgerDesc = [...state.ledger]
    .reverse()
    .filter((e) => e.storeId === activeStoreId);

  const lastSupplyEntry = storeLedgerDesc.find(
    (e) => e.type === 'supply' || e.type === 'auto_supply' || e.type === 'rejected_supply'
  );

  const storeFeed = storeLedgerDesc
    .filter(
      (e) =>
        e.type === 'sale' ||
        e.type === 'rejected_sale' ||
        e.type === 'auto_supply' ||
        e.type === 'rejected_supply'
    )
    .slice(0, 6);

  const hasEnabledRules = state.automationRules.some((r) => r.enabled);

  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 pb-4 border-b border-zinc-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 text-xs font-semibold rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {store.sector}
            </span>
            <h2 className="text-lg font-bold text-zinc-100">{store.name} — Оперативная сцена</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">{store.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onServeOneCustomer}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
          >
            <HardHat className="w-4 h-4" />
            Принять покупателя
          </button>
          <button
            type="button"
            onClick={() => onSimulateDays(1)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 transition cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4" />
            +1 игровой день
          </button>
          <button
            type="button"
            onClick={() => onSimulateDays(5)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition cursor-pointer"
          >
            <FastForward className="w-4 h-4 text-amber-400" />
            +5 дней
          </button>
          <button
            type="button"
            onClick={() => onSimulateWave(30)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition cursor-pointer"
          >
            <Users className="w-4 h-4 text-sky-400" />
            +30 покупателей
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 space-y-3">
          <StageIllustration stage={state.stage} hasAutoSupply={hasEnabledRules} />

          <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-3">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-300 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-sky-400" />
                Зона разгрузки поставщика
              </span>
              {state.stage !== 'stall' && (
                <span className="inline-flex items-center gap-1 text-[11px] text-amber-400">
                  <Bot className="w-3.5 h-3.5" />
                  {hasEnabledRules ? 'Автозаказ активен' : 'Автозаказ выкл.'}
                </span>
              )}
            </div>
            {lastSupplyEntry ? (
              <div key={lastSupplyEntry.id} className="animate-pop-in space-y-0.5">
                <p
                  className={`text-xs ${
                    lastSupplyEntry.type === 'rejected_supply'
                      ? 'text-rose-400'
                      : lastSupplyEntry.type === 'auto_supply'
                      ? 'text-amber-300'
                      : 'text-sky-300'
                  }`}
                >
                  {lastSupplyEntry.note}
                </p>
                <span className="text-[10px] text-zinc-500">
                  Операция #{lastSupplyEntry.seq} · День {lastSupplyEntry.day}
                </span>
              </div>
            ) : (
              <p className="text-xs text-zinc-500">Рампа свободна. Закажите партию товаров со склада.</p>
            )}
          </div>
        </div>

        <div className="xl:col-span-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
              Витрина точки (ёмкость полки: {maxStock} ед.)
            </h3>
            <span className="text-xs text-zinc-400">
              Касса точки: <strong className="text-emerald-400">{formatRub(store.cash)}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {unlockedProducts.map((product) => {
              const stock = store.inventory[product.id];
              const pct = Math.min(100, Math.round((stock / maxStock) * 100));
              const unitCost = getEffectiveUnitCost(state, product.id);
              const price = store.prices[product.id];
              const demandPct = state.adaptation.demandPercent[activeStoreId][product.id];
              const hasRule = state.automationRules.some(
                (r) => r.enabled && r.storeId === activeStoreId && r.productId === product.id
              );

              return (
                <div
                  key={product.id}
                  className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-2.5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-xs font-semibold text-zinc-100 leading-tight">
                        {product.name}
                      </span>
                      {hasRule && (
                        <span
                          title="Настроено правило автозаказа"
                          className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold"
                        >
                          АВТО
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-400">
                      <span>
                        Закуп: <strong className="text-zinc-200">{unitCost} ₽</strong> · Прод:{' '}
                        <strong className="text-emerald-400">{price} ₽</strong>
                      </span>
                      <span
                        className={
                          demandPct > 100
                            ? 'text-emerald-400'
                            : demandPct < 100
                            ? 'text-rose-400'
                            : 'text-zinc-400'
                        }
                      >
                        Спрос {demandPct}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className={stock === 0 ? 'text-rose-400 font-semibold' : 'text-zinc-300'}>
                        Остаток: {stock} / {maxStock}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden mb-2">
                      <div
                        className={`h-full transition-all duration-300 ${
                          stock === 0
                            ? 'bg-rose-500'
                            : pct <= 25
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onQuickBuy(product.id, 5)}
                        className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 text-[11px] font-semibold transition cursor-pointer"
                      >
                        <PackagePlus className="w-3 h-3" />
                        +5 ({unitCost * 5} ₽)
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickSell(product.id)}
                        className="px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold transition cursor-pointer"
                      >
                        Продать 1
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-3 flex flex-col">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
            <HardHat className="w-3.5 h-3.5 text-amber-400" />
            Последние события ({store.name})
          </h3>
          <div className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950/70 p-2.5 space-y-2 max-h-72 overflow-y-auto">
            {storeFeed.length === 0 ? (
              <div className="h-full min-h-36 flex flex-col items-center justify-center text-center text-xs text-zinc-500 px-3">
                <HardHat className="w-7 h-7 text-zinc-700 mb-2" />
                Покупателей пока нет. Закупите товары на полку и примите первую смену шахтёров.
              </div>
            ) : (
              storeFeed.map((entry) => {
                const isReject = entry.type === 'rejected_sale' || entry.type === 'rejected_supply';
                const isSale = entry.type === 'sale';
                return (
                  <div
                    key={entry.id}
                    className={`animate-pop-in rounded-md border p-2 text-xs flex items-start gap-2 ${
                      isReject
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        : isSale
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                    }`}
                  >
                    {isReject ? (
                      <UserX className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    ) : isSale ? (
                      <UserCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    ) : (
                      <Truck className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="leading-snug">
                        {entry.note}
                        {isSale ? ` (+${formatRub(entry.totalAmount)})` : ''}
                      </p>
                      <span className="text-[10px] opacity-65">
                        #{entry.seq} · День {entry.day}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
EOF

cat << 'EOF' > src/components/AutomationPanel.tsx
import { useEffect, useState } from 'react';
import { Bot, Lock, Plus, Power, Trash2 } from 'lucide-react';
import { getUnlockedProducts, PRODUCT_MAP, STORE_IDS, STORES_META } from '../engine/catalog';
import { getEffectiveUnitCost } from '../engine/gameEngine';
import { AutomationRule, GameState, ProductId, StoreId } from '../engine/types';
import { formatRub } from './format';

interface AutomationPanelProps {
  state: GameState;
  activeStoreId: StoreId;
  onUpsertRule: (rule: Omit<AutomationRule, 'id'>) => void;
  onToggleRule: (ruleId: string) => void;
  onDeleteRule: (ruleId: string) => void;
}

export function AutomationPanel({
  state,
  activeStoreId,
  onUpsertRule,
  onToggleRule,
  onDeleteRule,
}: AutomationPanelProps) {
  const [storeId, setStoreId] = useState<StoreId>(activeStoreId);
  const [productId, setProductId] = useState<ProductId>('ration');
  const [threshold, setThreshold] = useState(4);
  const [orderQty, setOrderQty] = useState(10);

  useEffect(() => {
    setStoreId(activeStoreId);
  }, [activeStoreId]);

  if (state.stage === 'stall') {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-8 text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-xl bg-zinc-800 flex items-center justify-center text-amber-400">
          <Lock className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-zinc-100">
          Автоматизация откроется на этапе «Магазин сектора»
        </h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
          На этапе полевого ларька закупки выполняются вручную. После перехода на Этап 2 вы сможете настраивать правила автозаказа при снижении остатков ниже заданного порога.
        </p>
      </div>
    );
  }

  const unlockedStores = STORE_IDS.filter((id) => state.stores[id].unlocked);
  const unlockedProducts = getUnlockedProducts(state.stage);
  const effectiveStoreId = state.stores[storeId]?.unlocked ? storeId : activeStoreId;
  const autoHistory = [...state.ledger]
    .reverse()
    .filter((e) => e.type === 'auto_supply' || (e.type === 'rejected_supply' && e.isAuto))
    .slice(0, 10);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 sm:p-5 space-y-5">
      <div>
        <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
          <Bot className="w-5 h-5 text-amber-400" />
          Правила автоматической закупки
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          После каждой продажи или попытки покупки при нехватке товара система проверяет остаток. Если остаток &le; порога и в кассе хватает денег — создаётся автозаказ. При нехватке средств автозаказ отклоняется с записью в журнал.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onUpsertRule({
            storeId: effectiveStoreId,
            productId,
            enabled: true,
            threshold: Math.max(0, threshold),
            orderQty: Math.max(1, orderQty),
          });
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 text-xs items-end"
      >
        <div>
          <label className="block text-zinc-400 mb-1">Магазин</label>
          <select
            value={effectiveStoreId}
            onChange={(e) => setStoreId(e.target.value as StoreId)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          >
            {unlockedStores.map((id) => (
              <option key={id} value={id}>
                {STORES_META[id].name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Товар</label>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value as ProductId)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          >
            {unlockedProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Порог остатка (&le;)</label>
          <input
            type="number"
            min={0}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          />
        </div>

        <div>
          <label className="block text-zinc-400 mb-1">Заказать (шт.)</label>
          <input
            type="number"
            min={1}
            value={orderQty}
            onChange={(e) => setOrderQty(Number(e.target.value))}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-zinc-100"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Сохранить правило
        </button>
      </form>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Настроенные правила ({state.automationRules.length})
        </h4>
        {state.automationRules.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-4 text-center text-xs text-zinc-500">
            Правил пока нет. Создайте первое правило выше, например: «Тормозок, порог &le; 4, заказать 10 шт.».
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {state.automationRules.map((rule) => {
              const product = PRODUCT_MAP[rule.productId];
              const store = state.stores[rule.storeId];
              const currentStock = store.inventory[rule.productId];
              const estCost = getEffectiveUnitCost(state, rule.productId) * rule.orderQty;
              const triggeredCount = state.ledger.filter(
                (e) => e.automationRuleId === rule.id && e.type === 'auto_supply'
              ).length;

              return (
                <div
                  key={rule.id}
                  className={`rounded-xl border p-3 text-xs flex items-center justify-between gap-3 ${
                    rule.enabled
                      ? 'border-amber-500/30 bg-amber-500/5'
                      : 'border-zinc-800 bg-zinc-950/60 opacity-70'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-bold text-zinc-100">
                      {store.name} · {product.name}
                    </div>
                    <div className="text-zinc-300">
                      Если остаток &le; <strong>{rule.threshold}</strong> → заказать{' '}
                      <strong>{rule.orderQty} шт.</strong> (~{formatRub(estCost)})
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Сейчас на полке: <strong>{currentStock} шт.</strong> · Сработало раз:{' '}
                      <strong className="text-amber-300">{triggeredCount}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleRule(rule.id)}
                      title={rule.enabled ? 'Выключить' : 'Включить'}
                      className={`p-2 rounded-lg border cursor-pointer ${
                        rule.enabled
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                      }`}
                    >
                      <Power className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRule(rule.id)}
                      title="Удалить правило"
                      className="p-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-rose-500/15 hover:text-rose-300 text-zinc-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Последние срабатывания автоматизации
        </h4>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 divide-y divide-zinc-800/70 text-xs">
          {autoHistory.length === 0 ? (
            <div className="p-4 text-zinc-500 text-center">
              Срабатываний пока не зафиксировано.
            </div>
          ) : (
            autoHistory.map((entry) => (
              <div key={entry.id} className="p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span
                    className={`font-semibold ${
                      entry.type === 'auto_supply' ? 'text-amber-300' : 'text-rose-400'
                    }`}
                  >
                    {entry.type === 'auto_supply' ? 'Автопоставка' : 'Отказ автозаказа'}
                  </span>{' '}
                  <span className="text-zinc-300">
                    ({STORES_META[entry.storeId].name}, День {entry.day}): {entry.note}
                  </span>
                </div>
                <span className="text-zinc-400 font-mono">
                  {entry.type === 'auto_supply' ? `-${formatRub(entry.totalAmount)}` : '0 ₽'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
EOF

sed -i 's/Управляйте закупками, наценкой и остатками по каждой точке. Повышение цены снижает спрос, скидки его стимулируют./Управляйте закупками, наценкой и остатками. Если в кассе не хватает денег, заказ отклоняется с записью причины без ухода в минус./' src/components/InventoryPanel.tsx

npm run test:run && npm run build
```

После проверки можешь посмотреть в браузере, что лента событий и зона разгрузки теперь обновляются идеально в такт с журналом — и если всё устраивает, перейдём к **Шагу 5: написанию подробного `README.md` и финальной подготовке сдачи**.

# USER

Да, теперь по обновлению порядок.

Давай тогда правда закругляться, раз всё необходимое сделано

# ASSISTANT

Отлично! Завершаем **Шагом 5**: создадим подробный `README.md`, который закрывает все требования из инструкции «СНАЧАЛА_ПРОЧИТАЙТЕ.md» и самого задания (запуск, пошаговая проверка, экономика и формулы расчёта, правила адаптации, хранение и сброс состояния, архитектурные решения и известные ограничения).

Выполни этот блок в терминале WSL:

```bash
cat << 'EOF' > README.md
# Терминал снабжения — От ларька до торговой сети

Интерактивная веб-игра и экономический симулятор снабжения шахтёрской экспедиции. Игрок начинает с небольшого полевого ларька у шахты «Ствол №1», управляет закупками, ценами и остатками, открывает «Магазин сектора» с автоматизацией поставок и доходит до «Торговой сети» из трёх независимых филиалов.

## Стек технологий

- **React 19 + TypeScript** (строгий режим `strict: true`)
- **Vite** + **Tailwind CSS v4**
- **Lucide React** (иконки)
- **Vitest** (модульные тесты экономического ядра и сверки)

Внешние сервисы, платные LLM и API-ключи **не используются** — приложение полностью автономно и работает в браузере.

---

## Быстрый запуск

Требуется **Node.js 18+** и **npm**.

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Проверка типов и production-сборка
npm run build

# Запуск автотестов
npm run test:run
```

После `npm run dev` откройте в браузере адрес, который выведет Vite (обычно `http://localhost:5173`).

---

## Как проверить основные сценарии

1. **Закупка, продажа и остатки:**
   - На главном экране «Ствол №1 — Оперативная сцена» нажмите `+5` на карточке товара (например, «Тормозок (паёк)») — запас увеличится на `5`, касса уменьшится на `400 ₽`.
   - Нажмите `Продать 1` или `Принять покупателя` — запас уменьшится, касса увеличится на цену продажи.
2. **Защита от отрицательных остатков и ухода кассы в минус:**
   - Нажмите `Продать 1` на товаре с остатком `0` — продажа отклонится с записью `Отказ (нет товара)` в журнале.
   - Попробуйте закупить партию дороже текущей кассы (на вкладке «Склад и цены») — заказ отклонится с объяснением нехватки средств, баланс в минус не уйдёт.
3. **Разделение денег магазина и личного капитала:**
   - Нажмите **«Забрать прибыль себе»** в шапке и выведите сумму. Касса магазина уменьшится, «Личный капитал игрока» увеличится, при этом **операционные расходы не изменятся**.
4. **Развитие бизнеса (Ларёк → Магазин → Сеть):**
   - Выполните условия из карточки «Развитие бизнеса» (нажмите несколько раз `+1 игровой день`, не забывая пополнять полки) и откройте **«Магазин сектора»**, затем **«Торговую сеть»** (откроются филиалы «Глубокий горизонт» и «База снабжения»).
5. **Автоматизация и массовый поток операций:**
   - На этапе «Магазин сектора» откройте вкладку **«Автоматизация»** и создайте правило (например: *Тормозок, порог ≤ 4, заказать 10 шт.*).
   - Нажмите `+1 игровой день` или `+5 дней` — при снижении остатка до порога сработает `Автозаказ` (либо `Отклонён (нет денег)`, если касса пуста). События видны на сцене, в журнале и на вкладке «Автоматизация».
6. **Сверка итогов:**
   - Перейдите на вкладку **«Журнал операций»**, проверьте поиск, фильтры по магазину/товару/типу и пагинацию.
   - Нажмите **«Сверка: OK»** — откроется подробная сверка кассы и остатков каждого филиала с журналом операций.
7. **Адаптация и её сброс:**
   - Откройте вкладку **«Адаптация»**, изучите изменения спроса и скидок поставщика. Нажмите **«Сбросить адаптацию»** — коэффициенты вернутся к стартовым, а деньги, остатки и журнал останутся нетронутыми.

---

## Финансовая модель и методика расчёта итогов

Все денежные суммы и количества хранятся и вычисляются строго в **целых числах** (рубли без плавающей точки).

Каждое действие фиксируется в едином неизменяемом журнале (`LedgerEntry`) с указанием магазина (`storeId`), типа операции, товара, количества, суммы, изменения кассы (`cashDelta`), изменения остатка (`stockDelta`) и итогового баланса.

### Какие расходы входят в итог периода
- **Выручка** = сумма всех успешных продаж (`sale`).
- **Операционные расходы (Закупки)** = сумма оплаченных ручных поставок (`supply`) и сработавших автозаказов (`auto_supply`).
- **Операционная прибыль** = `Выручка − Закупки`.
- **Вложения в развитие** = единовременные затраты на расширение этапов (`upgrade`).
- **Чистый результат бизнеса** = `Выручка − Закупки − Вложения в развитие`.
- **Вывод владельцу (`owner_withdrawal`)** **не является расходом бизнеса** и учитывается отдельно в поле `ownerCapital`.
- **Межфилиальные переводы (`transfer_out` / `transfer_in`)** при открытии торговой сети сохраняют общий баланс сети.

### Сверка итогов (`src/engine/reconcile.ts`)
Функция `reconcileLedger(state)` заново проходит весь журнал операций с первой записи и проверяет инвариант:
- для каждого филиала: фактическая касса и остаток по каждому товару равны сумме `cashDelta` и `stockDelta` из журнала;
- для всей сети: `Касса сети == Начальный капитал + Выручка − Закупки − Вложения в развитие − Выведено владельцу`.

---

## Адаптация по накопленным данным

Адаптация работает на основе накопленных событий, **влияет только на будущие действия** и никогда не переписывает прошлые записи журнала.

1. **Динамический спрос покупателей (`demandPercent` для пары `магазин + товар`):**
   - **Начальное значение:** `100%` (допустимый диапазон: `50%` – `160%`).
   - **Сигналы изменения:**
     - серия из **3 успешных продаж подряд** в точке повышает спрос на **+5%**;
     - **отказ покупателю при пустой полке** снижает доверие и спрос на **-8%**.
   - **Влияние:** при выборе товара новым покупателем базовый вес спроса умножается на `demandPercent / 100` (а также учитывается ценовая эластичность относительно базовой цены).

2. **Лояльность поставщика (`supplierDiscountPct` по товару):**
   - **Начальное значение:** `0%` (максимум `15%`).
   - **Сигнал изменения:** каждые **20 закупленных единиц** товара увеличивают постоянную оптовую скидку на **+3%**.
   - **Влияние:** удешевляет только будущие ручные и автоматические закупки (`round(baseCost * (100 - discount) / 100)`).

3. **Ограничения адаптации:**
   - При массовой симуляции дней с пустыми полками спрос быстро доходит до нижнего порога `50%`, после чего восстанавливается постепенно (по мере серий успешных продаж после завоза товара).
   - История причин изменений (`Было → Стало`) хранится в `state.adaptation.logs` и доступна во вкладке «Адаптация».

---

## Хранение состояния и сброс

- Весь прогресс игры (этап, филиалы, кассы, цены, остатки, журнал операций, правила автоматизации и параметры адаптации) автоматически сохраняется в `localStorage` браузера под ключом **`supply_terminal_save_v1`**.
- **Сброс только адаптации:** кнопка **«Сбросить адаптацию»** во вкладке «Адаптация» сбрасывает коэффициенты к `100%` спроса и `0%` скидки, не затрагивая деньги, товары и историю операций.
- **Полный сброс игры:** кнопка **«Новая игра»** в шапке (двойной клик для подтверждения) или удаление ключа `supply_terminal_save_v1` в DevTools → Application → Local Storage.

---

## Ключевые решения в архитектуре и дизайне

- **Разделение чистого ядра и UI:** вся игровая логика, расчёты, симуляция и сверка изолированы в чистых TypeScript-модулях (`src/engine/`), без привязки к React. Это делает поведение детерминированным (поддерживается инъекция `rng` для тестов) и упрощает покрытие юнит-тестами.
- **Единый источник истины для сцены:** лента последних событий и зона разгрузки в `StoreScene` строятся напрямую из `state.ledger` по выбранному филиалу, что исключает расхождение между визуальной сценой и журналом.
- **Индустриальный UI («Терминал снабжения»):** тёмная графитово-янтарная палитра, динамическая SVG-иллюстрация торговой точки по мере роста от ларька до сети, отдельные панели и пагинация в журнале для комфортной работы даже при сотнях операций.

## Известные ограничения

- Прогресс хранится локально в `localStorage` одного браузера (без серверной синхронизации).
- Поток покупателей моделируется вероятностно на основе весов спроса и ценовой эластичности (без индивидуальных ИИ-агентов покупателей).
- Перемещение товаров между филиалами не предусмотрено: каждый филиал закупает товар у поставщика за счёт собственной кассы.
EOF

npm run test:run && npm run build
```

---

### Финальный чеклист перед отправкой тестового
1. **Сделай коммит в Git** и запушь в свой репозиторий (GitHub / GitLab):
   ```bash
   git add .
   git commit -m "feat: implement supply terminal business game with ledger reconciliation, automation and adaptation"
   ```
2. **Сделай 3–4 скриншота** основных экранов (главный экран с этапами, «Склад и цены», «Журнал операций» + модалка сверки, «Автоматизация» / «Адаптация`) — можно положить их в папку `screenshots/` в репозитории или приложить к письму/форме.
3. **Экспортируй историю работы с AI:** в Google AI Studio включи Raw mode (или скопируй диалог по сообщениям) и сохрани, например, в `AI_HISTORY.md` (предварительно проверь, чтобы там не было личных данных/ключей — у нас их и не было).
4. *(Опционально)* Можно задеплоить статическую сборку из `dist/` на GitHub Pages / Vercel / Netlify, чтобы приложить живую ссылку.

Удачного прохождения тестового и собеседования! Если понадобится что-то допилить по коду или оформить под деплой — пиши.

# USER

Спасибо за помощь

# ASSISTANT

Пожалуйста! Было очень комфортно и продуктивно поработать в паре — проект получился крепким и аккуратным.

Удачи с тестовым и отличного собеседования! Если на следующем этапе попросят что-то доработать или разобрать по коду — возвращайся, помогу.