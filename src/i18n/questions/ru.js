// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает компонент React?",
    "options": [
      "Функция или класс, возвращающие элементы React, описывающие часть интерфейса",
      "Правило CSS, применяемое к узлу DOM",
      "Инструмент сборки, объединяющий файлы JavaScript",
      "Таблица базы данных, хранящая состояние интерфейса"
    ],
    "correctIndex": 0,
    "explanation": "Компонент React — это многоразовая единица интерфейса, которая принимает входные данные и возвращает элементы, описывающие, что должно появиться на экране.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Во что компилируется JSX в типичной конфигурации React?",
    "options": [
      "В необработанные строки HTML, вставляемые в DOM",
      "В объекты стилей CSS-in-JS",
      "В вызовы React.createElement или автоматический рантайм jsx",
      "В объекты JSON, представляющие ответы сервера"
    ],
    "correctIndex": 2,
    "explanation": "JSX — это синтаксический сахар, преобразуемый в вызовы создания элементов или в современный рантайм jsx, в результате получаются обычные объекты JavaScript, которые React может отображать.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Как родительский компонент передаёт данные дочернему компоненту?",
    "options": [
      "Путём прямого изменения состояния дочернего компонента",
      "Путём передачи атрибутов, которые становятся объектом props",
      "Путём вызова useState внутри дочернего компонента",
      "Путём экспорта глобальной переменной"
    ],
    "correctIndex": 1,
    "explanation": "Props передаются вниз по дереву: атрибуты, записанные на компоненте, становятся свойствами объекта props, получаемого дочерним компонентом.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "В чём ключевое различие между состоянием (state) и props?",
    "options": [
      "Props изменяемы; состояние доступно только для чтения",
      "Props работают только в классовых компонентах",
      "Состояние может содержать только строки",
      "Состояние — это локальная память компонента, которая может меняться, а props — входные данные от родителя"
    ],
    "correctIndex": 3,
    "explanation": "Состояние — это данные, которыми компонент владеет и обновляет со временем, а props — значения, передаваемые родителем, и их не следует изменять.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Какой атрибут JSX привязывает обработчик клика к элементу React?",
    "options": [
      "onClick",
      "onclick",
      "click",
      "handleClick"
    ],
    "correctIndex": 0,
    "explanation": "React использует свойства событий в верблюжьем регистре, например onClick, и ожидает в качестве значения обработчика функцию.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "jsx"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что отображается при {isVisible && <Panel />} , когда isVisible равно false?",
    "options": [
      "Пустой <Panel />",
      "Строка false",
      "Ничего",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Когда левый операнд равен false, выражение && вычисляется в false, а React игнорирует false в качестве дочернего элемента.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Зачем React нужен key при отображении списка?",
    "options": [
      "Чтобы автоматически сортировать список",
      "Чтобы дать каждому элементу стабильную идентичность между повторными рендерами",
      "Чтобы стилизовать элементы списка",
      "Чтобы сделать список доступным"
    ],
    "correctIndex": 1,
    "explanation": "Ключи сообщают React, какие элементы изменились, были добавлены или удалены, позволяя ему сопоставлять элементы между рендерами.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Что делает поле ввода управляемым компонентом в React?",
    "options": [
      "К нему привязан ref",
      "Оно находится внутри элемента form",
      "Оно использует defaultValue",
      "Его значение управляется состоянием и изменяется через onChange"
    ],
    "correctIndex": 3,
    "explanation": "Управляемое поле ввода получает значение из состояния React и обновляет это состояние в обработчике onChange.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "state"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Какой шаблон наиболее идиоматичен для компонента, оборачивающего произвольное содержимое?",
    "options": [
      "Использование props.children для отображения вложенного JSX",
      "Копирование разметки дочернего элемента в файл родителя",
      "Клонирование DOM после монтирования",
      "Передача HTML в виде строки"
    ],
    "correctIndex": 0,
    "explanation": "Children позволяют компоненту-обёртке отображать любой JSX, который родитель помещает между его открывающим и закрывающим тегами.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Что предоставляют <React.Fragment> или <></>?",
    "options": [
      "Настоящий обёрточный элемент DOM",
      "Новый экземпляр компонента",
      "Группирование нескольких дочерних элементов без добавления узла DOM",
      "Блок CSS-макета"
    ],
    "correctIndex": 2,
    "explanation": "Фрагменты группируют несколько дочерних элементов в JSX, не добавляя при этом лишний элемент в дерево DOM.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "В <Card>Hello</Card> как Card получает доступ к тексту Hello?",
    "options": [
      "Через props.text",
      "Через props.children",
      "Через this.innerHTML",
      "Через useRef"
    ],
    "correctIndex": 1,
    "explanation": "Вложенный JSX передаётся компоненту через специальное свойство children, которое компонент может разместить в своём выводе.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "props"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Где можно вызывать хук React?",
    "options": [
      "Внутри циклов",
      "Внутри вложенных функций",
      "Внутри обработчиков событий",
      "На верхнем уровне функционального компонента или пользовательского хука"
    ],
    "correctIndex": 3,
    "explanation": "Хуки необходимо вызывать в одном и том же порядке при каждом рендере, поэтому они должны располагаться на верхнем уровне компонентов или пользовательских хуков.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Что происходит с начальным значением, переданным в useState(initial)?",
    "options": [
      "Оно используется только для первого рендера",
      "Оно применяется при каждом рендере",
      "Оно игнорируется, если компонент не классовый",
      "Оно сбрасывается при каждом изменении props"
    ],
    "correctIndex": 0,
    "explanation": "Начальный аргумент используется при создании состояния; последующие рендеры читают текущее значение состояния.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Когда по умолчанию выполняется функция, переданная в useEffect?",
    "options": [
      "Перед каждым рендером",
      "Синхронно во время рендера",
      "После того как компонент зафиксирован в DOM",
      "Только при размонтировании"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты выполняются после того, как React зафиксировал рендер в DOM, поэтому они не относятся к фазе рендера.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Что происходит при записи в ref.current?",
    "options": [
      "Компонент сразу же перерисовывается",
      "Значение изменяется без запуска повторного рендера",
      "React выбрасывает ошибку",
      "Значение очищается при следующем рендере"
    ],
    "correctIndex": 1,
    "explanation": "Refs — это изменяемые контейнеры, обновления которых не планируют повторный рендер, в отличие от обновлений состояния.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Что возвращает useMemo(fn, deps)?",
    "options": [
      "Мемоизированную функцию обратного вызова",
      "Объект ref",
      "Функцию установки состояния (state setter)",
      "Кэшированный результат вызова fn, когда зависимости не изменились"
    ],
    "correctIndex": 3,
    "explanation": "useMemo кэширует вычисленное значение и пересчитывает его только при изменении одной из зависимостей.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что кэширует useCallback(fn, deps)?",
    "options": [
      "Идентичность функции между рендерами",
      "Значение, возвращаемое fn",
      "Результат рендера компонента",
      "Узел DOM"
    ],
    "correctIndex": 0,
    "explanation": "useCallback возвращает один и тот же объект функции между рендерами, пока зависимости остаются равными.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Какие аргументы получает функция-редьюсер?",
    "options": [
      "props и state",
      "только action",
      "state и action",
      "dispatch и state"
    ],
    "correctIndex": 2,
    "explanation": "Редьюсер имеет сигнатуру (state, action) => newState и вызывается useReducer для каждого отправленного (dispatched) действия.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Что возвращает useContext(MyContext)?",
    "options": [
      "Функцию-диспетчер",
      "Значение ближайшего подходящего Provider",
      "Сам объект контекста",
      "Ссылку на DOM"
    ],
    "correctIndex": 1,
    "explanation": "useContext читает значение, предоставленное ближайшим Provider выше вызывающего компонента.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Какое соглашение об именовании определяет пользовательский хук?",
    "options": [
      "Начинается с get, как getState",
      "Должен быть методом класса",
      "Должен экспортироваться по умолчанию",
      "Начинается с use и может вызывать другие хуки"
    ],
    "correctIndex": 3,
    "explanation": "Пользовательские хуки — это функции, имена которых начинаются с use, что также позволяет правилам линтинга проверять порядок вызовов хуков.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Чем полезен useId?",
    "options": [
      "Он генерирует стабильные идентификаторы, совпадающие при серверном и клиентском рендере",
      "Он создаёт уникальный узел DOM",
      "Он заменяет ключи в списках",
      "Он хранит состояние в localStorage"
    ],
    "correctIndex": 0,
    "explanation": "useId создаёт идентификаторы, уникальные в дереве и согласованные во время гидратации, избегая несоответствий доступности.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Что делает startTransition?",
    "options": [
      "Отменяет ожидающие сетевые запросы",
      "Откладывает рендер до размонтирования",
      "Помечает обновления состояния как несрочные, чтобы их можно было прерывать",
      "Создаёт новый корень"
    ],
    "correctIndex": 2,
    "explanation": "Обновления внутри startTransition считаются менее приоритетными, чтобы срочные взаимодействия могли отрендериться первыми.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Какое использование нарушает Правила хуков?",
    "options": [
      "Вызов useState в начале компонента",
      "Вызов useState внутри оператора if",
      "Вызов useEffect внутри пользовательского хука",
      "Вызов useRef дважды в одном компоненте"
    ],
    "correctIndex": 1,
    "explanation": "Условные вызовы меняют порядок хуков между рендерами и нарушают позиционное сопоставление, на которое опирается React.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Что такое фаза фиксации (commit) в React?",
    "options": [
      "Вычисление дерева элементов",
      "Выполнение шага сборки",
      "Сериализация HTML на сервере",
      "Применение изменений к DOM после рендера"
    ],
    "correctIndex": 3,
    "explanation": "Фаза рендера вычисляет нужное дерево, затем фаза фиксации применяет полученные изменения DOM и запускает эффекты макета.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Почему стабильные ключи важны при примирении (reconciliation)?",
    "options": [
      "Они позволяют React повторно использовать экземпляры компонентов и сохранять состояние",
      "Они увеличивают скорость рендера, пропуская все сравнения",
      "Они обязательны для классов CSS",
      "Они отменяют необходимость в props"
    ],
    "correctIndex": 0,
    "explanation": "Стабильный ключ позволяет React распознавать один и тот же логический элемент между рендерами, поэтому его состояние компонента и узел DOM можно сохранить.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "На высоком уровне, что такое Fiber в React?",
    "options": [
      "Примитив CSS-анимации",
      "Браузерный API для прослушивания событий",
      "Внутренняя единица работы, используемая для инкрементного рендера",
      "Утилита для тестирования"
    ],
    "correctIndex": 2,
    "explanation": "React представляет работу в виде узлов fiber, чтобы рендер можно было разделять, приостанавливать и возобновлять, а не выполнять одним блокирующим вызовом.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Что делает автоматический батчинг в React 18?",
    "options": [
      "Отменяет необходимость в функциях установки состояния",
      "Объединяет несколько обновлений состояния в один повторный рендер",
      "Запускает эффекты перед рендером",
      "Отключает Strict Mode"
    ],
    "correctIndex": 1,
    "explanation": "Батчинг группирует обновления состояния из одного события в один проход рендера, избегая промежуточных несогласованных представлений.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Что делает Strict Mode в разработке?",
    "options": [
      "Скрывает все предупреждения консоли",
      "Минифицирует продакшен-бандл",
      "Отключает обработчики событий",
      "Дважды вызывает рендеры и эффекты, чтобы выявить небезопасные шаблоны"
    ],
    "correctIndex": 3,
    "explanation": "Strict Mode намеренно выполняет дополнительные проверки в разработке, чтобы выявить нечистые рендеры и отсутствующую очистку эффектов.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Что верно в отношении портала?",
    "options": [
      "Он рендерит дочерние элементы в другой узел DOM, сохраняя при этом дерево React",
      "Он изменяет иерархию дерева React",
      "Он работает только в классовых компонентах",
      "Он не может получать события"
    ],
    "correctIndex": 0,
    "explanation": "createPortal помещает дочерние элементы DOM в другое место, но события React и контекст по-прежнему следуют дереву компонентов.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Какие компоненты могут выступать в качестве границ обработки ошибок (error boundaries)?",
    "options": [
      "Любой функциональный компонент, использующий useState",
      "Только компоненты, обёрнутые в Suspense",
      "Классовые компоненты с getDerivedStateFromError или componentDidCatch",
      "Только корневой компонент"
    ],
    "correctIndex": 2,
    "explanation": "Границы обработки ошибок — это классовые компоненты, которые перехватывают ошибки рендера в своём поддереве и отображают резервный интерфейс.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что Suspense позволяет делать компоненту?",
    "options": [
      "Перехватывать все ошибки времени выполнения",
      "Отображать запасной вариант, пока дочерние компоненты чего-то ожидают",
      "Мемоизировать дорогие функции",
      "Рендерить в портал"
    ],
    "correctIndex": 1,
    "explanation": "Suspense показывает запасное содержимое, пока потомки приостанавливаются во время загрузки данных или ленивой загрузки.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Какая пара обычно используется для разделения компонента на части (code splitting)?",
    "options": [
      "memo и useMemo",
      "useRef и createPortal",
      "useState и useEffect",
      "React.lazy и Suspense"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy динамически загружает компонент, а Suspense предоставляет запасной вариант, пока этот модуль загружается.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Какую проблему решает Context?",
    "options": [
      "Передачу данных глубоко без проброса props через каждый уровень",
      "Обеспечение неизменности состояния",
      "Связывание CSS с компонентами",
      "Более быстрый рендер списков"
    ],
    "correctIndex": 0,
    "explanation": "Context позволяет Provider предоставлять значения, которые глубоко вложенные потребители могут читать без проброса props.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "props"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Какое из применений ref является допустимым?",
    "options": [
      "Запуск рендера при каждом изменении",
      "Замена состояния для значений форм во всех случаях",
      "Хранение предыдущего значения без повторного рендера",
      "Создание нового компонента"
    ],
    "correctIndex": 2,
    "explanation": "Refs могут хранить изменяемые значения, такие как таймеры или предыдущие значения, которые не должны вызывать повторный рендер.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Где должно находиться состояние, когда двум соседним компонентам нужно одно и то же значение?",
    "options": [
      "Независимо в каждом соседнем компоненте",
      "В их ближайшем общем родителе",
      "В глобальной переменной CSS",
      "В ref, прикреплённом к документу"
    ],
    "correctIndex": 1,
    "explanation": "Подъём состояния к ближайшему общему родителю позволяет обоим дочерним компонентам читать значение и получать функцию установки через props.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Для управляемого текстового поля ввода что должно изменяться, когда пользователь печатает?",
    "options": [
      "Только DOM, без обновления состояния",
      "Атрибут defaultValue",
      "Ключ поля ввода (input key)",
      "Состояние, хранящее значение, через обработчик onChange"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик onChange сохраняет новый текст в состоянии, а это состояние возвращается обратно в свойство value.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Почему объекты состояния необходимо заменять, а не изменять?",
    "options": [
      "React сравнивает ссылки, чтобы обнаружить изменения",
      "Изменение медленнее во всех случаях",
      "Объекты нельзя хранить в состоянии",
      "React по умолчанию замораживает всё состояние"
    ],
    "correctIndex": 0,
    "explanation": "React использует сравнение по ссылкам, поэтому изменение существующего объекта может не запланировать повторный рендер; вместо этого создавайте новый объект.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что делает React.memo(Component)?",
    "options": [
      "Предотвращает повторный рендер компонента когда-либо",
      "Преобразует его в классовый компонент",
      "Пропускает повторный рендер, когда props поверхностно равны",
      "Автоматически кэширует эффекты"
    ],
    "correctIndex": 2,
    "explanation": "React.memo сравнивает входящие props и пропускает рендер, когда они поверхностно равны предыдущему рендеру.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Какое утверждение о серверных компонентах (Server Components) верно?",
    "options": [
      "Они работают только в браузере",
      "Они рендерятся на сервере и могут не попадать в клиентский бандл",
      "Они требуют классового компонента",
      "Они не могут использовать props"
    ],
    "correctIndex": 1,
    "explanation": "Серверные компоненты выполняются на сервере, поэтому их код и зависимости не нужно отправлять в браузер.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Какой серверный API React DOM рендерит дерево компонентов в строку?",
    "options": [
      "createRoot",
      "hydrateRoot",
      "createPortal",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString создаёт HTML из дерева React на сервере для начальной доставки страницы.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Что делает hydrateRoot?",
    "options": [
      "Прикрепляет React к существующему HTML, отрендеренному на сервере, и включает интерактивность",
      "Удаляет серверный HTML и рендерит с нуля",
      "Компилирует JSX в JavaScript",
      "Создаёт таблицу стилей CSS"
    ],
    "correctIndex": 0,
    "explanation": "Гидратация повторно использует серверный HTML и прикрепляет к нему в браузере обработчики событий и состояние.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Для чего Vite обычно используется в проектах React?",
    "options": [
      "В качестве контейнера состояния React",
      "Только в качестве препроцессора CSS",
      "В качестве быстрого dev-сервера с горячей заменой модулей",
      "В качестве драйвера базы данных"
    ],
    "correctIndex": 2,
    "explanation": "Vite предоставляет быстрый сервер разработки с горячей заменой модулей и собирает продакшен-сборки.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Что может проверять React Developer Tools?",
    "options": [
      "Только сетевые запросы",
      "Дерево компонентов, props, состояние и значения хуков",
      "Только стили CSS",
      "Только результат сборки"
    ],
    "correctIndex": 1,
    "explanation": "Расширение React DevTools показывает иерархию компонентов и позволяет проверять props, состояние и значения хуков.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Почему при тестировании компонентов React используется act()?",
    "options": [
      "Чтобы создавать новый корень React для каждого теста",
      "Чтобы отключать эффекты",
      "Чтобы рендерить серверный HTML",
      "Чтобы сбросить ожидающие обновления React перед утверждениями"
    ],
    "correctIndex": 3,
    "explanation": "act гарантирует, что React обработал обновления и эффекты, чтобы утверждения наблюдали зафиксированный интерфейс.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Какая возможность связана с конкурентным рендером?",
    "options": [
      "Приостановка и возобновление работы рендера в зависимости от приоритета",
      "Рендер без какого-либо состояния",
      "Отмена необходимости в ключах",
      "Только синхронные обновления DOM"
    ],
    "correctIndex": 0,
    "explanation": "Конкурентный React может прерывать работу рендера, отдавать приоритет срочным обновлениям и возобновлять работу позже, не блокируя ввод.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "rendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Что ожидается от функции рендера компонента React?",
    "options": [
      "Она всегда должна изменять глобальные переменные",
      "Она должна писать напрямую в DOM",
      "Она должна быть чистой: одинаковые props и состояние дают одинаковый вывод",
      "Она должна безусловно вызывать setState"
    ],
    "correctIndex": 2,
    "explanation": "Чистота позволяет React безопасно перерендеривать компоненты в любое время без изменения наблюдаемого поведения.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Какой атрибут задаёт имя CSS-класса на элементе React?",
    "options": [
      "class",
      "className",
      "cssClass",
      "style"
    ],
    "correctIndex": 1,
    "explanation": "JSX использует className, который React отображает на атрибут class в DOM.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "В React 17 и более поздних версиях всё ещё используется пулинг синтетических событий?",
    "options": [
      "Да, события всегда пулятся",
      "Только для событий клавиатуры",
      "Только в продакшен-сборках",
      "Нет, пулинг событий был удалён"
    ],
    "correctIndex": 3,
    "explanation": "Пулинг событий был удалён в React 17, поэтому свойства событий больше не обнуляются после возврата обработчика.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Зачем использовать функциональную форму setCount(c => c + 1)?",
    "options": [
      "Она вычисляет следующее значение из последнего состояния, избегая устаревших замыканий",
      "Она обязательна для каждого обновления состояния",
      "Она пропускает повторный рендер",
      "Она сбрасывает состояние в ноль"
    ],
    "correctIndex": 0,
    "explanation": "React передаёт функции обновления самое последнее поставленное в очередь состояние, поэтому несколько обновлений корректно компонуются.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "useState"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Какова цель функции очистки, возвращаемой из useEffect?",
    "options": [
      "Выполняться перед каждым рендером",
      "Сбрасывать всё состояние компонента",
      "Отменять подписки или таймеры при изменении зависимостей или при размонтировании",
      "Предотвращать запуск эффекта"
    ],
    "correctIndex": 2,
    "explanation": "Очистка выполняется перед повторным запуском эффекта и при размонтировании, чтобы ресурсы, такие как подписки и таймеры, были освобождены.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Какой элемент рендерится этим компонентом?\n\n```\nfunction Badge() {\n  return <strong className=\"tag\">Ready</strong>;\n}\n```",
    "options": [
      "Элемент <strong> с классом \"tag\", содержащий Ready",
      "Элемент <div>, содержащий строку className",
      "Ничего, потому что className недействителен",
      "Элемент <strong> с атрибутом style"
    ],
    "correctIndex": 0,
    "explanation": "React отображает className на атрибут class в DOM, поэтому создаётся элемент strong с классом tag и текстом Ready.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Что рендерит этот компонент?\n\n```\nfunction Sum() {\n  return <p>{2 + 3}</p>;\n}\n```",
    "options": [
      "<p>2 + 3</p>",
      "<p>23</p>",
      "<p>5</p>",
      "Ошибка, потому что выражения в JSX запрещены"
    ],
    "correctIndex": 2,
    "explanation": "Выражения внутри скобок JSX вычисляются как JavaScript, поэтому 2 + 3 рендерится как 5.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Что отображается при <Greeting name=\"Ada\" /> с этим компонентом?\n\n```\nfunction Greeting(props) {\n  return <h1>Hello, {props.name}</h1>;\n}\n```",
    "options": [
      "Hello, props.name",
      "Hello, Ada",
      "Hello, undefined",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Атрибут name становится props.name, который вставляется в заголовок как Ada.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Какой начальный текст рендерит этот компонент?\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(10);\n  return <span>{count}</span>;\n}\n```",
    "options": [
      "0",
      "undefined",
      "Ошибка, потому что useState нужен объект",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "useState принимает любое значение в качестве начального состояния, поэтому первый рендер показывает 10.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "state"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Что показывает кнопка после одного клика?\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
    "options": [
      "1",
      "0",
      "2",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик клика ставит в очередь обновление состояния с 0 до 1, и следующий рендер отображает новое значение.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "useState"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Что рендерится, когда show равно false?\n\n```\nfunction Note({ show }) {\n  return <div>{show && <p>Visible</p>}</div>;\n}\n```",
    "options": [
      "Элемент <p> с текстом Visible",
      "Слово false",
      "Пустой <div>",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Выражение false && вычисляется в false, которое React пропускает, оставляя пустой div в DOM.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Какой вывод получается, когда loggedIn равно true?\n\n```\nfunction Status({ loggedIn }) {\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\n}\n```",
    "options": [
      "<p>Out</p>",
      "<p>In</p>",
      "<p>true</p>",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Условие тернарного оператора истинно, поэтому первая ветка — строка In — рендерится внутри абзаца.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Какой текст появляется в списке?\n\n```\nfunction List() {\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\n}\n```",
    "options": [
      "только a",
      "Строки a и b, соединённые без элементов",
      "Ошибка, потому что ключи должны быть числами",
      "a и b как отдельные элементы списка"
    ],
    "correctIndex": 3,
    "explanation": "map возвращает два элемента li с различными строковыми ключами, поэтому список показывает a и b как отдельные элементы.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Что сохраняется в value после того, как пользователь вводит \"Z\" в пустое поле?\n\n```\nfunction Field() {\n  const [value, setValue] = useState(\"\");\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\n}\n```",
    "options": [
      "\"Z\"",
      "\"\"",
      "undefined",
      "\"z\""
    ],
    "correctIndex": 0,
    "explanation": "onChange читает e.target.value и сохраняет его в состоянии, поэтому управляемое поле содержит точно введённый символ Z.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Что рендерит <Panel><b>Hi</b></Panel> с этим Panel?\n\n```\nfunction Panel({ children }) {\n  return <section>{children}</section>;\n}\n```",
    "options": [
      "Буквальный текст <b>Hi</b> внутри section",
      "Только Hi без разметки",
      "<section><b>Hi</b></section>",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Вложенный JSX приходит как children и вставляется в section, сохраняя жирный элемент.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Сколько дополнительных обёрточных элементов DOM добавляет этот компонент?\n\n```\nfunction Pair() {\n  return <><dt>A</dt><dd>1</dd></>;\n}\n```",
    "options": [
      "Один div",
      "Нисколько",
      "Один элемент Fragment в DOM",
      "Два"
    ],
    "correctIndex": 1,
    "explanation": "Фрагменты позволяют возвращать несколько дочерних элементов, не создавая при этом дополнительный узел DOM.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что отображает этот Wrap для <Wrap><a /><b /></Wrap>?\n\n```\nimport { Children } from \"react\";\nfunction Wrap(props) {\n  return <div>{Children.count(props.children)}</div>;\n}\n```",
    "options": [
      "1",
      "3",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Children.count считает два вложенных дочерних JSX-элемента, переданных в Wrap, поэтому div отображает 2.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Какое отображаемое значение счётчика получается после одного клика?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\n  return <button onClick={go}>{n}</button>;\n}\n```",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Обе функции обновления получают последнее поставленное в очередь значение, поэтому счётчик увеличивается дважды до 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Когда выводится строка лога?\n\n```\nfunction App() {\n  useEffect(() => { console.log(\"effect\"); }, []);\n  return <p>App</p>;\n}\n```",
    "options": [
      "Во время рендера, до фиксации абзаца",
      "Только при размонтировании",
      "После того как абзац зафиксирован в DOM",
      "Лог не возникает"
    ],
    "correctIndex": 2,
    "explanation": "useEffect выполняется после фиксации, поэтому абзац уже находится в DOM, когда сообщение логируется.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Что происходит с отображаемым счётчиком при клике по кнопке?\n\n```\nfunction C() {\n  const r = useRef(0);\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\n}\n```",
    "options": [
      "Он увеличивается при каждом клике",
      "Он остаётся равным 0, потому что повторный рендер не запускается",
      "Он становится undefined",
      "Выбрасывается ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Запись в ref.current не планирует рендер, поэтому отображаемое значение остаётся равным 0, хотя ref изменился.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Как часто compute вызывается при повторных рендерах?\n\n```\nfunction C({ a }) {\n  const v = useMemo(() => compute(a), [a]);\n  return <p>{v}</p>;\n}\n```",
    "options": [
      "При каждом рендере",
      "Никогда",
      "При каждом событии",
      "Только когда меняется a"
    ],
    "correctIndex": 3,
    "explanation": "useMemo повторно использует кэшированный результат, пока зависимость не изменится, поэтому compute выполняется только когда a отличается.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Что остаётся стабильным по ссылке, когда x не изменяется?\n\n```\nfunction C({ x }) {\n  const fn = useCallback(() => doThing(x), [x]);\n  return <button onClick={fn}>Go</button>;\n}\n```",
    "options": [
      "Объект функции fn",
      "Значение, возвращаемое doThing",
      "Переменная x",
      "Весь компонент"
    ],
    "correctIndex": 0,
    "explanation": "useCallback сохраняет один и тот же объект функции между рендерами, пока его зависимости остаются равными.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Какое состояние получается после одного dispatch?\n\n```\nfunction reducer(s, a) {\n  return a === \"inc\" ? s + 1 : s;\n}\nfunction C() {\n  const [state, dispatch] = useReducer(reducer, 0);\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\n}\n```",
    "options": [
      "0",
      "\"inc\"",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Редьюсер получает текущее состояние и действие, возвращая 1 для действия inc.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Что отображает Child без Provider?\n\n```\nconst Ctx = createContext(\"light\");\nfunction Child() {\n  const theme = useContext(Ctx);\n  return <p>{theme}</p>;\n}\n```",
    "options": [
      "Ctx",
      "\"light\"",
      "undefined",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "useContext возвращает значение по умолчанию для контекста, когда над компонентом нет подходящего Provider.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Что изначально возвращает этот пользовательский хук?\n\n```\nfunction useToggle() {\n  const [on, setOn] = useState(false);\n  return [on, () => setOn(v => !v)];\n}\n```",
    "options": [
      "true и переключающую функцию",
      "undefined",
      "Узел DOM",
      "false и переключающую функцию"
    ],
    "correctIndex": 3,
    "explanation": "Начальное состояние равно false, а второй элемент массива — функция, инвертирующая логическое значение.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Какое предупреждение React выдаёт для этого списка?\n\n```\nitems.map((x) => <li key=\"same\">{x}</li>)\n```",
    "options": [
      "Предупреждение о дублирующемся ключе",
      "Предупреждения нет",
      "Предупреждение об отсутствующем ключе",
      "Предупреждение о типе свойства (prop type)"
    ],
    "correctIndex": 0,
    "explanation": "У каждого элемента одинаковый ключ, и React предупреждает, что ключи должны быть уникальными среди соседних элементов.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Что происходит после отправки этой формы?\n\n```\nfunction F() {\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\n}\n```",
    "options": [
      "Страница перезагружается",
      "Выбрасывается ошибка",
      "Отправка по умолчанию отменяется, и навигация не происходит",
      "Кнопка отключается"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault останавливает отправку формы браузером по умолчанию, поэтому страница не перезагружается.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Что логируется при одном клике по кнопке?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\n}\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик замыкается на текущее значение рендера 0, а обновление состояния будет видно только при следующем рендере.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Чему равно user.name после этого обновления?\n\n```\n// user starts as { name: \"Ada\", age: 30 }\nsetUser({ ...user, name: \"Grace\" });\n```",
    "options": [
      "\"Ada\"",
      "undefined",
      "30",
      "\"Grace\""
    ],
    "correctIndex": 3,
    "explanation": "Распределение старого объекта копирует поле age, а последующее свойство name переопределяет Ada на Grace.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Сколько элементов списка рендерится?\n\n```\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)\n```",
    "options": [
      "2",
      "4",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "Фильтр оставляет чётные числа 2 и 4, поэтому map создаёт два элемента списка.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Какой рендерящийся вывод получается?\n\n```\nfunction Inner() { return <em>inner</em>; }\nfunction Outer() { return <div><Inner /></div>; }\n```",
    "options": [
      "<div>&lt;Inner /&gt;</div>",
      "Только inner",
      "<div><em>inner</em></div>",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Компонент, используемый как JSX, вызывается, и возвращаемый им элемент помещается внутрь div.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "jsx"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Какой атрибут DOM создаёт этот JSX?\n\n```\n<div className=\"box\" />\n```",
    "options": [
      "className=\"box\"",
      "class=\"box\"",
      "style=\"box\"",
      "Без атрибута"
    ],
    "correctIndex": 1,
    "explanation": "React преобразует JSX-свойство className в стандартный атрибут class в DOM.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Какой инлайн-стиль применяется?\n\n```\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>\n```",
    "options": [
      "color: red; font-size: 14",
      "color: red; fontSize: 14",
      "Ошибка",
      "color: red; font-size: 14px"
    ],
    "correctIndex": 3,
    "explanation": "Ключи стилей записываются в верблюжьем регистре, а числовые значения считаются пикселями, что даёт font-size: 14px.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Кнопка отключена?\n\n```\n<button disabled={false}>Save</button>\n```",
    "options": [
      "Нет",
      "Да",
      "Выбрасывается ошибка",
      "Зависит только от браузера"
    ],
    "correctIndex": 0,
    "explanation": "React пропускает логические атрибуты со значением false, поэтому кнопка остаётся включена.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "events"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Что появляется в DOM?\n\n```\nfunction Nothing() {\n  return null;\n}\n```",
    "options": [
      "Пустой div",
      "Слово null",
      "Ничего",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Возврат null сообщает React, что для этого компонента не нужно рендерить видимый вывод.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Какова цель key в этом элементе списка?\n\n```\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)\n```",
    "options": [
      "Он создаёт обёртку DOM",
      "Он даёт группе соседних элементов стабильную идентичность",
      "Он стилизует пару",
      "Он сортирует список"
    ],
    "correctIndex": 1,
    "explanation": "Короткие фрагменты не могут принимать ключи, поэтому явная форма Fragment предоставляет идентичность для каждой пары.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Сколько раз инициализатор вызывается при первом рендере?\n\n```\nconst [value, setValue] = useState(() => expensive());\n```",
    "options": [
      "Дважды",
      "При каждом рендере",
      "Никогда",
      "Один раз"
    ],
    "correctIndex": 3,
    "explanation": "React вызывает ленивый инициализатор только при создании состояния, избегая повторной дорогой работы.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что делает возвращаемая функция?\n\n```\nfunction C() {\n  useEffect(() => {\n    const id = setInterval(tick, 1000);\n    return () => clearInterval(id);\n  }, []);\n  return null;\n}\n```",
    "options": [
      "Очищает интервал при размонтировании",
      "Выполняется перед каждым рендером",
      "Запускает новый интервал при размонтировании",
      "Выбрасывает ошибку"
    ],
    "correctIndex": 0,
    "explanation": "Функция очистки отменяет интервал при размонтировании компонента, предотвращая устаревшие таймеры.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "На что ссылается inputRef.current после монтирования?\n\n```\nfunction F() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}\n```",
    "options": [
      "Обычный объект без доступа к DOM",
      "Экземпляр компонента",
      "Элемент DOM input",
      "null навсегда"
    ],
    "correctIndex": 2,
    "explanation": "Ref, переданный как свойство ref, заполняется нижележащим элементом DOM после монтирования.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Что родитель должен предоставить, чтобы дочерний компонент мог обновлять общее состояние?\n\n```\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}\n```",
    "options": [
      "Только значение",
      "Функцию установки (callback setter) в качестве свойства",
      "Ссылку на родительский DOM",
      "Ничего, дочерние компоненты могут напрямую изменять состояние"
    ],
    "correctIndex": 1,
    "explanation": "Передача функции установки вниз как свойства позволяет дочернему компоненту запрашивать обновление, при этом родитель остаётся владельцем состояния.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Что происходит с этим полем ввода?\n\n```\n<input value=\"fixed\" />\n```",
    "options": [
      "Оно становится свободно редактируемым",
      "Выбрасывается ошибка",
      "Рендерится пустое поле ввода",
      "Оно доступно только для чтения в React и предупреждает об отсутствии onChange"
    ],
    "correctIndex": 3,
    "explanation": "Свойство value без onChange создаёт поле только для чтения и предупреждение React об отсутствующем обработчике изменения.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Когда мемоизированный дочерний компонент пропускает повторный рендер?\n\n```\nconst MemoChild = memo(Child);\n<MemoChild name=\"Ada\" />\n```",
    "options": [
      "Когда его props поверхностно равны предыдущему рендеру",
      "Когда родитель перерендеривается с новыми props",
      "Когда внутри него изменяется состояние",
      "Никогда"
    ],
    "correctIndex": 0,
    "explanation": "React.memo поверхностно сравнивает props и повторно использует предыдущий результат рендера, когда они совпадают.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Куда помещается содержимое модального окна?\n\n```\nfunction Modal() {\n  return createPortal(<div>Hi</div>, document.body);\n}\n```",
    "options": [
      "Внутри DOM-узла родительского компонента React",
      "Нигде до клика",
      "В document.body в DOM",
      "В новое окно"
    ],
    "correctIndex": 2,
    "explanation": "Портал вставляет JSX в document.body, сохраняя при этом привязку событий и контекста к дереву React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "В Strict Mode в разработке сколько раз этот эффект выполняется при монтировании?\n\n```\n<StrictMode><App /></StrictMode>\n// App calls useEffect(() => { ping(); }, [])\n```",
    "options": [
      "Один раз",
      "Два раза",
      "Три раза",
      "Ноль раз"
    ],
    "correctIndex": 1,
    "explanation": "Strict Mode один раз перемонтирует компоненты в разработке, поэтому настройка и очистка выполняются дополнительный раз.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Сколько повторных рендеров происходит для этого обработчика клика?\n\n```\nfunction C() {\n  const [a, setA] = useState(0);\n  const [b, setB] = useState(0);\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\n}\n```",
    "options": [
      "Два, по одному на каждую функцию установки",
      "Ноль",
      "Четыре",
      "Один, потому что обновления батчатся"
    ],
    "correctIndex": 3,
    "explanation": "React 18 батчит оба обновления из события в один проход рендера.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Какое свойство применимо к значению, возвращаемому useId?\n\n```\nfunction F() {\n  const id = useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```",
    "options": [
      "Они стабильны и уникальны на сервере и клиенте",
      "Они случайны при каждом рендере",
      "Они являются числовыми индексами",
      "Они одинаковы для всех компонентов"
    ],
    "correctIndex": 0,
    "explanation": "useId создаёт детерминированный уникальный идентификатор, который совпадает при гидратации и по всему дереву.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Что логируется после ввода \"x\" в поле?\n\n```\n<input onChange={(e) => console.log(e.target.value)} />\n```",
    "options": [
      "\"\"",
      "Элемент поля ввода",
      "\"x\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Целью события изменения является элемент поля ввода, а его значение в этот момент — введённый символ x.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Какая строка сохраняет свой узел DOM при изменении порядка?\n\n```\nitems.map(item => <Row key={item.id} data={item} />)\n```",
    "options": [
      "Та, что имеет наименьший индекс",
      "Та, чей ключ совпадает с предыдущим рендером",
      "Всегда последняя",
      "Ни одна"
    ],
    "correctIndex": 1,
    "explanation": "React сопоставляет элементы по ключу, поэтому строка с тем же ключом повторно использует существующий экземпляр и узел DOM.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Что рендерится, когда user равен null?\n\n```\nfunction Greet({ user }) {\n  return <div>{user ? user.name : null}</div>;\n}\n```",
    "options": [
      "Строка null",
      "Слово undefined",
      "Ошибка",
      "Пустой div"
    ],
    "correctIndex": 3,
    "explanation": "React игнорирует дочерние элементы null, поэтому div присутствует, но не содержит текста.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Как часто выполняется этот эффект?\n\n```\nfunction C() {\n  useEffect(() => {\n    console.log(\"mounted\");\n  }, []);\n  return null;\n}\n```",
    "options": [
      "Один раз после начального монтирования",
      "После каждого рендера",
      "Только при размонтировании",
      "Никогда в разработке"
    ],
    "correctIndex": 0,
    "explanation": "Пустой массив зависимостей заставляет эффект выполняться один раз после монтирования, с дополнительным проходом Strict Mode только в разработке, если он включён.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Почему изменение этого ключа сбрасывает состояние компонента?\n\n```\n<Counter key={userId} />\n```",
    "options": [
      "Ключи передаются как props в Counter",
      "Состояние не сбрасывается",
      "React рассматривает новый ключ как новый экземпляр компонента",
      "Ключи очищают всё состояние глобально"
    ],
    "correctIndex": 2,
    "explanation": "Изменённый ключ заставляет React размонтировать старый экземпляр и смонтировать свежий, поэтому его состояние начинается заново.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Что предотвращает этот обработчик отправки?\n\n```\nfunction F() {\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\n}\n```",
    "options": [
      "Вызов save()",
      "Отправку формы браузером по умолчанию и перезагрузку страницы",
      "Событие клика полностью",
      "Рендер React"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault блокирует навигацию браузера по умолчанию, а save по-прежнему выполняется в обработчике.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Какой элемент рендерится?\n\n```\nfunction F() {\n  const Tag = \"section\";\n  return <Tag className=\"box\">Hi</Tag>;\n}\n```",
    "options": [
      "Элемент <Tag>",
      "Ошибка, потому что Tag должен быть с заглавной буквы",
      "Ничего",
      "Элемент <section class=\"box\">, содержащий Hi"
    ],
    "correctIndex": 3,
    "explanation": "Переменная, используемая как имя тега JSX, выбирает тип элемента, поэтому рендерится section с классом box.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Каково значение свойства title на кнопке?\n\n```\nfunction F() {\n  const props = { title: \"Save\", disabled: true };\n  return <button {...props}>Go</button>;\n}\n```",
    "options": [
      "\"Save\"",
      "undefined",
      "\"Go\"",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Синтаксис спреда в JSX передаёт каждое перечисляемое свойство объекта как свойство компонента, поэтому title равен Save, а кнопка отключена.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Что показывается до и после одного клика?\n\n```\nfunction App() {\n  const [n, setN] = useState(1);\n  return (\n    <>\n      <p>{n * 2}</p>\n      <button onClick={() => setN(n + 1)}>Next</button>\n    </>\n  );\n}\n```",
    "options": [
      "1, а после клика 2",
      "4, а после клика 6",
      "2, а после клика 4",
      "Ничего до нажатия клавиши"
    ],
    "correctIndex": 2,
    "explanation": "Начальный абзац показывает 1 * 2 = 2, а один клик меняет n на 1 + 1 = 2, поэтому абзац затем показывает 4.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "useState",
      "events"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Когда массив зависимостей, переданный в useMemo, не изменяется между двумя рендерами одного и того же экземпляра компонента, что возвращает useMemo?",
    "options": [
      "Новое вычисленное значение от фабрики при каждом рендере",
      "Объект ref, чьё свойство current хранит кэшированное значение",
      "Значение, кэшированное с последнего рендера, когда зависимости изменились",
      "undefined до размонтирования компонента"
    ],
    "correctIndex": 2,
    "explanation": "useMemo повторно использует сохранённый результат фабрики, пока каждая зависимость равна предыдущей по Object.is. React может отбросить кэш, поэтому относитесь к нему как к оптимизации производительности, а не как к семантической гарантии.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Что возвращает useCallback, когда его массив зависимостей не изменяется между рендерами?",
    "options": [
      "Точную ту же ссылку на функцию, что и в предыдущем рендере",
      "Новую функцию с тем же телом при каждом рендере",
      "Логическое значение, указывающее, изменился ли обратный вызов",
      "Мемоизированную копию props компонента"
    ],
    "correctIndex": 0,
    "explanation": "useCallback кэширует саму идентичность функции, а не её результат. При неизменных зависимостях React возвращает ту же ссылку, что помогает мемоизированным дочерним компонентам пропускать повторные рендеры.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Какое утверждение о редьюсере, переданном в useReducer, верно?",
    "options": [
      "Он вызывается один раз при монтировании и никогда больше",
      "Он может изменять объект состояния на месте для улучшения производительности",
      "Он получает dispatch первым аргументом, а state — вторым",
      "Он получает текущее состояние и отправленное действие и возвращает следующее состояние"
    ],
    "correctIndex": 3,
    "explanation": "Редьюсер — это чистая функция от (state, action), производящая следующее состояние. React вызывает её во время рендера, когда было отправлено действие.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какое значение возвращает useContext для компонента, над которым нет подходящего Provider?",
    "options": [
      "null во всех случаях",
      "Значение по умолчанию, переданное в createContext",
      "Значение от ближайшего Provider независимо от идентичности контекста",
      "Пустой объект"
    ],
    "correctIndex": 1,
    "explanation": "Когда подходящего Provider нет, useContext читает значение по умолчанию, заданное в createContext. Если значение по умолчанию не было передано, результат будет undefined.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Какое правило применимо к пользовательским хукам?",
    "options": [
      "Их имена должны начинаться с use, и они могут безусловно вызывать другие хуки",
      "Они должны быть определены внутри функции компонента",
      "Их можно вызывать только из обработчиков событий",
      "Они разделяют один и тот же экземпляр состояния между всеми компонентами, которые их вызывают"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательские хуки — это функции, имена которых начинаются с use и которые могут вызывать другие хуки. Каждый вызов получает своё изолированное состояние; они повторно используют логику с состоянием, а не само состояние.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Для чего предназначен useId?",
    "options": [
      "Для генерации стабильных ключей для элементов отображаемых списков",
      "Для создания уникальных идентификаторов DOM, совпадающих при серверном и клиентском рендере",
      "Для создания уникального идентификатора для каждого вызова dispatch",
      "Для замены свойства key на фрагментах"
    ],
    "correctIndex": 1,
    "explanation": "useId генерирует идентификаторы, стабильные при гидратации, избегая несоответствий атрибутов доступности. Он не предназначен для ключей списков, которые должны браться из ваших данных.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Как useTransition меняет обновление состояния?",
    "options": [
      "Он откладывает обновление до размонтирования компонента",
      "Он отключает все повторные рендеры до конца сессии",
      "Он преобразует обновление в изменение ref",
      "Он помечает обновление как несрочное и открывает флаг isPending"
    ],
    "correctIndex": 3,
    "explanation": "startTransition из useTransition помечает обновления как несрочные, чтобы React мог прерывать их в пользу ввода пользователя. isPending сообщает, что переход всё ещё продолжается.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какое место вызова соблюдает Правила хуков?",
    "options": [
      "Вызов хука внутри цикла, итерирующегося по props",
      "Вызов хука на верхнем уровне функционального компонента",
      "Вызов хука внутри вложенного блока if",
      "Вызов хука внутри метода render классового компонента"
    ],
    "correctIndex": 1,
    "explanation": "Хуки необходимо вызывать на верхнем уровне функциональных компонентов или пользовательских хуков, никогда внутри условий, циклов или вложенных функций. Стабильный порядок вызовов позволяет React связывать состояние с компонентом.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Что происходит на фазе рендера по сравнению с фазой фиксации?",
    "options": [
      "Рендер пишет в DOM, а фаза фиксации вызывает компоненты",
      "Рендер вызывает компоненты для построения дерева элементов, а фаза фиксации применяет изменения DOM и запускает эффекты",
      "Рендер выполняет только эффекты, а фаза фиксации только вычисляет стили",
      "Рендер и фаза фиксации — это одно и то же синхронное действие с разными названиями"
    ],
    "correctIndex": 1,
    "explanation": "Рендер вызывает ваши компоненты, и React примиряет полученные деревья элементов, не касаясь DOM. Затем фаза фиксации применяет изменения хоста и запускает эффекты макета и пассивные эффекты.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "fiber"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Когда React сохраняет состояние компонента при примирении?",
    "options": [
      "Когда элемент на той же позиции имеет тот же тип и ключ",
      "Всякий раз, когда тело функции компонента не изменяется",
      "Только когда у компонента нет props",
      "Когда родительский компонент является классовым компонентом"
    ],
    "correctIndex": 0,
    "explanation": "React сопоставляет дочерние элементы по позиции, типу и ключу. Совпадающие элементы повторно используют существующий fiber и состояние; изменение типа или ключа размонтирует предыдущее поддерево.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что такое Fiber во внутренних механизмах React?",
    "options": [
      "Узел DOM, созданный createPortal",
      "Специальный хук для отмены ожидающих переходов",
      "Браузерный API, планирующий кадры анимации",
      "Единица работы, представляющая экземпляр компонента со ссылками на дочерний, соседний и родительский fiber-узлы"
    ],
    "correctIndex": 3,
    "explanation": "Fibers — это узлы инкрементного дерева рендера React, каждый из которых хранит состояние компонента, ожидающие props и указатели на связанные fiber-узлы. Такая структура позволяет React приостанавливать и возобновлять работу рендера.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "reconciliation"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какой шаблон обновлений автоматически батчится React 18?",
    "options": [
      "Только обновления внутри обработчиков событий React",
      "Обновления внутри промисов, таймаутов, нативных обработчиков и событий React",
      "Только обновления, выполняемые на фазе фиксации",
      "Обновления, сделанные напрямую в свойство current у ref"
    ],
    "correctIndex": 1,
    "explanation": "Автоматический батчинг в React 18 охватывает обновления в промисах, setTimeout, нативных обработчиках событий и событиях React. Все обновления в одном тике сбрасываются вместе в одном рендере.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Что StrictMode делает в разработке?",
    "options": [
      "Он удаляет все эффекты из продакшен-бандла",
      "Он превращает каждый компонент в серверный компонент",
      "Он дважды вызывает рендеры, инициализаторы состояния, а также настройку и очистку эффектов, чтобы выявить нечистый код",
      "Он автоматически добавляет ключи элементам списков"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode работает только в разработке и намеренно повторно запускает жизненные циклы рендера и эффектов, чтобы побочные эффекты в рендере или отсутствующая очистка стали заметны. В продакшен-сборках он не оказывает влияния.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Какое утверждение о порталах, созданных с помощью createPortal, верно?",
    "options": [
      "Дочерние элементы вставляются в другой узел DOM, но события всплывают через дерево React",
      "Дочерние элементы рендерятся в отдельный корень React с изолированным контекстом",
      "Порталы полностью обходят примирение React",
      "Содержимое портала не может получать события клика"
    ],
    "correctIndex": 0,
    "explanation": "createPortal помещает дочерние элементы в другой контейнер DOM, пока они остаются частью того же дерева React. Поэтому всплытие событий и контекст следуют иерархии React, а не иерархии DOM.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Какие ошибки может перехватить граница обработки ошибок?",
    "options": [
      "Ошибки, выброшенные в обработчиках событий",
      "Ошибки, выброшенные в асинхронных обратных вызовах",
      "Ошибки, выброшенные самой границей",
      "Ошибки, выброшенные при рендере её дочерних компонентов"
    ],
    "correctIndex": 3,
    "explanation": "Классовые границы обработки ошибок перехватывают ошибки в рендере, жизненном цикле и конструкторах потомков через getDerivedStateFromError и componentDidCatch. Они не перехватывают ошибки обработчиков событий или асинхронные ошибки.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Когда выполняется функция, переданная в useState в качестве ленивого инициализатора?",
    "options": [
      "При каждом рендере до того, как React сравнит зависимости",
      "Только при начальном монтировании этого состояния",
      "Всякий раз, когда компонент получает новые props",
      "Только внутри useEffect после первой фиксации"
    ],
    "correctIndex": 1,
    "explanation": "React вызывает ленивый инициализатор один раз при монтировании и сохраняет его результат как начальное состояние. Последующие рендеры игнорируют функцию, что делает дорогую инициализацию дешёвой.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Когда выполняется функция очистки useEffect?",
    "options": [
      "Сразу после тела эффекта при той же фиксации",
      "Только при закрытии приложения",
      "Перед повторным запуском эффекта из-за изменившихся зависимостей и при размонтировании",
      "На фазе рендера до фиксации"
    ],
    "correctIndex": 2,
    "explanation": "React выполняет очистку перед повторным запуском эффекта, чьи зависимости изменились, и ещё раз при размонтировании компонента. Это позволяет корректно освобождать подписки и таймеры.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Каков эффект присваивания в ref.current во время рендера?",
    "options": [
      "Само по себе это не планирует повторный рендер",
      "Это всегда запускает немедленный повторный рендер",
      "Это сбрасывает состояние компонента",
      "Это выбрасывает ошибку, потому что refs неизменны"
    ],
    "correctIndex": 0,
    "explanation": "Refs — это изменяемые контейнеры вне потока данных рендера. Запись в ref.current не уведомляет React, поэтому интерфейс не обновится, если отдельный рендер не вызовет изменение состояния.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Почему имя пользовательского компонента в JSX должно начинаться с заглавной буквы?",
    "options": [
      "JavaScript запрещает имена функций со строчной буквы",
      "Теги со строчной буквы зарезервированы для хостовых элементов, таких как div",
      "Заглавные имена требуются для работы хуков",
      "React поддерживает только имена CSS-классов с заглавной буквы"
    ],
    "correctIndex": 1,
    "explanation": "JSX рассматривает теги со строчной буквы как внутренние хостовые элементы, а теги с заглавной буквы — как привязки компонентов в области видимости. Запись <myComponent /> искала бы HTML-элемент с именем myComponent.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Во что современные преобразования JSX компилируют JSX?",
    "options": [
      "В необработанные строки HTML, вставляемые через innerHTML",
      "В вызовы функций рантайма jsx или jsxs, производящих элементы React",
      "В описание JSON, хранящееся в состоянии компонента",
      "В объекты стилей CSS-in-JS"
    ],
    "correctIndex": 1,
    "explanation": "С автоматическим рантаймом JSX превращается в вызовы jsx или jsxs из react/jsx-runtime. Результат — это обычный объект элемента React, описывающий хостовый элемент или компонент для рендера.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "rendering"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Какое утверждение о props верно?",
    "options": [
      "Дочерний компонент может изменять свои props, чтобы обновить родителя",
      "Props хранятся в ref и сохраняются во всех рендерах",
      "Props — это неизменяемые снимки, передаваемые от родителя к дочернему компоненту",
      "Props доступны только в классовых компонентах"
    ],
    "correctIndex": 2,
    "explanation": "Props — это входные данные компонента, и к ним следует относиться как к неизменным. Когда родителю нужно их изменить, он перерендеривается с новыми значениями, и дочерний компонент получает обновлённый снимок.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Что делает вызов preventDefault на синтетическом событии React?",
    "options": [
      "Останавливает действие браузера по умолчанию, например отправку формы",
      "Предотвращает достижение события родительскими компонентами",
      "Размонтирует компонент, обработавший событие",
      "Отменяет все обновления состояния, поставленные в очередь в этом обработчике"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault подавляет поведение браузера по умолчанию, например навигацию при отправке формы. Чтобы остановить распространение по дереву React, используйте вместо этого stopPropagation.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Что рендерит {count && <p>ready</p>}, когда count равен 0?",
    "options": [
      "Ничего, потому что 0 ложно",
      "Текст ready",
      "Строку 0 только в разработке",
      "Число 0"
    ],
    "correctIndex": 3,
    "explanation": "Оператор && возвращает сам ложный левый операнд, и React рендерит число 0. Используйте count > 0 && ..., чтобы случайно не отрендерить ноль.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Почему индекс массива — плохой ключ, когда элементы списка можно переупорядочивать?",
    "options": [
      "Индексы всегда являются строками, а React требует числа",
      "Ключ остаётся привязанным к позиции, поэтому React повторно использует неправильное состояние компонента",
      "React отклоняет числовые ключи во время выполнения",
      "Индексы разрешены только в серверных компонентах"
    ],
    "correctIndex": 1,
    "explanation": "Ключи идентифицируют элементы между рендерами. Когда порядок меняется, ключ-индекс указывает на другой элемент, поэтому React может сохранить состояние, принадлежащее старому элементу, или излишне перемонтировать узлы.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Какое поле ввода является управляемым компонентом?",
    "options": [
      "Поле ввода с defaultValue и без обработчика onChange",
      "Поле ввода, чьё значение читается из ref при отправке",
      "Поле ввода, чьё свойство value управляется состоянием и обновляется в onChange",
      "Поле ввода, отрендеренное внутри серверного компонента"
    ],
    "correctIndex": 2,
    "explanation": "Управляемое поле ввода получает текущее значение из состояния React и обновляет это состояние через onChange. React при этом всегда владеет значением.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Что предоставляет свойство children?",
    "options": [
      "JSX, вложенный между открывающим и закрывающим тегами компонента",
      "Список всех хуков, используемых компонентом",
      "Отображаемое имя компонента в DevTools",
      "Ссылку на родительский узел DOM"
    ],
    "correctIndex": 0,
    "explanation": "children — это специальное свойство, содержащее вложенный JSX, переданный родителем. Оно позволяет компонентам компоноваться без явного именования каждого фрагмента содержимого.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Какой атрибут поддерживается на Fragment?",
    "options": [
      "className",
      "style",
      "id",
      "key"
    ],
    "correctIndex": 3,
    "explanation": "Фрагменты группируют дочерние элементы, не создавая узла DOM, поэтому значимым является только key, например при рендере списка фрагментов. Атрибуты DOM должны располагаться на настоящих элементах внутри.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Что React.Children.toArray делает с возвращаемыми дочерними элементами?",
    "options": [
      "Сортирует дочерние элементы по алфавиту по текстовому содержимому",
      "Выпрямляет и присваивает каждому дочернему элементу стабильные префиксные ключи",
      "Преобразует каждый дочерний элемент в обычную строку",
      "Удаляет все дочерние элементы null и сохраняет исходные ключи без изменений"
    ],
    "correctIndex": 1,
    "explanation": "Children.toArray выпрямляет вложенные массивы и присваивает ключи каждому дочернему элементу верхнего уровня, чтобы они оставались стабильными при перемещении. Он также отбрасывает записи null и undefined.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Почему хуки опираются на порядок вызовов?",
    "options": [
      "Потому что React хранит состояние хука по имени функции хука",
      "Потому что React хранит состояние хука в связанном списке по позиции в fiber",
      "Потому что JavaScript не разрешает вложенные функции",
      "Потому что хуки допустимы только внутри методов render классовых компонентов"
    ],
    "correctIndex": 1,
    "explanation": "React отслеживает состояние хуков по порядку, в котором хуки вызываются во время рендера. Изменение этого порядка заставляет более поздний хук читать слот состояния другого хука, поэтому места вызовов должны быть безусловными.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Как React.memo решает пропустить повторный рендер?",
    "options": [
      "Он сравнивает props поверхностным равенством",
      "Он сравнивает отрендеренный DOM глубоким равенством",
      "Он пропускает только компоненты, не использующие состояние",
      "Он кэширует возвращаемое значение компонента навсегда"
    ],
    "correctIndex": 0,
    "explanation": "React.memo оборачивает компонент и выходит рано, когда новые props поверхностно равны предыдущим. В качестве второго аргумента можно передать пользовательскую функцию сравнения.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Когда потребители useContext перерендериваются?",
    "options": [
      "Всякий раз, когда любой компонент в приложении перерендеривается",
      "Только когда Provider размонтируется",
      "Когда значение Provider изменяется по сравнению Object.is",
      "Никогда, потому что значения контекста статичны"
    ],
    "correctIndex": 2,
    "explanation": "React перерендеривает потребителей, когда значение Provider меняет идентичность по Object.is. Поэтому передача свежесозданного объекта в качестве value будет перерендеривать их при каждом рендере родителя.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
    {
    "id": 132,
    "type": "theoretical",
    "question": "Дочерний компонент инициализирует локальное состояние из prop userId, и при изменении userId старое состояние нужно отбросить и переинициализировать. Какой подход сбрасывает состояние, не копируя props в состояние в эффекте?",
    "options": [
      "Копировать prop в состояние с помощью useEffect при каждом изменении userId",
      "Рендерить дочерний компонент с key={userId}, чтобы React смонтировал новый экземпляр для нового userId",
      "Изменять prop во время рендера, чтобы сохранить новое значение",
      "Читать и увеличивать ref во время рендера, чтобы отслеживать новый userId"
    ],
    "correctIndex": 1,
    "explanation": "Смена key размонтирует старый экземпляр и монтирует новый, поэтому инициализаторы useState запускаются снова для нового userId. Это позволяет избежать эффекта, который копирует prop и рендерит один раз с устаревшим состоянием.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "state",
      "rendering"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Какое обновление состояния является неизменным (immutable)?",
    "options": [
      "state.items.push(newItem); setState(state)",
      "setState({ ...state, items: state.items })",
      "setState({ ...state, items: [...state.items, newItem] })",
      "state.count++"
    ],
    "correctIndex": 2,
    "explanation": "Неизменное обновление создаёт новые копии изменяемых объектов или массивов. React опирается на новые ссылки, чтобы обнаружить произошедшее обновление состояния.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Что Suspense отображает, пока дочерний компонент приостанавливается?",
    "options": [
      "Пустую страницу до разрешения промиса",
      "Запасной вариант границы обработки ошибок",
      "Предыдущий зафиксированный интерфейс без индикатора",
      "Свойство fallback до тех пор, пока дочерний компонент не сможет отрендериться"
    ],
    "correctIndex": 3,
    "explanation": "Suspense показывает свой fallback, пока потомок читает неготовый thenable. Как только ресурс разрешится, React рендерит содержимое дочернего компонента и скрывает fallback.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Что React.lazy требует от своего динамического импорта?",
    "options": [
      "Модуль с именованным экспортом под названием Component",
      "Модуль, экспортирующий компонент по умолчанию",
      "Модуль, экспортирующий объект JSON",
      "Модуль без экспортов"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy принимает функцию, возвращающую промис, который разрешается в модуль с экспортом по умолчанию. Экспортируемое значение должно быть компонентом React.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какой API недоступен в серверном компоненте React (React Server Component)?",
    "options": [
      "async await",
      "fetch",
      "useState",
      "Композиция JSX"
    ],
    "correctIndex": 2,
    "explanation": "Серверные компоненты выполняются только на сервере и не могут использовать интерактивное состояние или эффекты, такие как useState и useEffect. Они могут быть асинхронными и могут напрямую получать данные.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какая серверная функция React DOM создаёт строку HTML для начального рендера?",
    "options": [
      "hydrateRoot",
      "createRoot",
      "flushSync",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString рендерит дерево React в строку HTML на сервере. Эффекты не выполняются во время серверного рендера, поэтому в рендере нельзя использовать API, предназначенные только для браузера.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
    {
    "id": 138,
    "type": "theoretical",
    "question": "Вы передаёте callback onRecoverableError в hydrateRoot. Когда этот callback вызывается для разметки, отрендеренной на сервере?",
    "options": [
      "Только когда компонент выбрасывает ошибку во время начального серверного рендера",
      "При каждой успешной гидратации, чтобы сообщить время",
      "Когда React сталкивается с восстанавливаемой ошибкой гидратации, например разметкой, не соответствующей серверному HTML",
      "Когда пользователь покидает страницу"
    ],
    "correctIndex": 2,
    "explanation": "onRecoverableError получает ошибки, от которых React может восстановиться во время гидратации, например несовпадение текста или разметки с серверным HTML. Затем React переходит к клиентскому рендеру затронутого содержимого и сообщает об ошибке через callback.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Какую функциональность Vite предоставляет для разработки на React?",
    "options": [
      "Автоматические границы обработки ошибок",
      "Замену виртуального DOM",
      "Встроенный сервер GraphQL",
      "Быстрый dev-сервер с горячей заменой модулей и Fast Refresh"
    ],
    "correctIndex": 3,
    "explanation": "Vite отдаёт модули нативно во время разработки и интегрирует React Fast Refresh, чтобы правки компонентов появлялись без полной перезагрузки. Продакшен-сборки собираются с помощью Rollup.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
    {
    "id": 140,
    "type": "theoretical",
    "question": "Вы записываете взаимодействие в Profiler React DevTools, и компонент отображается длинной полосой на flame graph. Что Profiler сообщает об этом коммите?",
    "options": [
      "Сколько длился коммит и какие компоненты отрендерились за это время, а Highlight updates подсвечивает только что обновившиеся компоненты",
      "Только итоговый HTML, отправленный сервером",
      "Какие CSS-правила вызвали перерисовку браузера",
      "Какие запросы к базе данных выполнялись во время взаимодействия"
    ],
    "correctIndex": 0,
    "explanation": "Flame graph в Profiler показывает длительность рендера каждого компонента для записанного коммита, а Highlight updates подсвечивает отрендеренные компоненты. Это помогает найти, почему компонент перерендерился и насколько это дорого.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какая утилита гарантирует, что обновления React сброшены перед утверждениями в тестах?",
    "options": [
      "ErrorBoundary",
      "act",
      "Suspense",
      "React.memo"
    ],
    "correctIndex": 1,
    "explanation": "Вспомогательная функция act оборачивает код рендера и взаимодействия, чтобы React сбросил обновления состояния и эффекты до продолжения теста. Она предотвращает предупреждения об обновлениях вне act.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Чем startTransition отличается от обычного обновления состояния?",
    "options": [
      "Он помечает обновление как несрочное, чтобы React мог его прервать",
      "Он выполняет обновление синхронно внутри обработчика события",
      "Он сохраняет новое состояние в ref вместо state",
      "Он работает только в классовых компонентах"
    ],
    "correctIndex": 0,
    "explanation": "startTransition оборачивает обновление, помечая его как несрочное, позволяя React сохранять отзывчивость интерфейса. Срочные обновления, такие как ввод текста, могут прервать текущий переход.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Что такое обратный вызов ref (callback ref)?",
    "options": [
      "Ref, созданный с помощью useRef, который хранит узел DOM",
      "Хук, отменяющий ожидающие эффекты",
      "Обработчик событий, прикреплённый к порталу",
      "Функция, переданная как ref, которую React вызывает с элементом при монтировании и с null при размонтировании"
    ],
    "correctIndex": 3,
    "explanation": "Callback ref — это функция, которую React вызывает с элементом DOM при его присоединении и с null при отсоединении. Она позволяет коду выполняться напрямую при монтировании и размонтировании узла.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Какая пара свойств делает текстовое поле ввода управляемым?",
    "options": [
      "defaultValue и onBlur",
      "value и onChange",
      "ref и onFocus",
      "children и onClick"
    ],
    "correctIndex": 1,
    "explanation": "Управляемое поле ввода получает текущее значение через свойство value и сообщает об изменениях через onChange. Тогда состояние React становится единственным источником истины для поля.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Что происходит, когда элемент на заданной позиции меняет тип с div на span?",
    "options": [
      "div стилизуется как span, и состояние сохраняется",
      "Элемент автоматически перемещается в портал",
      "React размонтирует старое поддерево, и его состояние теряется",
      "React выбрасывает ошибку примирения"
    ],
    "correctIndex": 2,
    "explanation": "Другой тип элемента означает, что старое дерево fiber нельзя повторно использовать, поэтому React разрушает предыдущее поддерево и строит новое. Любое состояние внутри отбрасывается.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Сколько рендеров вызывают два вызова setState внутри одного обработчика события React 18?",
    "options": [
      "Один рендер с применением обоих обновлений",
      "Два отдельных рендера",
      "Ноль рендеров до следующего события",
      "Десять рендеров"
    ],
    "correctIndex": 0,
    "explanation": "React 18 батчит все обновления состояния, происходящие в одном событии, даже в нескольких компонентах. Они обрабатываются вместе в одном проходе рендера.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Почему функция рендера может вызываться дважды в разработке?",
    "options": [
      "Потому что StrictMode намеренно проверяет нечистый рендер",
      "Потому что React кэширует props только в продакшене",
      "Потому что каждый компонент рендерится дважды для измерения производительности",
      "Потому что в списке отсутствуют ключи"
    ],
    "correctIndex": 0,
    "explanation": "StrictMode повторно вызывает функции рендера в разработке, чтобы выявить побочные эффекты и недетерминированный вывод. Этот двойной вызов не происходит в продакшен-сборках.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Какой плагин линтинга обеспечивает соблюдение Правил хуков во время сборки?",
    "options": [
      "eslint-plugin-react-hooks",
      "только eslint-plugin-jsx-a11y",
      "Только компилятор TypeScript",
      "Vite-плагин react-snapshot"
    ],
    "correctIndex": 0,
    "explanation": "eslint-plugin-react-hooks предоставляет проверки rules-of-hooks и exhaustive-deps. Он выявляет условные вызовы хуков и отсутствующие зависимости эффектов во время разработки.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Является ли useMemo семантической гарантией того, что кэш никогда не будет отброшен?",
    "options": [
      "Да, React обещает, что значение будет вычислено ровно один раз",
      "Да, но только внутри StrictMode",
      "Нет, React может отбросить кэшированное значение и пересчитать его",
      "Нет, потому что useMemo всегда пересчитывает значение при каждом рендере"
    ],
    "correctIndex": 2,
    "explanation": "React документирует useMemo как оптимизацию производительности, а не как гарантию. React может решить забыть кэшированные значения, например после нехватки памяти или внеэкранной работы.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Когда useCallback наиболее полезен?",
    "options": [
      "Когда стабильный обратный вызов передаётся мемоизированному дочернему компоненту, сравнивающему props",
      "Когда значение читается из DOM",
      "Когда определяется локальная константа компонента",
      "Когда рендерятся серверные компоненты"
    ],
    "correctIndex": 0,
    "explanation": "useCallback сохраняет ссылку на функцию между рендерами, чтобы дочерний компонент, обёрнутый в React.memo, мог пропускать повторные рендеры. Без этой стабильной идентичности дочерний компонент видел бы новый prop каждый раз.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\nНачиная с 0, какой текст появится после двух кликов?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Каждый клик читает текущее n и ставит в очередь n + 1, поэтому отображаемое значение продвигается от 0 к 1, а затем к 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "```\nfunction r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\n```\n\nКакое число показывается после одного клика?",
    "options": [
      "5",
      "6",
      "1",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Редуктор получает состояние 5 и действие inc, возвращая 6. React повторно рендерится с этим новым состоянием.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "```\nfunction App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\n```\n\nЕсли a остаётся равным 3, а label меняется дважды, сколько раз выполнится фабрика memo за три рендера?",
    "options": [
      "Один раз",
      "Два раза",
      "Три раза",
      "Ноль раз"
    ],
    "correctIndex": 0,
    "explanation": "В списке зависимостей указано только a, поэтому изменение label не инвалидирует кэшированное значение. Фабрика выполняется один раз при первом рендере.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\nПосле изменения n с 0 на 1 какое утверждение о cb истинно?",
    "options": [
      "cb — та же ссылка и по-прежнему возвращает 0",
      "cb — та же ссылка и возвращает 1",
      "cb — новая ссылка и возвращает 1",
      "cb становится undefined"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку n является зависимостью, обратный вызов пересоздаётся при изменении n. Новое замыкание захватывает обновлённое значение 1.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\n```\n\nКакой текст рендерит Child?",
    "options": [
      "light",
      "dark",
      "undefined",
      "C"
    ],
    "correctIndex": 1,
    "explanation": "useContext читает значение ближайшего подходящего Provider, здесь это dark. Значение по умолчанию из createContext используется только тогда, когда подходящий Provider отсутствует.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "```\nfunction useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\n```\n\nЧто показывается после одного клика?",
    "options": [
      "0",
      "1",
      "2",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательский хук владеет собственным слотом состояния. Вызов inc увеличивает n с 0 до 1, поэтому кнопка показывает 1.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "```\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```\n\nКогда рендерятся два компонента Field, какое утверждение об id истинно?",
    "options": [
      "Оба id — пустые строки",
      "Оба id одинаковы для экономии места в DOM",
      "Каждый Field получает уникальный id, который остаётся тем же при гидратации на клиенте",
      "id меняются при каждом повторном рендере"
    ],
    "correctIndex": 2,
    "explanation": "useId создаёт отдельный id для каждого экземпляра компонента и гарантирует одинаковый id на сервере и клиенте. Он предназначен для атрибутов доступности.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\n```\n\nПока переход ожидается, что может показывать кнопка?",
    "options": [
      "busy, пока по-прежнему отображается старый список",
      "новую длину немедленно и никогда busy",
      "ошибку, потому что start не может оборачивать setList",
      "ничего, поскольку переходы скрывают весь UI"
    ],
    "correctIndex": 0,
    "explanation": "isPending становится true, пока несрочное обновление выполняется, поэтому кнопка может показывать busy. Зафиксированный список по-прежнему хранит старое значение, пока переход не завершится.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "```\nfunction App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\n```\n\nЧто происходит, когда ok меняется с true на false?",
    "options": [
      "рендерится none как обычно",
      "рендерится 0 навсегда",
      "React игнорирует изменение пропа",
      "React сообщает об ошибке порядка хуков, потому что вызывается меньше хуков"
    ],
    "correctIndex": 3,
    "explanation": "Условный вызов хука меняет порядок вызовов хуков между рендерами. React обнаруживает несоответствие и выбрасывает ошибку недопустимого порядка хуков.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\n```\n\nКаков порядок записей в консоли при начальном монтировании?",
    "options": [
      "сначала effect, затем render",
      "сначала render, затем effect",
      "только effect",
      "только render"
    ],
    "correctIndex": 1,
    "explanation": "Тело компонента выполняется во время фазы рендера и записывает сообщение первым. Пассивные эффекты выполняются после commit, поэтому effect записывается вторым.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "useEffect"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nПосле setItems([\"X\", \"A\", \"B\"]) что происходит с узлами li в DOM?\n```",
    "options": [
      "Все три узла li пересоздаются",
      "Ни один узел DOM вообще не меняется",
      "Первые два узла li переиспользуются с новым текстом, и создаётся третий",
      "React выбрасывает ошибку ключа"
    ],
    "correctIndex": 2,
    "explanation": "Индексные ключи 0 и 1 по-прежнему существуют, поэтому React обновляет их текст с A на X и с B на A. Новый li вставляется для нового ключа 2.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\n```\n\nСколько рендеров вызывает один клик в React 18?",
    "options": [
      "Один",
      "Два",
      "Три",
      "Ноль"
    ],
    "correctIndex": 0,
    "explanation": "React 18 объединяет оба обновления из одного события в один рендер. Кнопка в итоге показывает 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\nСколько рендеров даёт тайм-аут в React 18?",
    "options": [
      "Ноль",
      "Один",
      "Два",
      "Четыре"
    ],
    "correctIndex": 1,
    "explanation": "Автоматическое объединение также применяется внутри обратных вызовов setTimeout. Оба вызова set применяются за один рендер с показом 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\nЧто выведет StrictMode в режиме разработки при начальном монтировании?",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode в режиме разработки имитирует unmount и remount, поэтому настройка эффекта выполняется, затем очистка, а затем настройка снова.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\n```\n\nКуда помещается элемент p и куда всплывают его клики?",
    "options": [
      "В корневой div и только по дереву DOM",
      "В document.body и вне дерева React",
      "В document.body, но по дереву компонентов React",
      "Никуда, пока не будет создан корневой элемент портала"
    ],
    "correctIndex": 2,
    "explanation": "Узел DOM добавляется в document.body, но распространение событий следует иерархии компонентов React, поэтому предки Modal по-прежнему получают клик.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "```\nclass B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\n```\n\nЕсли дочерний элемент B выбрасывает ошибку во время рендера, что появляется?",
    "options": [
      "вывод дочернего элемента в любом случае",
      "fallback",
      "неперехваченная ошибка без UI",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError устанавливает состояние во время рендера ошибки, поэтому граница рендерит запасной UI вместо неуспешного поддерева дочернего элемента.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "```\nfunction App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\n```\n\nЧто содержит div?",
    "options": [
      "число 0",
      "Ничего",
      "текст hi",
      "пустой элемент p"
    ],
    "correctIndex": 0,
    "explanation": "Выражение && вычисляется в 0, поскольку 0 ложно, и React рендерит числовое значение 0 как текст.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\n```\n\nКакое сообщение в консоли выводит React?",
    "options": [
      "Никакого сообщения",
      "Предупреждение о недопустимом HTML",
      "Предупреждение, что каждому дочернему элементу нужен уникальный проп key",
      "Предупреждение об отсутствующем состоянии"
    ],
    "correctIndex": 2,
    "explanation": "Элементам из map нужен стабильный проп key. React в режиме разработки предупреждает, что каждый дочерний элемент в списке должен иметь уникальный key.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "rendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <><td>A</td><td>B</td></>;\n}\n```\n\nКакой дополнительный элемент DOM это рендерит?",
    "options": [
      "обёртка div",
      "обёртка span",
      "элемент фрагмента",
      "Никакой; создаются только два элемента td"
    ],
    "correctIndex": 3,
    "explanation": "Фрагменты позволяют возвращать несколько соседних элементов без создания хост-элемента, поэтому в DOM существуют только два узла td.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\nПосле того как пользователь вводит x, что истинно?",
    "options": [
      "v остаётся пустым, потому что React игнорирует ввод",
      "v становится x, и input отображает x",
      "input отображает x, но v остаётся пустым",
      "React выбрасывает ошибку, потому что value должно быть числом"
    ],
    "correctIndex": 1,
    "explanation": "onChange копирует введённое значение в состояние, и следующий рендер передаёт это значение обратно через проп value, сохраняя синхронизацию input и состояния.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\n```\n\nЧто происходит при отправке?",
    "options": [
      "Страница переходит и выводит go",
      "Страница перезагружается без вывода",
      "Перехода по умолчанию не происходит, и выводится go",
      "Кнопка отключается"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault отменяет отправку формы браузером, и обработчик по-прежнему выполняет собственный код, выводя go.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "```\nfunction Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\n```\n\nЧто это рендерит и что не меняется?",
    "options": [
      "Рендерит 5 и изменяет проп родителя на 5",
      "Рендерит 1 и выбрасывает ошибку",
      "Рендерит 5 в этом рендере, а проп родителя остаётся равным 1",
      "Ничего не рендерит"
    ],
    "correctIndex": 2,
    "explanation": "Присваивание локального параметра меняет вывод этого рендера, но пропсы — это значения, передаваемые от родителя, и проп родителя остаётся равным 1.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nКакое число появляется после одного клика?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Оба вызова используют одно и то же захваченное значение n = 0, поэтому каждый ставит в очередь 1. Итоговое состояние равно 1, а не 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nКакое число появляется после одного клика?",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Функциональные обновляющие функции получают последнее состояние из очереди, поэтому два приращения компонуются в 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```\n\nКогда выполняется тело эффекта?",
    "options": [
      "Перед каждым рендером",
      "Только при unmount",
      "После commit, когда n изменился",
      "Никогда, потому что зависимость — число"
    ],
    "correctIndex": 2,
    "explanation": "Эффект выполняется после первого commit и снова после любого commit, где n отличается от предыдущего рендера. Он записывает последнее n в заголовок документа.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\nПосле двух кликов что записывается и что отображается?",
    "options": [
      "Записывается 1, затем 2, а кнопка по-прежнему показывает 0",
      "Записывается 1, затем 2, и кнопка показывает 2",
      "Ничего не записывается, и показывается 0",
      "Выбрасывается ошибка, потому что ref нельзя менять"
    ],
    "correctIndex": 0,
    "explanation": "Изменения ref не ставят рендер в очередь, поэтому журналы продвигаются, а кнопка продолжает отображать значение, захваченное при последнем рендере.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\n```\n\nПосле одного клика что истинно о состоянии?",
    "options": [
      "Тот же объект был изменён, и рендеры пропускаются",
      "Состояние становится undefined",
      "Сохраняется новый объект, и кнопка показывает 2",
      "React выбрасывает ошибку, потому что объекты не могут быть состоянием"
    ],
    "correctIndex": 2,
    "explanation": "Спред создаёт свежий объект, который React видит как новое значение состояния. Компонент повторно рендерится и показывает 2.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\nconst C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\n```\n\nПосле переключения flag записывается ли child снова?",
    "options": [
      "Да, потому что каждый рендер родителя повторно рендерит дочерние элементы",
      "Да, потому что memo работает только в классовых компонентах",
      "Нет, потому что фрагмент перемонтирует дочерний элемент",
      "Нет, потому что проп n поверхностно равен"
    ],
    "correctIndex": 3,
    "explanation": "React.memo поверхностно сравнивает новые пропсы со старыми. Поскольку n по-прежнему равен 1, рендер дочернего элемента пропускается и запись не появляется.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\nЧто происходит с потребителями C при обновлении состояния?",
    "options": [
      "Они никогда не повторно рендерятся",
      "Они повторно рендерятся, потому что value — новый объект при каждом рендере",
      "Они повторно рендерятся только если n используется внутри них",
      "Они выбрасывают ошибку контекста"
    ],
    "correctIndex": 1,
    "explanation": "Новый литерал объекта создаётся при каждом рендере, поэтому значение Provider меняется по Object.is. React повторно рендерит всех потребителей этого контекста.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\n```\n\nПока модуль Panel ещё загружается, что показывается?",
    "options": [
      "Ничего",
      "Запасной вариант границы ошибки",
      "load",
      "Закэшированный предыдущий Panel"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy приостанавливается, пока динамический импорт не разрешится, а ближайшая граница Suspense показывает свой запасной вариант — текст load.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nЕсли Panel.js экспортирует только export function Panel(), что происходит при рендере Lazy?\n```",
    "options": [
      "Это работает, потому что lazy принимает именованные экспорты",
      "React трактует это как серверный компонент",
      "React автоматически оборачивает именованные экспорты",
      "Происходит ошибка, потому что требуется экспорт по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy разрешает модуль и читает его экспорт по умолчанию. Модуль только с именованным экспортом не удовлетворяет этому контракту.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\nЕсли серверный HTML и клиентская разметка различаются по текстовому содержимому, что делает React в режиме разработки?",
    "options": [
      "Он молча заменяет весь документ",
      "Он сообщает о предупреждении о несоответствии гидратации и может исправить текст",
      "Он выбрасывает синтаксическую ошибку во время сборки",
      "Он пропускает все обработчики событий"
    ],
    "correctIndex": 1,
    "explanation": "Несоответствие гидратации даёт предупреждение в режиме разработки, и React может исправить затронутое текстовое содержимое. Совпадающая разметка избегает предупреждения.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\n```\n\nКакое утверждение об этом вызове истинно?",
    "options": [
      "Обратные вызовы useEffect выполняются после renderToString",
      "Результат — строка HTML, и эффекты не выполняются",
      "Результат — дерево элементов React",
      "Результат включает обработчики событий в виде встроенного JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "renderToString создаёт строку HTML на сервере. Эффекты работают только на клиенте и никогда не выполняются во время этого вызова.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "```\nasync function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\n```\n\nКакое утверждение о Page как серверном компоненте истинно?",
    "options": [
      "Его нужно обернуть в Suspense, чтобы использовать fetch",
      "Он не может возвращать JSX",
      "Он должен вызывать useState, чтобы читать данные",
      "Он может ожидать данные на сервере и не может использовать useState"
    ],
    "correctIndex": 3,
    "explanation": "Серверные компоненты могут быть асинхронными и напрямую ожидать данные на сервере, но не могут использовать интерактивные хуки, такие как useState.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "```\nact(() => {\n  root.render(<App />);\n});\n```\n\nКакова главная цель оборачивания рендера в act в тестах?",
    "options": [
      "Отключить StrictMode",
      "Сбросить обновления React перед утверждениями",
      "Создать корневой элемент портала",
      "Мемоизировать компонент"
    ],
    "correctIndex": 1,
    "explanation": "act гарантирует, что вся запланированная работа React, включая эффекты, сбросится перед продолжением теста. Утверждения затем наблюдают зафиксированный UI.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nКак трактуется обновление setPage(2)?\n```",
    "options": [
      "Оно отбрасывается",
      "Оно выполняется синхронно до возврата обработчика клика",
      "Оно превращается в запись в ref",
      "Оно несрочное и может быть прервано более новым вводом"
    ],
    "correctIndex": 3,
    "explanation": "startTransition помечает обновление состояния как несрочное, поэтому React может прервать его, если поступит более срочное обновление.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\n```\n\nВ чём проблема этого кода?",
    "options": [
      "Кнопки не могут иметь функций в качестве пропов",
      "useFetch вызывается вне пути вызова компонента или пользовательского хука, поэтому React сообщает о недопустимом вызове хука",
      "setD никогда не используется, поэтому это синтаксическая ошибка",
      "React трактует useFetch как серверный компонент"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик события не является путём рендера компонента или пользовательского хука. Вызов useState оттуда нарушает Правила хуков.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "```\nfunction App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\n```\n\nЧто здесь не так?",
    "options": [
      "useId всегда возвращает одну и ту же строку",
      "React отклоняет элементы li внутри ul",
      "Хук вызывается в цикле, а useId не предназначен для ключей списка",
      "map требует числовой ключ"
    ],
    "correctIndex": 2,
    "explanation": "Хуки нельзя вызывать внутри цикла, а useId предназначен для id доступности, а не для ключей списка. Ключи должны браться из стабильных данных элементов.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks-rules"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\nПочему этот паттерн input не рекомендуется?",
    "options": [
      "Переходы вообще не могут вызывать setState",
      "Управляемым input нужны обязательные обновления, поэтому переход может сделать ввод вялым",
      "useTransition нельзя использовать со строками",
      "Input станет доступным только для чтения"
    ],
    "correctIndex": 1,
    "explanation": "Ввод должен срочно обновлять состояние, чтобы поле реагировало немедленно. Оборачивание этого обновления в переход может задержать отображаемое значение.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "controlled-components"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\nЧто показывает кнопка после клика?",
    "options": [
      "1",
      "Ошибку",
      "0, потому что обратный вызов сохраняет начальное n",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Пустой массив зависимостей сохраняет первый обратный вызов, замыкание которого захватило n = 0. Последующие рендеры по-прежнему показывают 0.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "```\nfunction App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\n```\n\nКак часто выполняется фабрика при повторных рендерах?",
    "options": [
      "Только один раз",
      "Никогда",
      "Через один рендер",
      "При каждом рендере, потому что объект зависимости новый каждый раз"
    ],
    "correctIndex": 3,
    "explanation": "Массив зависимостей содержит свежий литерал объекта при каждом рендере, который никогда не равен предыдущему по Object.is, поэтому useMemo пересчитывает значение.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "immutable-updates"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\n```\n\nКаково начальное отображаемое значение?",
    "options": [
      "0",
      "42",
      "null",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "useReducer вызывает третий аргумент как ленивый инициализатор при монтировании, поэтому начальное состояние равно 42, а не второму аргументу 0.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n```\n\nЧто рендерит Child?",
    "options": [
      "x",
      "null",
      "undefined",
      "Ошибку"
    ],
    "correctIndex": 0,
    "explanation": "При отсутствии подходящего Provider useContext возвращает значение по умолчанию, переданное в createContext, то есть x.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "```\nfunction Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\nПри клике на go записывается ли parent?",
    "options": [
      "Нет, потому что узел DOM кнопки находится вне div",
      "Нет, потому что порталы останавливают события",
      "Да, потому что события всплывают по дереву React",
      "Только в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Дочерние элементы портала остаются в дереве React под div, поэтому клик всплывает к обработчику div, даже несмотря на то, что узел DOM находится в document.body.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\n```\n\nОбёрнутый в границу ошибок, что происходит при клике?",
    "options": [
      "Граница рендерит свой запасной вариант",
      "React записывает предупреждение и продолжает",
      "Клик игнорируется",
      "Ошибка не перехватывается границей"
    ],
    "correctIndex": 3,
    "explanation": "Границы ошибок не перехватывают ошибки, выбрасываемые в обработчиках событий. Такие ошибки нужно обрабатывать локально с помощью try и catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\n```\n\nВ StrictMode в режиме разработки сколько раз init записывается при монтировании?",
    "options": [
      "Ноль раз",
      "Два раза",
      "Один раз",
      "Четыре раза"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode в режиме разработки дважды вызывает инициализаторы состояния, чтобы выявить нечистоту, поэтому инициализатор записывает дважды, хотя сохраняется только одно значение состояния.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useState"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\nСколько рендеров вызывает обратный вызов промиса в React 18?",
    "options": [
      "Один",
      "Два",
      "Три",
      "Ноль"
    ],
    "correctIndex": 0,
    "explanation": "Автоматическое объединение также охватывает обратные вызовы промисов, поэтому оба обновления применяются за один рендер с показом 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "```\nfunction App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\n```\n\nКогда flag меняется с true на false, что происходит с состоянием Counter?",
    "options": [
      "Оно сохраняется в span",
      "Оно перемещается в портал",
      "Оно отбрасывается, потому что тип элемента изменился",
      "Оно становится ref"
    ],
    "correctIndex": 2,
    "explanation": "Переключение с Counter на span меняет тип элемента на этой позиции, поэтому React размонтирует поддерево Counter и уничтожает его состояние.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "```\nfunction Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\n```\n\nЧто записывается во время фазы рендера?",
    "options": [
      "сначала child, затем parent",
      "только parent",
      "только child",
      "сначала parent, затем child"
    ],
    "correctIndex": 3,
    "explanation": "React сначала рендерит родителя, который затем рендерит своего дочернего элемента, поэтому записи появляются как parent, а затем child перед commit.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <SlowList />;\n}\n```\n\nЕсли SlowList рендерится внутри startTransition, что React может делать во время этого рендера?",
    "options": [
      "Навсегда отменить все будущие рендеры",
      "Ставить работу на паузу и возобновлять её на fiber, сохраняя текущий UI видимым",
      "Изменять DOM до завершения рендера",
      "Полностью пропускать рендер SlowList"
    ],
    "correctIndex": 1,
    "explanation": "Конкурентный рендер работает на fiber, позволяя React ставить несрочный рендер на паузу и возобновлять позже без показа частично обновлённого интерфейса.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Что рендерит Suspense, пока дочерний элемент приостанавливается во время своего начального рендера?",
    "options": [
      "Запасной вариант границы ошибки",
      "Предыдущий зафиксированный UI без индикатора",
      "Проп fallback",
      "Ничего, пока промис не будет отклонён"
    ],
    "correctIndex": 2,
    "explanation": "Во время начального рендера Suspense показывает свой запасной вариант, пока потомок не готов. Когда ожидаемый ресурс разрешится, React вместо этого рендерит содержимое дочернего элемента.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "К чему должен разрешиться промис, переданный в React.lazy?",
    "options": [
      "К модулю с именованным экспортом Component",
      "К модулю с экспортом по умолчанию, являющимся компонентом React",
      "К объекту JSON с отрендеренным HTML",
      "К модулю без экспортов"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy вызывает загрузчик и использует экспорт модуля по умолчанию в качестве компонента. Одного именованного экспорта недостаточно для этого контракта.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Почему передача свежего литерала объекта в качестве значения Provider может вызывать дополнительные повторные рендеры?",
    "options": [
      "Значения контекста всегда глубоко сравниваются и копируются",
      "Provider не могут принимать объектные значения",
      "Объектные значения превращаются в ref",
      "Новая идентичность объекта отличается по Object.is, поэтому потребители видят изменившееся значение"
    ],
    "correctIndex": 3,
    "explanation": "React сравнивает значения контекста с помощью Object.is. Новый литерал объекта при каждом рендере родителя — это новое значение, поэтому потребители повторно рендерятся, даже если поля идентичны.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Что возвращает useContext, когда над компонентом не существует подходящего Provider?",
    "options": [
      "Значение по умолчанию, переданное в createContext",
      "null в каждом случае",
      "Значение ближайшего Provider любого контекста",
      "Пустой объект"
    ],
    "correctIndex": 0,
    "explanation": "useContext откатывается к значению по умолчанию, переданному в createContext, когда подходящий Provider отсутствует. Если значение по умолчанию не задано, результат будет undefined.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Что происходит, когда ref.current присваивается во время обработчика события React?",
    "options": [
      "React немедленно повторно рендерит компонент",
      "React очищает всё состояние в компоненте",
      "Значение меняется без самостоятельной постановки рендера в очередь",
      "React выбрасывает ошибку, потому что ref доступны только для чтения"
    ],
    "correctIndex": 2,
    "explanation": "Ref — это изменяемые контейнеры вне потока данных рендера. Запись в ref.current не уведомляет React, поэтому для изменения UI нужно отдельное обновление состояния.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Что такое обратный вызов ref в React?",
    "options": [
      "Ref, который хранит функцию, но никогда не прикрепляется к DOM",
      "Функция, переданная как ref, которую React вызывает с узлом при прикреплении и с null при отсоединении",
      "Обработчик события, прикреплённый через портал",
      "Хук, который отменяет ожидающие эффекты"
    ],
    "correctIndex": 1,
    "explanation": "Обратный вызов ref позволяет React вызывать функцию при прикреплении и отсоединении узла DOM. Это полезно, когда код должен выполняться именно в этих точках жизненного цикла.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Куда следует поместить состояние, когда два соседних компонента нуждаются в одном значении?",
    "options": [
      "Отдельно внутри каждого соседнего компонента",
      "Внутри контейнера портала",
      "В переменной уровня модуля",
      "В их ближайшем общем родителе"
    ],
    "correctIndex": 3,
    "explanation": "Подъём состояния вверх означает хранение общего состояния в ближайшем общем предке. Родитель передаёт значение и обновляющую функцию вниз как пропсы, создавая единый источник правды.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Какая комбинация делает текстовый input управляемым?",
    "options": [
      "Проп value, управляемый состоянием, и обработчик onChange, который его обновляет",
      "Проп defaultValue без обработчика",
      "Ref, используемый для чтения input при отправке",
      "Атрибут readOnly без состояния"
    ],
    "correctIndex": 0,
    "explanation": "Управляемый input получает текущее значение из состояния React и сообщает об изменениях через onChange. React затем владеет значением поля при каждом рендере.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Какое обновление состояния массива соответствует правилам неизменяемых обновлений?",
    "options": [
      "items.push(next); setItems(items)",
      "items[0] = next; setItems(items)",
      "setItems([...items, next])",
      "delete items[0]; setItems(items)"
    ],
    "correctIndex": 2,
    "explanation": "Неизменяемое обновление создаёт новый массив вместо изменения существующего. React видит новую ссылку и ставит повторный рендер в очередь.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Как React.memo решает, может ли обёрнутый компонент пропустить рендер?",
    "options": [
      "Он сравнивает отрендеренный DOM с глубоким равенством",
      "По умолчанию он сравнивает пропсы с поверхностным равенством",
      "Он навсегда хранит вывод компонента",
      "Он работает только для компонентов без пропсов"
    ],
    "correctIndex": 1,
    "explanation": "React.memo выходит из рендера, когда новые пропсы поверхностно равны предыдущим. В качестве второго аргумента можно передать пользовательскую функцию сравнения.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Является ли useMemo семантической гарантией, что React никогда не отбросит кэшированное значение?",
    "options": [
      "Да, React гарантирует ровно один вызов фабрики на монтирование",
      "Да, но только когда присутствует StrictMode",
      "Нет, потому что он пересчитывает значение при каждом рендере",
      "Нет, React может отбросить кэш и пересчитать значение"
    ],
    "correctIndex": 3,
    "explanation": "React документирует useMemo как оптимизацию производительности, а не гарантию. React может забывать кэшированные значения, поэтому код должен оставаться корректным, если фабрика выполнится снова.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "memoization",
      "useMemo"
    ]
  },
    {
    "id": 212,
    "type": "theoretical",
    "question": "Server Component рендерит Client Component и передаёт ему inline стрелочную функцию как prop, например <ClientButton onClick={() => save()} />, где save — обычная локальная функция. Что происходит на этой границе?",
    "options": [
      "Всё работает, потому что функции сериализуются как строки",
      "Всё работает, потому что client components сначала выполняются на сервере",
      "Это завершается ошибкой: props, пересекающие границу от Server Component к Client Component, должны быть сериализуемыми, и только функции с 'use server' (Server Actions) могут её пересекать",
      "Функция молча отбрасывается, и onClick игнорируется"
    ],
    "correctIndex": 2,
    "explanation": "Значения, передаваемые от Server Component к Client Component, сериализуются, поэтому обычные функции и другие несериализуемые значения не могут пересечь границу. Функцию с 'use server' передать можно, потому что React отправляет вместо неё ссылку на Server Action.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Какое утверждение о загрузке данных в серверных компонентах точно?",
    "options": [
      "Они должны загружать данные в useEffect",
      "Они не могут возвращать JSX из асинхронной функции",
      "Они могут ожидать данные на сервере перед возвратом JSX",
      "Они должны оборачивать каждый fetch в клиентский компонент"
    ],
    "correctIndex": 2,
    "explanation": "Серверные компоненты могут быть асинхронными функциями и могут ожидать данные на сервере. Полученный JSX отправляется клиенту вместе с полезной нагрузкой серверного компонента.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что возвращает renderToString из react-dom/server?",
    "options": [
      "Дерево элементов React",
      "Строку HTML для начального рендера",
      "Объект корня браузера",
      "Поток, который нужно вручную подавать в приёмник"
    ],
    "correctIndex": 1,
    "explanation": "renderToString рендерит дерево в строку HTML на сервере. Эффекты не выполняются во время серверного рендера.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Какова цель hydrateRoot?",
    "options": [
      "Он удаляет всю серверную разметку и заново строит DOM",
      "Он сериализует компоненты в HTML",
      "Он создаёт корневой элемент React, который рендерится в новый пустой контейнер",
      "Он прикрепляет React к существующему серверно отрендеренному HTML и делает его интерактивным"
    ],
    "correctIndex": 3,
    "explanation": "hydrateRoot говорит React взять на себя существующую разметку и прикрепить обработчики событий и состояние. Клиентский вывод должен совпадать с серверным, чтобы избежать несоответствий.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Что обычно происходит, когда клиентская разметка отличается от серверного HTML во время гидратации?",
    "options": [
      "React сообщает о несоответствии гидратации в режиме разработки и может исправить затронутое содержимое",
      "React молча пропускает все будущие рендеры",
      "React превращает дерево в серверный компонент",
      "Браузер блокирует скрипт до запуска React"
    ],
    "correctIndex": 0,
    "explanation": "Несоответствия гидратации сообщаются в режиме разработки. React может исправить некоторые различия, но совпадение разметки — правильный способ избежать несогласованного UI.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Какую функциональность разработки Vite предоставляет проектам React?",
    "options": [
      "Встроенную графовую базу данных",
      "Автоматические границы ошибок для каждого компонента",
      "Быстрый сервер разработки с Hot Module Replacement и React Fast Refresh",
      "Замену примирителя React"
    ],
    "correctIndex": 2,
    "explanation": "Vite быстро раздаёт модули во время разработки и поддерживает React Fast Refresh через HMR. Правки компонентов могут появляться без полной перезагрузки страницы.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
    {
    "id": 218,
    "type": "theoretical",
    "question": "Глубоко вложенный компонент рендерится неожиданно, и вы открываете его на панели Components в React DevTools. Помимо его props, state и значений hooks, что помогает отследить, какие предки его отрендерили?",
    "options": [
      "Водопад запросов на панели Network",
      "Только flame graph в Profiler, без информации о дереве",
      "CSS-каскад на панели Elements в браузере",
      "Дерево компонентов и иерархия владельцев (owner) на панели Components: выберите компонент и поднимитесь по предкам, которые его отрендерили"
    ],
    "correctIndex": 3,
    "explanation": "Панель Components показывает отрендеренное дерево с props, state и hooks каждого компонента, а выбор компонента подсвечивает его место среди предков. Подъём по этой иерархии владельцев показывает, какие компоненты отрендерили неожиданное дерево.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Почему помощник act используется в тестах React?",
    "options": [
      "Он отключает StrictMode для тестового файла",
      "Он мемоизирует каждый компонент в дереве",
      "Он создаёт корневой элемент портала для утверждений",
      "Он сбрасывает обновления React и эффекты перед выполнением утверждений"
    ],
    "correctIndex": 3,
    "explanation": "act оборачивает код рендера и взаимодействия, чтобы React мог сбросить ожидающую работу перед продолжением теста. Это предотвращает наблюдение утверждениями частично применённых обновлений.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Как startTransition влияет на обновление состояния?",
    "options": [
      "Он помечает обновление как несрочное, чтобы React мог прервать его",
      "Он делает обновление синхронным и блокирующим",
      "Он хранит новое состояние в ref вместо состояния",
      "Он работает только в классовых компонентах"
    ],
    "correctIndex": 0,
    "explanation": "startTransition помечает обновления как несрочные, чтобы React мог сохранять отзывчивость ввода. Срочные обновления могут прервать выполняющийся переход.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Что показывает значение isPending из useTransition?",
    "options": [
      "Перехватила ли граница ошибок ошибку",
      "Смонтирован ли компонент в настоящее время",
      "Всё ещё ли переход ожидает завершения",
      "Прикреплён ли ref к узлу DOM"
    ],
    "correctIndex": 2,
    "explanation": "isPending равен true, пока необязательный переход не зафиксировался. Интерфейсы часто используют его, чтобы показывать индикатор занятости, сохраняя видимым предыдущий UI.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что делает StrictMode в режиме разработки, чтобы помочь найти нечистые компоненты?",
    "options": [
      "Он навсегда отключает все эффекты",
      "Он дважды вызывает рендеры, инициализаторы и настройку и очистку эффектов",
      "Он превращает каждый компонент в мемоизированный компонент",
      "Он добавляет ключи каждому отображённому элементу"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode намеренно повторно выполняет несколько проверок, предназначенных только для разработки, чтобы выявить побочные эффекты и отсутствующую очистку. Эти дополнительные вызовы не происходят в продакшене.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Какой набор обновлений автоматически объединяет React 18?",
    "options": [
      "Только обновления внутри обработчиков событий React",
      "Только обновления, выполняемые во время фазы commit",
      "Только обновления с функциональными обновляющими функциями состояния",
      "Обновления в промисах, тайм-аутах, нативных обработчиках и событиях React"
    ],
    "correctIndex": 3,
    "explanation": "React 18 объединяет обновления из многих асинхронных контекстов, а не только из событий React. Обновления в одном тике обрабатываются вместе за один рендер.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Почему индекс массива — рискованный ключ, когда элементы списка могут переупорядочиваться?",
    "options": [
      "Потому что ключ следует позиции, поэтому состояние может прилипнуть не к тому элементу",
      "Потому что React отклоняет числовые ключи",
      "Потому что индексные ключи действительны только в серверных компонентах",
      "Потому что ключи всегда должны быть строками"
    ],
    "correctIndex": 0,
    "explanation": "Ключи идентифицируют элементы между рендерами. Индексный ключ после переупорядочивания указывает на новый элемент, поэтому React может сохранить состояние, принадлежащее другой записи.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Когда React сохраняет состояние компонента во время примирения?",
    "options": [
      "Когда родительский компонент повторно рендерится",
      "Только когда у компонента нет пропсов",
      "Когда элемент на той же позиции имеет тот же тип и ключ",
      "Только когда элемент использует фрагмент"
    ],
    "correctIndex": 2,
    "explanation": "React сопоставляет дочерние элементы по позиции, типу и ключу. Совпадающие элементы переиспользуют существующий fiber и состояние, а изменения типа или ключа размонтируют старое поддерево.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какие ошибки может перехватить классовая граница ошибок?",
    "options": [
      "Ошибки, выбрасываемые в обработчиках событий",
      "Ошибки, выбрасываемые во время рендера дочерних компонентов",
      "Ошибки, выбрасываемые в асинхронных обратных вызовах",
      "Ошибки, выбрасываемые самой границей"
    ],
    "correctIndex": 1,
    "explanation": "Границы ошибок перехватывают ошибки в рендере, жизненном цикле и конструкторах потомков. Они не перехватывают ошибки обработчиков событий и асинхронные ошибки.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Как следует обрабатывать ошибку, выбрасываемую внутри обработчика клика?",
    "options": [
      "Обернув кнопку в Suspense",
      "Добавив ключ кнопке",
      "Переместив обработчик в серверный компонент",
      "Локальными try и catch, потому что границы ошибок не перехватывают ошибки обработчиков событий"
    ],
    "correctIndex": 3,
    "explanation": "Границы ошибок React не перехватывают ошибки из обработчиков событий. Код обработчика должен локально обрабатывать ожидаемые сбои с помощью try и catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Какой дополнительный элемент DOM создаёт фрагмент?",
    "options": [
      "Никакого; он группирует дочерние элементы без хост-узла",
      "Обёртку div",
      "Обёртку span",
      "Пользовательский элемент фрагмента"
    ],
    "correctIndex": 0,
    "explanation": "Фрагменты позволяют компоненту возвращать несколько соседних элементов без добавления обёртки DOM. Проп key — единственный значимый проп фрагмента.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Что содержит проп children?",
    "options": [
      "Список всех хуков, используемых компонентом",
      "Ссылку на родительский узел DOM",
      "JSX, вложенный между открывающим и закрывающим тегами компонента",
      "Отображаемое имя компонента, показываемое в DevTools"
    ],
    "correctIndex": 2,
    "explanation": "children — это специальный проп, получающий вложенный JSX от родителя. Он обеспечивает композицию без явного именования каждой части содержимого.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
    {
    "id": 230,
    "type": "theoretical",
    "question": "Предположим, что const Foo = () => <p>component</p>; находится в области видимости. Что JSX делает с <foo /> по сравнению с <Foo />?",
    "options": [
      "Оба вызывают функцию Foo как компонент",
      "Оба создают host-элементы, а Foo никогда не вызывается",
      "<Foo /> вызывает компонент Foo, а <foo /> создаёт host-элемент с именем тега 'foo'",
      "<Foo /> создаёт host-элемент, а <foo /> вызывает компонент Foo"
    ],
    "correctIndex": 2,
    "explanation": "JSX компилирует тег со строчной буквы в строковый тип, поэтому <foo /> становится host-элементом с именем foo, и Foo не вызывается. Тег с заглавной буквы компилируется как находящаяся в области видимости привязка Foo, поэтому <Foo /> вызывает этот компонент.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Зачем использовать функциональную обновляющую функцию, такую как setCount(c => c + 1)?",
    "options": [
      "Она требуется при каждом вызове useState",
      "Она пропускает все повторные рендеры",
      "Она превращает состояние в ref",
      "Она получает последнее значение из очереди вместо устаревшего захваченного значения"
    ],
    "correctIndex": 3,
    "explanation": "Функциональные обновляющие функции получают самое свежее значение состояния из очереди. Они важны, когда несколько обновлений объединяются из одного события или асинхронного обратного вызова.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
    {
    "id": 232,
    "type": "theoretical",
    "question": "У компонента есть два эффекта: A объявлен первым, B — вторым, и оба зависят от значения x. Когда x изменяется, в каком порядке React запускает их cleanup и setup?",
    "options": [
      "setup A, setup B, cleanup A, cleanup B",
      "cleanup A, cleanup B, setup A, setup B",
      "cleanup B, cleanup A, setup B, setup A",
      "cleanup A, setup A, cleanup B, setup B"
    ],
    "correctIndex": 1,
    "explanation": "Когда зависимости изменяются, React сначала запускает cleanup эффектов, которые будут запущены повторно, в порядке объявления, а затем их setup — также в порядке объявления. При размонтировании он запускает только cleanup в том же порядке.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Какое место вызова хука соответствует Правилам хуков?",
    "options": [
      "Внутри цикла по пропсам",
      "Внутри обработчика события",
      "На верхнем уровне функционального компонента или пользовательского хука",
      "Внутри вложенного блока if"
    ],
    "correctIndex": 2,
    "explanation": "Хуки должны вызываться безусловно на верхнем уровне, чтобы порядок вызовов был стабильным. Циклы, условия и вложенные функции могут менять этот порядок.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что пользовательские хуки разделяют между компонентами?",
    "options": [
      "Состояние автоматически, потому что каждый вызов читает одно значение",
      "Переиспользуемую логику с состоянием, при этом каждый вызов получает изолированное состояние",
      "Узлы DOM через единый общий ref",
      "Всё дерево компонентов"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательские хуки — это функции, которые могут вызывать другие хуки для повторного использования логики. Каждый экземпляр компонента, вызывающий хук, получает собственное состояние и ref.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Для какой цели предназначен useId?",
    "options": [
      "Для генерации стабильных ключей элементов списка",
      "Для создания уникальных id доступности, совпадающих между сервером и клиентом",
      "Для отслеживания отправленных действий в useReducer",
      "Для замены пропа key на фрагментах"
    ],
    "correctIndex": 1,
    "explanation": "useId генерирует id, стабильные при гидратации, что полезно для атрибутов доступности. Ключи списка вместо этого должны браться из стабильных данных.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Как распространяются события от дочерних элементов портала?",
    "options": [
      "По дереву компонентов React, даже если узел DOM находится в другом месте",
      "Только по дереву DOM, содержащему узел портала",
      "Портал всегда останавливает их",
      "Они доставляются только корневому документу"
    ],
    "correctIndex": 0,
    "explanation": "createPortal меняет место назначения в DOM, но сохраняет дочерний элемент в том же дереве React. Поэтому всплытие событий и контекст следуют иерархии React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какое утверждение описывает компонент React как чистую функцию входов?",
    "options": [
      "Он должен напрямую записывать в DOM во время рендера",
      "Он должен изменять пропсы, когда значения родителя неверны",
      "При одних и тех же пропсах и состоянии он должен возвращать одно и то же описание элемента",
      "Он должен создавать новый корень при каждом рендере"
    ],
    "correctIndex": 2,
    "explanation": "Компоненты React должны быть чистыми относительно пропсов и состояния. Побочные эффекты относятся к обработчикам или эффектам, а не к телу рендера.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Какое значение дочернего элемента JSX даёт невидимый вывод?",
    "options": [
      "Число 0",
      "null",
      "Непустая строка",
      "Элемент React"
    ],
    "correctIndex": 1,
    "explanation": "React игнорирует null, undefined и логические значения в качестве дочерних элементов. Число 0 рендерится как текст, поэтому сравнениям часто нужно явное условие.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Что делает preventDefault в обработчике отправки формы React?",
    "options": [
      "Он останавливает событие от достижения родительских компонентов",
      "Он отключает все input в форме",
      "Он размонтирует форму",
      "Он предотвращает отправку по умолчанию или переход браузера"
    ],
    "correctIndex": 3,
    "explanation": "preventDefault отменяет действие браузера по умолчанию, например полный переход страницы при отправке. stopPropagation — это API для остановки всплытия события React.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Что такое Fiber во внутренних механизмах рендеринга React?",
    "options": [
      "Единица работы, представляющая экземпляр компонента со ссылками на связанные Fiber",
      "Узел DOM, вставленный createPortal",
      "Примитив CSS-макета",
      "Специальный хук для отмены переходов"
    ],
    "correctIndex": 0,
    "explanation": "Fiber — это узлы, которые React использует для представления работы и экземпляров компонентов. Их ссылки позволяют React ставить на паузу, возобновлять и примирять части дерева.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "rendering"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Какому свойству должен удовлетворять редуктор, переданный в useReducer?",
    "options": [
      "Он всегда должен возвращать промис",
      "Он должен изменять состояние на месте ради производительности",
      "Он должен быть чистым и возвращать следующее состояние из состояния и действия",
      "Он должен вызывать dispatch ровно один раз"
    ],
    "correctIndex": 2,
    "explanation": "Редуктор — это чистая функция текущего состояния и отправленного действия. React вызывает её во время рендера для вычисления следующего состояния.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Что кэширует useCallback между рендерами?",
    "options": [
      "Отрендеренный DOM компонента",
      "Идентичность функции при неизменных зависимостях",
      "Объект состояния, переданный в редуктор",
      "Результат каждого вызова функции"
    ],
    "correctIndex": 1,
    "explanation": "useCallback возвращает ту же ссылку на функцию, пока зависимости неизменны. Это полезно, когда стабильный проп обратного вызова помогает мемоизированному дочернему элементу пропускать работу.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Когда потребители контекста обычно повторно рендерятся?",
    "options": [
      "Когда любой компонент где-либо в приложении повторно рендерится",
      "Только когда Provider размонтируется",
      "Никогда, потому что значения контекста статичны",
      "Когда значение Provider изменяется по Object.is"
    ],
    "correctIndex": 3,
    "explanation": "React повторно рендерит потребителей, когда значение Provider меняет идентичность по Object.is. Стабильные значения или мемоизированные объекты помогают избегать ненужных обновлений.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает подъём состояния вверх?",
    "options": [
      "Перемещение общего состояния к общему предку и передача его вниз как пропсов",
      "Перемещение всего состояния в единый глобальный ref",
      "Замена состояния контекстом в каждом компоненте",
      "Рендеринг двух копий состояния и их синхронизация эффектами"
    ],
    "correctIndex": 0,
    "explanation": "Подъём состояния вверх создаёт одну авторитетную копию общего состояния в родителе. Дочерние элементы получают значение и обратные вызовы через пропсы.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Какой input является неконтролируемым?",
    "options": [
      "Input, чьё значение берётся из состояния и изменяется через onChange",
      "Input, чьё значение checked берётся из состояния",
      "Input с defaultValue, который читается из ref при отправке",
      "Input с пропом value и без обработчика onChange"
    ],
    "correctIndex": 2,
    "explanation": "Неконтролируемый input хранит своё значение в DOM и может читаться с помощью ref. defaultValue задаёт начальное значение DOM без того, чтобы React владел каждым нажатием клавиши.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Какое обновление объекта состояния сохраняет нетронутые поля с неизменяемым синтаксисом?",
    "options": [
      "state.user.name = next; setState(state)",
      "setState({ ...state, user: { ...state.user, name: next } })",
      "Object.assign(state.user, { name: next }); setState(state)",
      "setState(state.user)"
    ],
    "correctIndex": 1,
    "explanation": "Каждый изменённый уровень объекта следует копировать. Обновление создаёт новый объект верхнего уровня и новый вложенный объект user, оставляя остальные поля нетронутыми.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Какие аргументы получает пользовательская функция сравнения для React.memo?",
    "options": [
      "Предыдущий и следующий узлы DOM",
      "Предыдущие и следующие значения контекста",
      "Предыдущие и следующие типы элементов",
      "Предыдущий и следующий объекты пропсов"
    ],
    "correctIndex": 3,
    "explanation": "Компаратор React.memo получает старые и новые пропсы и возвращает true, когда они эквивалентны. Возврат true позволяет React пропустить рендер этого компонента.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Почему эффекты не выполняются во время renderToString?",
    "options": [
      "Эффекты работают только на клиенте и требуют зафиксированного окружения браузера",
      "Эффекты превращаются в статические комментарии HTML",
      "Эффекты выполняются только в классовых компонентах",
      "Эффекты пропускаются только когда у компонента нет пропсов"
    ],
    "correctIndex": 0,
    "explanation": "Серверный рендер создаёт разметку без фиксации в DOM браузера. Эффекты намеренно работают только на клиенте, поэтому серверный вывод не должен от них зависеть.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Какое предупреждение в тестах обычно означает, что обновление React произошло вне act?",
    "options": [
      "Предупреждение об отсутствующих ключах списка",
      "Предупреждение об устаревших методах жизненного цикла",
      "Предупреждение об обновлении, не обёрнутом в act",
      "Предупреждение о недопустимых свойствах CSS"
    ],
    "correctIndex": 2,
    "explanation": "React предупреждает, когда обновление происходит вне act в тестовом окружении. Оборачивание рендеров и взаимодействий в act позволяет React сбросить работу перед утверждениями.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какое утверждение о стабильности ключа наиболее точно?",
    "options": [
      "Ключи важны только для серверных компонентов",
      "Ключи должны быть стабильными, уникальными среди соседних элементов и выводиться из идентичности данных",
      "Ключи должны перегенерироваться при каждом рендере",
      "Ключи всегда должны быть случайными строками"
    ],
    "correctIndex": 1,
    "explanation": "Ключи говорят React, какой элемент какой между рендерами. Стабильные id на основе данных среди соседних элементов позволяют React корректно примирять и сохранять состояние.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\nПока модуль ожидается, какой текст показывается?",
    "options": [
      "Ничего",
      "Запасной вариант границы ошибки",
      "loading",
      "Предыдущий вывод Panel"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy приостанавливается, пока динамический импорт не разрешится. Ближайшая граница Suspense показывает свой запасной вариант — текст loading.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Widget\"));\nЕсли в Widget.js есть только export function Widget() {}, что происходит при рендере Lazy?\n```",
    "options": [
      "Это работает, потому что lazy принимает именованные экспорты",
      "React автоматически оборачивает именованный экспорт",
      "React трактует модуль как серверный компонент",
      "Происходит ошибка, потому что требуется экспорт компонента по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy читает экспорт по умолчанию из разрешённого модуля. Модуль только с именованным экспортом не удовлетворяет этому требованию.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\nЧто происходит с потребителями при клике на кнопку?",
    "options": [
      "Они никогда не повторно рендерятся",
      "Они повторно рендерятся, потому что объект значения Provider новый",
      "Они повторно рендерятся только если напрямую используют n",
      "Они выбрасывают ошибку контекста"
    ],
    "correctIndex": 1,
    "explanation": "Литерал объекта создаёт свежее значение Provider при каждом рендере. Его идентичность меняется по Object.is, поэтому React повторно рендерит потребителей C.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n```\n\nКакой текст рендерится?",
    "options": [
      "guest",
      "null",
      "undefined",
      "C"
    ],
    "correctIndex": 0,
    "explanation": "В этом дереве подходящий Provider отсутствует, поэтому useContext возвращает значение по умолчанию, заданное createContext. Это значение по умолчанию — guest.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\nПосле двух кликов что записывается и показывается?",
    "options": [
      "Записывается 1, затем 2, а кнопка по-прежнему показывает 0",
      "Записывается 1, затем 2, и кнопка показывает 2",
      "Ничего не записывается, и кнопка показывает 0",
      "Ошибка, потому что ref не могут меняться"
    ],
    "correctIndex": 0,
    "explanation": "Изменение ref не ставит рендер в очередь. Консоль видит обновлённые значения, а кнопка продолжает отображать значение, захваченное при последнем рендере.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "```\nfunction App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\n```\n\nЧто записывает начальное монтирование?",
    "options": [
      "Ничего",
      "attached",
      "detached",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "React вызывает обратный вызов ref с узлом DOM при его прикреплении. Она вызывает функцию с null при отсоединении узла.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "```\nfunction Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\n```\n\nПосле одного клика что показывается?",
    "options": [
      "Кнопка 1 и total 1",
      "Кнопка 1 и total 2",
      "Кнопка 2 и total 2",
      "Кнопка 2 и total 1"
    ],
    "correctIndex": 2,
    "explanation": "Состояние находится в Parent и передаётся вниз как пропсы. Клик обновляет это общее состояние, поэтому и подпись кнопки, и подпись total становятся равными 2.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\nПосле того как пользователь вводит z, что истинно?",
    "options": [
      "v остаётся пустым, и input остаётся пустым",
      "v становится z, и input отображает z",
      "Input отображает z, а v остаётся пустым",
      "React выбрасывает ошибку, потому что value должно быть числом"
    ],
    "correctIndex": 1,
    "explanation": "onChange записывает введённый текст в состояние. Следующий рендер передаёт это состояние обратно как проп value, сохраняя синхронизацию поля и состояния.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\n```\n\nПосле одного клика какой текст появляется?",
    "options": [
      "A",
      "Ничего",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик копирует как объект верхнего уровня, так и вложенный объект user. React видит новое значение состояния и рендерит обновлённое имя B.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
    {
    "id": 260,
    "type": "practical",
    "question": "```\nconst C = React.memo(function C({ user }) { console.log(\"child\"); return <p>{user.name}</p>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><C user={{ name: \"Ada\" }} /><button onClick={() => setN(n + 1)}>{n}</button></>;\n}\n```\n\nПосле клика по кнопке \"child\" залогируется снова?",
    "options": [
      "Нет, потому что строка name равна, поэтому memo пропускает рендер",
      "Да, потому что inline-объект имеет новую ссылку на каждом рендере, поэтому поверхностное сравнение не проходит",
      "Да, потому что memo никогда не работает с props-объектами",
      "Нет, потому что кнопка находится вне мемоизированного компонента"
    ],
    "correctIndex": 1,
    "explanation": "React.memo сравнивает каждый prop через Object.is, а inline-объект { name: \"Ada\" } имеет новую ссылку на каждом рендере. Поэтому поверхностное сравнение не проходит, несмотря на одинаковое содержимое, и дочерний компонент логируется снова.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
    {
    "id": 261,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [tick, setTick] = React.useState(0);\n  const a = React.useMemo(() => { console.log(\"a\"); return 1; }, [1]);\n  const b = React.useMemo(() => { console.log(\"b\"); return 2; }, [{ v: 1 }]);\n  return <button onClick={() => setTick(tick + 1)}>{tick + a + b}</button>;\n}\n```\n\nПосле двух кликов, сколько раз всего были залогированы \"a\" и \"b\"?",
    "options": [
      "\"a\" один раз, \"b\" три раза (начальный рендер плюс оба клика)",
      "\"a\" три раза, \"b\" один раз",
      "Оба по одному разу",
      "Оба по три раза"
    ],
    "correctIndex": 0,
    "explanation": "useMemo сравнивает зависимости через Object.is. Примитив 1 равен при каждом рендере, поэтому фабрика a запускается только один раз, а inline-объект { v: 1 } имеет новую ссылку на каждом рендере, поэтому фабрика b перезапускается на каждом рендере.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\n```\n\nВо время ожидающего обновления что может показывать кнопка?",
    "options": [
      "wait, пока по-прежнему отображается старое зафиксированное состояние",
      "новое значение немедленно и никогда wait",
      "ошибку, потому что start не может оборачивать setN",
      "ничего, потому что переходы скрывают весь UI"
    ],
    "correctIndex": 0,
    "explanation": "isPending становится true, пока переход не зафиксировался. Кнопка может показывать wait, пока ранее зафиксированный UI остаётся доступным.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\nПочему этот паттерн input не рекомендуется?",
    "options": [
      "Переходы вообще не могут вызывать setState",
      "Ввод должен срочно обновляться, чтобы отображаемое значение не запаздывало",
      "useTransition нельзя использовать со строками",
      "Input становится доступным только для чтения"
    ],
    "correctIndex": 1,
    "explanation": "Значение поля должно срочно обновляться в ответ на ввод. Оборачивание этого обновления в переход может задержать отображаемый текст и сделать его вялым.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\n```\n\nЧто истинно?",
    "options": [
      "Эффект выполняется после renderToString",
      "html — строка HTML, и эффект никогда не выполняется",
      "html — дерево элементов React",
      "Обработчики событий включены как встроенный JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "renderToString создаёт HTML на сервере. Эффекты работают только на клиенте и не выполняются во время этого вызова.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\nЧто может произойти в режиме разработки?",
    "options": [
      "React пропускает все обработчики событий на клиенте",
      "React превращает страницу в серверный компонент",
      "Сообщается о несоответствии гидратации, потому что клиентский и серверный текст различаются",
      "React гарантирует молчаливое совпадение"
    ],
    "correctIndex": 2,
    "explanation": "Math.random создаёт разные значения во время серверного и клиентского рендера. Несоответствие текста сообщается во время гидратации в режиме разработки.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "```\nasync function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\n```\n\nКакое утверждение истинно для Page как серверного компонента?",
    "options": [
      "Он должен загружать данные в useEffect",
      "Он не может использовать await перед возвратом JSX",
      "Он должен вызывать useState перед получением данных",
      "Он может ожидать данные на сервере и не может использовать useState"
    ],
    "correctIndex": 3,
    "explanation": "Серверные компоненты могут быть асинхронными и напрямую ожидать серверные данные. Они не могут использовать интерактивные хуки, такие как useState.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "```\n'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```\n\nЧто включает эта директива?",
    "options": [
      "Она помечает этот модуль как границу клиентского компонента, который может использовать состояние и обработчики",
      "Она заставляет компонент рендериться только на сервере",
      "Она отключает все обработчики событий в компоненте",
      "Она превращает useState в ref"
    ],
    "correctIndex": 0,
    "explanation": "Директива use client помечает модуль для клиентской сборки. Это разрешает интерактивное состояние и обработчики событий внутри этого компонента.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "state"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "```\nimport { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\n```\n\nЧто предоставляет этот API?",
    "options": [
      "Клиентский корень, который гидратирует существующую разметку",
      "Потоковый серверный рендер, который может постепенно отправлять HTML",
      "Фабрику мемоизированных компонентов",
      "Портал в серверный ответ"
    ],
    "correctIndex": 1,
    "explanation": "renderToPipeableStream потоково отправляет серверно отрендеренный HTML в ответ Node. Он позволяет постепенно сбрасывать содержимое вместо ожидания одной строки.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\nЧто можно наблюдать в React DevTools Profiler после клика на кнопку?",
    "options": [
      "Только исходную карту сборки",
      "Только сетевые запросы приложения",
      "Записанный commit с временем рендера дерева компонентов",
      "Итоговый размер сборки приложения"
    ],
    "correctIndex": 2,
    "explanation": "Профилировщик записывает commit и длительности рендера. После клика вы можете проверить commit, вызванный обновлением состояния.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nact(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\n```\n\nПочему act используется перед утверждением?",
    "options": [
      "Чтобы отключить предупреждения о гидратации",
      "Чтобы сбросить рендер React и эффекты перед утверждением",
      "Чтобы мемоизировать компонент App",
      "Чтобы создать корневой элемент портала"
    ],
    "correctIndex": 1,
    "explanation": "act сбрасывает запланированную работу React, включая эффекты, перед продолжением теста. Утверждение затем наблюдает зафиксированный UI.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\n```\n\nЕсли Child приостанавливается, какой ближайший запасной вариант?",
    "options": [
      "outer",
      "inner",
      "Оба одновременно",
      "Ни один, пока не произойдёт ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Suspense использует ближайшую границу над приостанавливающимся компонентом. Внутренняя граница ближайшая, поэтому она показывает inner.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\n```\n\nЧто запускает приведённый выше динамический импорт?",
    "options": [
      "Оценка модуля при определении Lazy",
      "Только этап сборки",
      "Запрос сервера до запуска React",
      "Первый рендер, которому нужен Lazy"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy не вызывает загрузчик, пока ленивый компонент не будет впервые отрендерен. Импорт начинается в этот момент, и компонент приостанавливается, пока ожидается.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "```\nfunction App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\n```\n\nЧто происходит при клике?",
    "options": [
      "Ничего, потому что ref не могут хранить узлы DOM",
      "Input получает фокус через узел DOM, сохранённый в ref",
      "Компонент размонтируется",
      "React выбрасывает ошибку, потому что focus не является методом DOM"
    ],
    "correctIndex": 1,
    "explanation": "React присваивает узел DOM input в inputRef.current при монтировании. Обработчик клика вызывает focus на этом узле.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "```\nfunction App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\n```\n\nЕсли show меняется с true на false, что записывается во время commit?",
    "options": [
      "Ничего",
      "off",
      "on",
      "on, затем off"
    ],
    "correctIndex": 1,
    "explanation": "React вызывает обратный вызов ref с узлом при монтировании, а затем с null при удалении элемента. Отсоединение записывает off.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\n```\n\nПосле ввода a в input, что получает Mirror?",
    "options": [
      "Пустую строку",
      "a",
      "Объект события",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Родитель владеет состоянием text и передаёт его обоим дочерним элементам. Изменение input обновляет это состояние, поэтому Mirror получает строку a.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```\n\nПосле того как пользователь отмечает флажок, что истинно?",
    "options": [
      "on остаётся false, потому что checked фиксирован",
      "DOM меняется, но состояние React не меняется",
      "on становится true, и флажок остаётся отмеченным",
      "React выбрасывает ошибку, потому что флажки нельзя контролировать"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик изменения копирует e.target.checked в состояние. Следующий рендер передаёт true обратно через checked, сохраняя контроль над флажком.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\n```\n\nПосле одного клика какой текст появляется?",
    "options": [
      "b",
      "a,b",
      "Ничего",
      "a"
    ],
    "correctIndex": 0,
    "explanation": "filter возвращает новый массив без удалённого значения. Кнопка повторно рендерится с оставшимся тегом b.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "```\nconst Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\n```\n\nПосле изменения n записывается ли row снова?",
    "options": [
      "Да, потому что onClick — новая функция при каждом рендере",
      "Нет, потому что React.memo игнорирует функциональные пропсы",
      "Нет, потому что текст кнопки не изменился",
      "Да, только в продакшен-сборках"
    ],
    "correctIndex": 0,
    "explanation": "Каждый рендер родителя создаёт новую встроенную стрелочную функцию, поэтому мемоизированный дочерний элемент видит изменившийся проп. Он рендерится снова и записывает row.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "memoization",
      "useCallback"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\n```\n\nПосле одного клика что показывается и что произошло с read?",
    "options": [
      "0, и read сохранил ту же идентичность",
      "0, и read стал undefined",
      "1, и read — новая функция, захватывающая 1",
      "1, и read сохранил идентичность первого рендера"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку n является зависимостью, изменение n создаёт новый обратный вызов. Новая функция замыкается на обновлённое значение 1.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "```\nasync function Page() {\n  return <ClientButton label=\"save\" />;\n}\n```\n\nЕсли ClientButton — клиентский компонент, что должно быть истинно?",
    "options": [
      "Page также должен использовать useState",
      "Модуль ClientButton должен быть помечен как клиентский код и может использовать обработчики",
      "ClientButton не может получать строковые пропсы",
      "Page должен сам вызывать hydrateRoot"
    ],
    "correctIndex": 1,
    "explanation": "Компонент, использующий клиентскую интерактивность, должен находиться в клиентском графе, обычно помечен директивой use client. Он по-прежнему может получать сериализуемые пропсы от серверного компонента.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "components"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\n```\n\nПочему useId здесь полезен?",
    "options": [
      "Он делает текст метки короче",
      "Он заменяет атрибут htmlFor",
      "Он предотвращает гидратацию поля",
      "Он генерирует id, который может совпасть на клиенте во время гидратации"
    ],
    "correctIndex": 3,
    "explanation": "useId создаёт стабильные id для атрибутов доступности между серверным и клиентским рендерами. Это избегает несовпадающих значений htmlFor во время гидратации.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "ssr"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\n```\n\nЧто hydrateRoot добавляет к существующей разметке?",
    "options": [
      "Обработчики событий React и состояние компонента без перестройки DOM",
      "Совершенно новый документ HTML",
      "Портал на сервер",
      "Пакет времени сборки"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot прикрепляет React к существующему серверному HTML, чтобы обработчики и состояние стали активными. Он не заменяет весь DOM, когда разметка совпадает.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "```\nawait act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\n```\n\nПочему используется асинхронный act?",
    "options": [
      "Чтобы предотвратить любое обновление состояния",
      "Чтобы рендерить HTML на сервере",
      "Чтобы ожидать работу React от асинхронного обновления перед утверждением",
      "Чтобы создать новый корень React"
    ],
    "correctIndex": 2,
    "explanation": "Асинхронный act ожидает, пока запланированная работа React от обновлений на основе промисов уляжется. Утверждение затем выполняется после доступности зафиксированного UI.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "state"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\n```\n\nПочему setQ следует держать вне перехода?",
    "options": [
      "Обновления состояния внутри обработчиков игнорируются",
      "Переходы принимают только числовое состояние",
      "Input должен быть неконтролируемым",
      "Введённое значение должно срочно обновляться, а работа со списком может быть прервана"
    ],
    "correctIndex": 3,
    "explanation": "Вводу нужно срочное обновление, чтобы input реагировал немедленно. Дорогой производный список может быть несрочным и прерван более новым вводом.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\n```\n\nПока показывается busy, какое содержимое страницы всё ещё может быть зафиксировано?",
    "options": [
      "Только страница 2",
      "Старый UI страницы 1",
      "Пустая страница",
      "Вообще никакого UI"
    ],
    "correctIndex": 1,
    "explanation": "Переход сохраняет видимым предыдущий зафиксированный UI, пока новое состояние готовится. Старое содержимое страницы 1 может оставаться до фиксации страницы 2.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "```\nfunction Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\n```\n\nЧто React DevTools может показать для Card?",
    "options": [
      "Его пропсы, текущее состояние и хуки",
      "Только итоговую строку HTML",
      "Только сетевую полезную нагрузку приложения",
      "Только каскад CSS"
    ],
    "correctIndex": 0,
    "explanation": "React DevTools перечисляет компоненты и позволяет проверять пропсы, состояние и значения хуков. Выбор Card покажет title и текущее состояние open.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "state"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <h1>v1</h1>;\n}\n```\n\nВы редактируете возвращаемый текст на v2, пока работает сервер разработки Vite.\nЧто обычно происходит?",
    "options": [
      "Браузер нужно вручную перезапустить",
      "Вся операционная система перезагружается",
      "Fast Refresh обновляет компонент без полной перезагрузки страницы",
      "Правка игнорируется до продакшен-сборки"
    ],
    "correctIndex": 2,
    "explanation": "Vite HMR с React Fast Refresh применяет правки компонентов на месте во время разработки. Состояние компонента часто сохраняется при таких обновлениях.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "rendering"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <p>hello</p>;\n}\n```\n\nКогда Vite собирает это приложение для продакшена, что создаётся?",
    "options": [
      "Только JSON-описание компонента",
      "Единая полезная нагрузка серверного компонента",
      "Новый экземпляр браузера",
      "Оптимизированные статические ресурсы, которые можно развернуть"
    ],
    "correctIndex": 3,
    "explanation": "Продакшен-сборка Vite компилирует и упаковывает приложение в оптимизированные статические ресурсы. Эти файлы может раздавать статический хостинг.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\nПри клике на hi записывается ли parent?",
    "options": [
      "Нет, потому что узел DOM p находится вне div",
      "Нет, потому что порталы останавливают все события",
      "Да, потому что события всплывают по дереву React",
      "Только после полной перезагрузки страницы"
    ],
    "correctIndex": 2,
    "explanation": "Элемент p помещается в document.body, но Modal остаётся дочерним элементом div в дереве React. События клика всплывают по этой иерархии React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
    {
    "id": 290,
    "type": "practical",
    "question": "```\nclass Boundary extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  reset = () => this.setState({ failed: false });\n  render() { return this.state.failed ? <button onClick={this.reset}>retry</button> : this.props.children; }\n}\nfunction Panel({ fail }) { if (fail) throw new Error(\"boom\"); return <p>ok</p>; }\nfunction App() {\n  const [fail, setFail] = React.useState(true);\n  return <><button onClick={() => setFail(false)}>fix</button><Boundary><Panel fail={fail} /></Boundary></>;\n}\n```\n\nПосле клика \"fix\", а затем \"retry\", что отрендерится?",
    "options": [
      "Fallback навсегда, до перезагрузки страницы",
      "Panel снова, потому что сброс состояния границы очищает ошибку, и Panel теперь рендерится нормально",
      "Fallback снова, потому что граница, однажды упавшая, больше никогда не может рендерить детей",
      "Ничего, потому что смена fail размонтирует границу"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError переключает границу на её fallback. Клик по retry очищает это состояние, поэтому React снова рендерит детей; поскольку fail теперь false, Panel рендерит \"ok\", а не выбрасывает ошибку.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\nfunction Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\n```\n\nРендер Bad внутри B показывает что?",
    "options": [
      "Вывод дочернего элемента в любом случае",
      "fallback",
      "Неперехваченную ошибку без UI",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError обновляет состояние границы после того, как потомок выбрасывает ошибку во время рендера. Затем граница рендерит свой запасной UI.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\n```\n\nОбёрнутый в StrictMode, сколько раз render записывается при начальном монтировании в режиме разработки?",
    "options": [
      "Ноль раз",
      "Один раз",
      "Два раза",
      "Четыре раза"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode в режиме разработки дважды вызывает функции рендера, чтобы выявить нечистый рендер. Продакшен не выполняет этот дополнительный рендер.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\nВ StrictMode в режиме разработки что записывается при начальном монтировании?",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode в режиме разработки имитирует unmount и remount. Настройка эффекта выполняется, очистка выполняется, и настройка выполняется снова.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\n```\n\nСколько рендеров вызывает тайм-аут в React 18?",
    "options": [
      "Один",
      "Два",
      "Три",
      "Ноль"
    ],
    "correctIndex": 0,
    "explanation": "Автоматическое объединение React 18 также охватывает обратные вызовы setTimeout. Оба обновления обрабатываются вместе, и итоговое значение равно 2.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
    {
    "id": 295,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => setTimeout(() => { setN(x => x + 1); setN(x => x + 1); }, 0);\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nВ React 18 или новее после срабатывания тайм-аута какое число покажется и сколько рендеров вызовут оба обновления?",
    "options": [
      "1, потому что второе обновление перезаписывает первое",
      "2, но компонент рендерится дважды, по одному разу на обновление",
      "2 после одного пакетного рендера, потому что React 18+ батчит обновления и внутри тайм-аутов",
      "0 до следующего клика по кнопке"
    ],
    "correctIndex": 2,
    "explanation": "Автоматический батчинг React 18 работает внутри тайм-аутов, промисов и нативных обработчиков, а не только в обработчиках React. Два функциональных обновления компонуются в 2 и сбрасываются одним пакетным рендером.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\n```\n\nПри начальном монтировании Profile читает ожидающий промис. Что рендерится?",
    "options": [
      "loading",
      "Пустой Profile",
      "Предыдущий UI профиля",
      "Сообщение об ошибке"
    ],
    "correctIndex": 0,
    "explanation": "При начальном монтировании предыдущего содержимого для сохранения нет, поэтому Suspense показывает свой запасной вариант, пока Profile приостановлен.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\nПосле разрешения импорта что рендерит Suspense?",
    "options": [
      "loading навсегда",
      "Импортированный компонент Chart",
      "Новую границу ошибок",
      "Ничего до клика"
    ],
    "correctIndex": 1,
    "explanation": "Ленивый загрузчик разрешается в модуль с экспортом компонента по умолчанию. React затем рендерит этот компонент и скрывает запасной вариант.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\n```\n\nКакие два текста рендерятся?",
    "options": [
      "light и dark",
      "dark и blue",
      "blue и blue",
      "light и blue"
    ],
    "correctIndex": 1,
    "explanation": "Каждый вызов useContext читает ближайший подходящий Provider над ним. Первый Child видит dark, а вложенный Child видит blue.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "```\nfunction Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\n```\n\nЕсли ids переупорядочиваются, что происходит с состоянием каждого Item?",
    "options": [
      "Всё состояние теряется",
      "Состояние перемещается только на первую позицию",
      "Состояние следует за индексом массива",
      "Состояние остаётся с тем же id, потому что ключ стабилен"
    ],
    "correctIndex": 3,
    "explanation": "Стабильные ключи позволяют React идентифицировать тот же экземпляр компонента после переупорядочивания. Состояние каждого Item остаётся с его id вместо его позиции.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\n```\n\nВ тесте что должно оборачивать клик и завершать переход?",
    "options": [
      "Suspense",
      "createPortal",
      "act",
      "React.memo"
    ],
    "correctIndex": 2,
    "explanation": "act оборачивает взаимодействия, чтобы React сбросил результирующие обновления состояния и эффекты перед утверждениями. Используйте его асинхронную форму, когда переход завершается асинхронно.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "concurrent-react"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Что происходит, когда функциональный компонент возвращает undefined вместо JSX, null или фрагмента?",
    "options": [
      "Он рендерит видимое слово undefined",
      "React выбрасывает ошибку, потому что компонент должен возвращать допустимый узел React, например элемент, строку, массив, фрагмент или null",
      "Он рендерит пустой текстовый узел и сохраняет предыдущий интерфейс",
      "Он возвращает последний успешно отрендеренный вывод"
    ],
    "correctIndex": 1,
    "explanation": "Компонент может вернуть null, чтобы ничего не рендерить, но undefined не является допустимым возвращаемым значением, поэтому React выбрасывает ошибку, а не трактует его как пустое значение.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "rendering"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Как написать комментарий внутри дочерних элементов JSX?",
    "options": [
      "Начать строку с // внутри разметки JSX",
      "Использовать комментарии HTML напрямую между тегами JSX",
      "Добавить комментарий CSS внутрь атрибутов тега",
      "Обернуть его в фигурные скобки как комментарий-выражение JavaScript, например {/* note */}"
    ],
    "correctIndex": 3,
    "explanation": "Дочерние элементы JSX — это разметка, а не обычный JavaScript, поэтому комментарий JS нужно поместить внутрь контейнера выражения с фигурными скобками.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Какая пара имён атрибутов соответствует соглашению React о camelCase вместо написания в HTML?",
    "options": [
      "class и for",
      "htmlFor и tabIndex",
      "onclick и onchange",
      "stroke-width и clip-path"
    ],
    "correctIndex": 1,
    "explanation": "React отображает props JSX в camelCase, такие как htmlFor и tabIndex, на их атрибуты DOM. Для обработчиков в нижнем регистре и имён SVG с дефисом нужно использовать написание prop в React.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "В function Panel({ title = '' }) { ... }, когда используется значение title по умолчанию?",
    "options": [
      "Всякий раз, когда title является ложным значением, включая null и ''",
      "При каждом рендере, переопределяя переданное title",
      "Только когда prop title равен undefined",
      "Только после первого обновления состояния"
    ],
    "correctIndex": 2,
    "explanation": "Значения по умолчанию при деструктуризации применяются, когда свойство равно undefined. Передача null или пустой строки сохраняет переданное значение.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Дочерний компонент получает объект user через props. Что верно, если дочерний компонент напрямую изменяет user.name?",
    "options": [
      "Дочерний компонент не должен изменять props; данными владеет родитель и должен создать новый объект через обновление состояния",
      "Изменение props — рекомендуемый способ обновить родительский компонент",
      "React автоматически перерендерит родительский компонент, потому что объект изменился",
      "Изменение безвредно, потому что React глубоко замораживает props"
    ],
    "correctIndex": 0,
    "explanation": "Props — это входные данные от родителя только для чтения. Их изменение нарушает контракт потока данных и не гарантирует запуск обновления родителя, необходимого для повторного рендера.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "immutable-updates"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Почему обработчик событий иногда выводит старое значение после вызова сеттера состояния в том же обработчике?",
    "options": [
      "Сеттеры по замыслу выводят в устаревшую консоль",
      "Обработчик замыкается на снимок состояния из рендера, создавшего его",
      "Обработчик событий запускается до того, как компонент существует",
      "Сеттеры состояния синхронно обновляют локальную переменную"
    ],
    "correctIndex": 1,
    "explanation": "Переменные состояния — это снимки для конкретного рендера. Вызов сеттера планирует следующий рендер; текущий обработчик по-прежнему видит захваченное им значение.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Когда сеттер вызван со значением, равным текущему состоянию по Object.is, что может сделать React?",
    "options": [
      "Он может прекратить рендер потомков, решив, что состояние не изменилось",
      "Он всегда падает, потому что идентичное состояние недопустимо",
      "Он форсирует полную перезагрузку страницы для применения значения",
      "Он преобразует значение в строку перед сравнением"
    ],
    "correctIndex": 0,
    "explanation": "React использует Object.is для сравнения состояния и может прекратить рендер при его неизменности, хотя сначала всё же может один раз отрендерить сам компонент, прежде чем принять решение.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "rendering"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "С React 17, где прикрепляются корневые слушатели синтетических событий для дерева createRoot?",
    "options": [
      "На document.body для каждого приложения React на странице",
      "В корневом контейнере этого дерева React",
      "Внутри каждого отдельного узла DOM во время рендера",
      "Только на самом внешнем элементе HTML всей страницы"
    ],
    "correctIndex": 1,
    "explanation": "React прикрепляет слушатели синтетических событий в корневом контейнере, переданном в createRoot; именно поэтому порталы примечательны: их события по-прежнему проходят через дерево React.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "portals"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "В иерархии всплывающих обработчиков что описывают event.target и event.currentTarget?",
    "options": [
      "Оба всегда описывают элемент, владеющий обработчиком",
      "target — владелец обработчика; currentTarget — самый глубокий дочерний элемент",
      "currentTarget доступен только в событиях форм",
      "target — исходный узел; currentTarget — элемент, чей обработчик выполняется"
    ],
    "correctIndex": 3,
    "explanation": "target — это место, где возникло событие. При всплытии currentTarget меняется на каждый элемент, чей обработчик выполняется в данный момент.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Какие значения дочерних элементов JSX ничего видимого не рендерят?",
    "options": [
      "0 и пустая строка",
      "NaN и строка 'false'",
      "Массивы, содержащие null",
      "null, undefined, true и false"
    ],
    "correctIndex": 3,
    "explanation": "React игнорирует null, undefined и булевы значения как вывод для рендера. Числа и строки, включая 0, рендерятся как текст.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Что верно о уникальности ключей в разных списках?",
    "options": [
      "Ключи должны быть глобально уникальными во всём приложении",
      "Каждый ключ должен быть числовым идентификатором базы данных",
      "Ключам нужно быть уникальными только среди соседних элементов в одном списке",
      "Ключи должны совпадать с текстом элемента"
    ],
    "correctIndex": 2,
    "explanation": "Примирение сравнивает соседние элементы, поэтому один и тот же ключ можно повторно использовать в другом списке или поддереве без конфликта.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Почему сокращённая запись фрагмента <> не может получить key в отображаемом списке?",
    "options": [
      "Сокращённая запись не принимает props, поэтому элементу map с ключом нужен <Fragment key={...}>",
      "Фрагменты вообще нельзя использовать в списках",
      "Ключи принадлежат только элементам DOM, а не фрагментам",
      "Сокращённая запись автоматически генерирует ключ"
    ],
    "correctIndex": 0,
    "explanation": "Сокращённые фрагменты не могут принимать атрибуты. Для фрагмента с ключом в списке используйте явный компонент Fragment с prop key.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Неконтролируемое поле ввода использует defaultValue. Что происходит, если родитель позже меняет prop defaultValue?",
    "options": [
      "Поле всегда сбрасывается к новому значению по умолчанию при каждом рендере",
      "React выбрасывает ошибку, потому что defaultValue неизменяем",
      "Поле автоматически становится контролируемым",
      "Отображаемое значение после монтирования не обновляется, потому что полем владеет DOM"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue только задаёт начальное значение неконтролируемого поля при его первом монтировании. Более поздние изменения игнорируются, чтобы сохранить отредактированное пользователем значение в DOM.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Чем элементы textarea и select в React отличаются от их обычных форм в HTML?",
    "options": [
      "Textarea по-прежнему требует текст между своими тегами",
      "Select помечает параметры атрибутом checked",
      "React использует value с onChange для textarea и value для select вместо дочерних элементов option, помеченных selected",
      "Оба игнорируют onChange и отправляются по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "React нормализует эти элементы вокруг контролируемых props value. Начальный текст textarea берётся из value, а выбор select — из его prop value.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Компонент Layout рендерит <main>{children}</main>, чтобы вызывающие компоненты передавали произвольное содержимое страницы. Какой это шаблон?",
    "options": [
      "Наследование через базовый класс",
      "Композиция через вложение (containment)",
      "Подъём состояния в Layout",
      "Мемоизация содержимого страницы"
    ],
    "correctIndex": 1,
    "explanation": "Вложение — это композиция: Layout не знает содержимое заранее и предоставляет слот children, который заполняет вызывающий компонент.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Зачем использовать фрагмент для строк таблицы вместо оборачивающего <div>?",
    "options": [
      "Фрагменты создают shadow DOM внутри таблиц",
      "React всегда удалял бы div",
      "Фрагменты автоматически сортируют строки таблицы",
      "Div внутри таблицы может создать недопустимую вложенность HTML, а фрагмент не добавляет элемент"
    ],
    "correctIndex": 3,
    "explanation": "React рендерит настоящий div там, где он записан, что может нарушить структуру таблицы. Фрагмент группирует ячейки, не добавляя промежуточный элемент.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Почему код не должен предполагать, что props.children всегда является массивом?",
    "options": [
      "JSX всегда нормализует children к массиву",
      "Children могут содержать только элементы компонентов",
      "Children непрозрачен: это может быть один узел, строка, массив или фрагмент",
      "Children — это DOM NodeList"
    ],
    "correctIndex": 2,
    "explanation": "React передаёт children, не гарантируя тип контейнера. Коду, которому нужно итерироваться, следует использовать утилиты React.Children вместо предположения о массиве.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Какое утверждение правильно классифицирует useState, useEffect, useContext, useRef, useMemo и useCallback?",
    "options": [
      "useRef и useContext — это браузерные API, а не хуки",
      "Только useState и useEffect являются настоящими хуками",
      "Все они создаются рантаймом JSX",
      "Все они — встроенные хуки, предоставляемые React"
    ],
    "correctIndex": 3,
    "explanation": "Это одни из встроенных хуков React. Они подчиняются тем же Правилам хуков, что и пользовательские хуки, хотя каждый служит своей цели.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "useState"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Три функциональных обновления выполняются в одном обработчике: setN(n => n + 1) три раза из 0. Каков результат?",
    "options": [
      "1, потому что все три читают один и тот же снимок значения 0",
      "3, потому что каждый апдейтер получает результат, поставленный в очередь предыдущим",
      "Ошибка, потому что функциональные обновления нельзя ставить в очередь",
      "Случайное значение между 0 и 3"
    ],
    "correctIndex": 1,
    "explanation": "Функции обновления ставятся в очередь и применяются по порядку во время следующего рендера, каждая получает последнее поставленное в очередь состояние, а не снимок рендера.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Состояние содержит { name: 'Ada', age: 30 }. Вызов setUser({ name: 'Grace' }) заменяет состояние чем?",
    "options": [
      "{ name: 'Grace', age: 30 }, потому что объекты сливаются автоматически",
      "Только { name: 'Grace' }; age отбрасывается, потому что сеттеры заменяют, а не сливают",
      "Ошибкой, потому что частичные объекты запрещены",
      "Старым объектом с изменённым на месте name"
    ],
    "correctIndex": 1,
    "explanation": "Сеттеры useState заменяют значение целиком. Чтобы сохранить нетронутые поля, распределите предыдущий объект в новый.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "immutable-updates"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Эффект объявлен как useEffect(() => { sync(); }) без массива зависимостей. Когда он выполняется?",
    "options": [
      "Только при монтировании",
      "Только когда меняются props",
      "После каждого зафиксированного рендера",
      "Во время рендера, до фиксации DOM"
    ],
    "correctIndex": 2,
    "explanation": "Без массива зависимостей React запускает эффект после каждой фиксации рендера и запускает любую очистку перед следующим запуском.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "В ментальной модели React какова основная задача useEffect?",
    "options": [
      "Вычислять производный вывод рендера во время рендера",
      "Синхронизироваться с внешней системой, такой как подписка, таймер или DOM API",
      "Заменять props глобальным хранилищем",
      "Выполняться только при серверном рендере"
    ],
    "correctIndex": 1,
    "explanation": "Эффекты связывают React с системами вне его вывода рендера и должны очищать всё, что настроили, при изменении зависимостей или размонтировании компонента.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "custom-hooks"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Что верно об объекте, возвращаемом useRef, между повторными рендерами одного экземпляра?",
    "options": [
      "Новый объект ref создаётся при каждом рендере",
      "React возвращает одну и ту же идентичность объекта ref для этого экземпляра",
      "Ref пересоздаётся при любом изменении props",
      "Объекты ref разделяются между разными экземплярами"
    ],
    "correctIndex": 1,
    "explanation": "useRef создаёт один стабильный изменяемый контейнер на экземпляр компонента. Его идентичность сохраняется, хотя его текущее значение после аргумента первого рендера игнорируется.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Запись ref.current = 5 внутри обработчика клика меняет сохранённое значение, но сама по себе не делает что?",
    "options": [
      "Не обновляет контейнер ref для будущих чтений",
      "Не запускает эффекты, чья зависимость — этот ref",
      "Не сохраняет значение в глобальном хранилище",
      "Не планирует повторный рендер для отображения нового значения"
    ],
    "correctIndex": 3,
    "explanation": "Refs — это изменяемые обходные пути, а не реактивное состояние. Чтение ref.current во время рендера показывает последнее записанное значение, но запись в него не запускает рендер.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "useMemo(factory, [user]) повторно запускает свою фабрику на более позднем рендере, хотя user выглядит равным. Что, скорее всего, произошло?",
    "options": [
      "Зависимость user — новая идентичность объекта, поэтому сравнение Object.is не проходит",
      "React игнорирует массивы зависимостей для объектов",
      "useMemo автоматически глубоко сравнивает обычные объекты",
      "Фабрика всегда повторно запускается, когда существует состояние"
    ],
    "correctIndex": 0,
    "explanation": "Зависимости сравниваются с Object.is поэлементно. Свежесозданный объект никогда не равен предыдущему по Object.is, поэтому кэшированное значение пересчитывается.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Запускается ли фабрика useMemo при самом первом рендере компонента?",
    "options": [
      "Нет. Она запускается только после первого изменения зависимостей",
      "Да. Она вычисляет значение для этого рендера и может кэшировать его для последующих рендеров",
      "Только в Strict Mode при разработке",
      "Только когда компонент перерендеривается"
    ],
    "correctIndex": 1,
    "explanation": "useMemo вычисляет значение во время первого рендера, как любая другая логика хука. Кэширование помогает только последующим рендерам с неизменёнными зависимостями.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "rendering"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Родитель передаёт результат useCallback мемоизированному дочернему компоненту с неизменёнными зависимостями. Какое дополнительное условие всё равно требуется, чтобы дочерний компонент пропустил рендер?",
    "options": [
      "Дочерний компонент должен быть обёрнут в React.memo (или иначе прекращать рендер), а его остальные props должны оставаться равными",
      "Один useCallback предотвращает рендер всех потомков",
      "Родительский компонент также должен быть мемоизирован",
      "Колбэк не должен принимать аргументов"
    ],
    "correctIndex": 0,
    "explanation": "useCallback только стабилизирует идентичность функции. Немемоизированный дочерний компонент всё равно перерендерится, когда это сделает его родитель, и стабильный prop не даст эффекта.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "const read = useCallback(() => count, []) создан, когда count равен 10. После того как count станет 20, что вернёт read()?",
    "options": [
      "10, потому что колбэк с пустыми зависимостями навсегда захватывает count первого рендера",
      "20, потому что замыкания всегда видят последнее состояние",
      "Ошибка, потому что пустые зависимости недопустимы",
      "Текущее значение prop от родителя"
    ],
    "correctIndex": 0,
    "explanation": "Пустой массив зависимостей означает, что колбэк создаётся один раз и сохраняет захваченные переменные первого рендера, что даёт устаревшее замыкание, если он читает изменяющееся состояние.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "useState"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Что верно о функции dispatch, возвращаемой useReducer?",
    "options": [
      "Её идентичность стабильна между повторными рендерами для этого экземпляра хука",
      "Она меняет идентичность при любом изменении типа действия",
      "Новый dispatch создаётся для каждого полезного содержимого действия",
      "Она стабильна только в классовых компонентах"
    ],
    "correctIndex": 0,
    "explanation": "React гарантирует стабильную идентичность dispatch, поэтому его безопасно опускать из массивов зависимостей и передавать вниз, не ломая мемоизацию.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "hooks"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Что должен делать редьюсер, переданный в useReducer, когда получает действие?",
    "options": [
      "Изменять предыдущее состояние и возвращать его",
      "Выполнять сетевые запросы во время редукции",
      "Чисто вычислять и возвращать следующее состояние без побочных эффектов",
      "Вызывать сеттер компонента для сохранения результатов"
    ],
    "correctIndex": 2,
    "explanation": "Редьюсеры должны быть чистыми: одинаковые входные состояние и действие дают одинаковое следующее состояние. Побочные эффекты, такие как запросы или таймеры, относятся к эффектам или обработчикам событий.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Когда значение по умолчанию из createContext(value) используется useContext?",
    "options": [
      "Только когда выше потребителя нет подходящего Provider",
      "Всякий раз, когда ближайший Provider передаёт undefined",
      "При первом рендере даже внутри Provider",
      "Всякий раз, когда потребитель перерендеривается"
    ],
    "correctIndex": 0,
    "explanation": "Аргумент по умолчанию — это резервное значение при отсутствии Provider. Внутри Provider потребители вместо него получают значение Provider.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Два компонента каждый вызывают useCounter(). Как связано их состояние счётчика?",
    "options": [
      "Оба компонента разделяют один счётчик, хранящийся в хуке",
      "Второй вызов перезаписывает состояние первого компонента",
      "Каждый вызов владеет независимым состоянием; хук разделяет логику, а не один экземпляр состояния",
      "Состояние разделяется только если оба используют одно имя переменной"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательский хук — это функция, вызываемая для каждого экземпляра компонента. Каждый вызов выполняет собственный useState, поэтому разделяется только переиспользуемая логика.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "useId возвращает строку вида ':r0:'. Почему такой идентификатор может быть неудобен в качестве сырого селектора CSS?",
    "options": [
      "Идентификаторы HTML никогда не могут содержать пунктуацию",
      "Двоеточия допустимы в идентификаторе HTML, но их нужно экранировать в селекторе CSS",
      "React запрещает использовать идентификатор в любом селекторе",
      "Двоеточия заставляют идентификатор меняться при каждом рендере"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированные идентификаторы уникальны и стабильны при гидратации, но символы, такие как ':', нужно экранировать при использовании в querySelector или селекторах таблиц стилей.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Что isPending === true из useTransition сообщает интерфейсу?",
    "options": [
      "Компонент размонтирован и должен показать ошибку",
      "Обновление перехода всё ещё обрабатывается, поэтому предыдущий интерфейс может оставаться видимым",
      "Все обновления состояния навсегда заблокированы",
      "Приложение рендерится на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Флаг pending сигнализирует, что несрочный переход ещё не зафиксирован. Интерфейсы часто показывают тонкий индикатор занятости, сохраняя текущий контент на экране.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Какое расположение вызовов хуков соответствует Правилам хуков?",
    "options": [
      "После раннего return внутри компонента",
      "Внутри обработчиков событий и колбэков",
      "Внутри циклов или условных блоков",
      "Безусловно на верхнем уровне компонента или пользовательского хука"
    ],
    "correctIndex": 3,
    "explanation": "Хуки должны выполняться в одном и том же порядке при каждом рендере. Ранние return, условия, циклы и вложенные функции могут менять этот порядок.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Какая чистота ожидается от функции рендера в React?",
    "options": [
      "Она может свободно изменять props и существующее состояние",
      "Она должна запускать сетевые запросы во время рендера",
      "При одинаковых props и состоянии она возвращает одинаковые элементы без побочных эффектов и изменения существующих данных",
      "Она должна напрямую возвращать узел DOM"
    ],
    "correctIndex": 2,
    "explanation": "Рендер должен быть чистым вычислением интерфейса. React может рендерить, отбрасывать или повторять работу, поэтому побочные эффекты и изменения во время рендера вызывают ошибки.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Div в заданной позиции заменяется span с теми же дочерними элементами и ключом. Что происходит с состоянием потомков?",
    "options": [
      "Старое поддерево размонтируется, и состояние теряется, потому что изменился тип элемента",
      "Состояние потомков сохраняется, потому что позиция неизменна",
      "React автоматически сливает состояния div и span",
      "Меняется только тег DOM на месте"
    ],
    "correctIndex": 0,
    "explanation": "Примирение сопоставляет по позиции и типу. Изменение типа отбрасывает старое поддерево fiber, включая его состояние, и монтирует новое.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что позволяет архитектура Fiber в React во время большого рендера?",
    "options": [
      "Рендер всегда блокирует главный поток до завершения",
      "Fiber хранят данные в базе данных",
      "Только классовые компоненты используют Fiber",
      "Работу можно приостанавливать, уступать, возобновлять или отменять в пользу обновления с более высоким приоритетом"
    ],
    "correctIndex": 3,
    "explanation": "Fiber разбивает рендер на прерываемые единицы работы с приоритетами, позволяя React сохранять отзывчивость ввода при рендере больших деревьев.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Что делает flushSync из react-dom, когда вызывается внутри обработчика событий?",
    "options": [
      "Он отключает обновления состояния до следующего тика",
      "Он преобразует компонент в серверный компонент",
      "Он мемоизирует обработчик, чтобы он запускался один раз",
      "Он заставляет React синхронно сбросить ожидающую работу перед возвратом"
    ],
    "correctIndex": 3,
    "explanation": "flushSync — это обходной путь, синхронно фиксирующий обновления. Он существует для случаев, подобных измерению DOM после обновления, но при чрезмерном использовании может ухудшить производительность.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Как симуляция эффектов Strict Mode только для разработки выявляет недостающие очистки?",
    "options": [
      "Она запускает эффекты раз в секунду бесконечно",
      "Она отключает все эффекты при разработке",
      "Она монтирует, размонтирует и перемонтирует эффекты, так что недостающая очистка даёт видимое дублирующееся поведение",
      "Она преобразует функциональные компоненты в классы"
    ],
    "correctIndex": 2,
    "explanation": "Strict Mode дважды вызывает эффекты при разработке, чтобы выявить ошибки, где настройке не соответствует очистка, например утечки подписок или дублирующиеся таймеры.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Кнопка, отрендеренная через createPortal внутри div с onClick: при клике по ней запускаются какие обработчики?",
    "options": [
      "Запускаются только обработчики document, потому что порталы покидают дерево",
      "Запускаются обработчики предков React портала, потому что события всплывают через дерево React",
      "Для дочерних элементов портала не запускается никаких обработчиков",
      "Вместо этого запускаются обработчики соседних элементов контейнера DOM"
    ],
    "correctIndex": 1,
    "explanation": "Порталы рендерятся в другом месте DOM, но остаются в дереве компонентов React, а синтетические события распространяются по этой иерархии React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Помимо рендера резервного интерфейса, для чего обычно используется componentDidCatch в границе обработки ошибок?",
    "options": [
      "Для запроса данных, вызвавших ошибку",
      "Для логирования ошибки и стека компонентов для телеметрии",
      "Для автоматического повтора упавшего рендера",
      "Для установки состояния во время рендера"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError переключает интерфейс на резервный, а componentDidCatch — это место для сообщения об ошибке и её стеке в систему мониторинга.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Где следует разместить границу Suspense, чтобы оболочка страницы оставалась видимой, пока панель загружается?",
    "options": [
      "Вокруг корня всего приложения во всех случаях",
      "Внутри самого приостанавливающегося компонента",
      "Только вокруг приостанавливающейся панели, чтобы окружающая разметка оставалась зафиксированной",
      "Только в классовой границе обработки ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Гранулярные границы позволяют незатронутым частям интерфейса оставаться интерактивными, пока ближайшая граница показывает свой резервный вариант для приостановившегося поддерева.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Когда обычно загружается отдельный чанк для компонента React.lazy?",
    "options": [
      "Когда ленивый компонент рендерится впервые (или его импорт иным образом запускается), а не обязательно при начальной загрузке бандла",
      "Всегда во время начального запроса HTML",
      "Когда пользователь наводит курсор на любую ссылку на странице",
      "Только после полной перезагрузки страницы"
    ],
    "correctIndex": 0,
    "explanation": "lazy оборачивает динамический импорт, чтобы сборщики вынесли компонент в отдельный чанк, который запрашивается, когда рендеру он впервые нужен за Suspense.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Зачем часто меняющиеся значения отделять от редко меняющихся в разные контексты?",
    "options": [
      "Чтобы React мог полностью пропустить рендер Provider",
      "Чтобы потребители редко меняющегося значения не перерендеривались при изменении частого",
      "Потому что один контекст может содержать только одно значение",
      "Потому что значения контекста хранятся в localStorage"
    ],
    "correctIndex": 1,
    "explanation": "Изменение Provider перерендеривает его потребителей. Разные контексты сужают круг потребителей, затрагиваемых каждым видом обновления.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "В React 19 что может вернуть колбэк-ref, чтобы определить очистку при размонтировании?",
    "options": [
      "Только булев флаг",
      "Новый элемент DOM",
      "Функцию очистки, которую React вызовет вместо вызова колбэка с null для этого разрушения",
      "Promise, разрешающийся при размонтировании"
    ],
    "correctIndex": 2,
    "explanation": "Колбэк-ref в React 19 могут возвращать функцию очистки. React запускает её при размонтировании элемента или смене колбэка как альтернативу соглашению о вызове с null.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Когда состояние поднято к родителю, как дочерний компонент его обновляет?",
    "options": [
      "Дочерний компонент присваивает состояние родителя через ref",
      "Дочерний компонент по умолчанию отправляет DOM CustomEvent",
      "Родитель передаёт callback-prop, и дочерний компонент вызывает его с новым значением",
      "Дочерний компонент импортирует переменную родителя и изменяет её"
    ],
    "correctIndex": 2,
    "explanation": "Подъём состояния означает, что общий владелец хранит значение и логику сеттера, передавая значение вниз и колбэк, которым дочерний компонент запрашивает изменения.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Почему React предупреждает о <input value={x} /> без onChange или readOnly?",
    "options": [
      "Потому что value всегда должно быть числом",
      "Поле контролируемо, но способа его изменить нет, поэтому оно ведёт себя как только для чтения",
      "Потому что контролируемые поля не могут иметь начальных значений",
      "Потому что React вместо этого требует defaultValue"
    ],
    "correctIndex": 1,
    "explanation": "Сочетание value с onChange делает поле редактируемым. Без обработчика изменения React предупреждает, поскольку ввод пользователя не может обновить контролируемое значение.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Какое обновление неизменяемо переименовывает второй элемент в состоянии-массиве?",
    "options": [
      "items[1].name = 'New'; setItems(items)",
      "setItems(items.push({ name: 'New' }))",
      "setItems(items.map((it, i) => i === 1 ? { ...it, name: 'New' } : it))",
      "Object.assign(items[1], { name: 'New' })"
    ],
    "correctIndex": 2,
    "explanation": "map строит новый массив и новый объект только для изменённого элемента, оставляя остальные ссылки нетронутыми для обнаружения изменений в React.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "В memo(Component, arePropsEqual), когда arePropsEqual возвращает true?",
    "options": [
      "True означает, что props различаются, поэтому React должен перерендерить",
      "True форсирует размонтирование компонента",
      "True означает, что props считаются равными, поэтому React может пропустить перерендер",
      "Возвращаемое значение используется как новые props"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательское сравнение отвечает на вопрос «равны ли они?». Возврат true сообщает React, что предыдущий вывод можно повторно использовать; false запускает перерендер.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Каков атрибут title отрендеренной кнопки?\n\n```\nfunction F() {\n  const base = { title: 'Save', disabled: true };\n  return <button {...base} title=\"Send\">Go</button>;\n}\n```",
    "options": [
      "Save, потому что props из spread всегда выигрывают",
      "Ошибка, потому что дублирующиеся props недопустимы",
      "Send, потому что явный prop title после spread переопределяет значение из spread",
      "undefined, потому что disabled удаляет title"
    ],
    "correctIndex": 2,
    "explanation": "Более поздние props выигрывают у более ранних значений из spread для того же атрибута, поэтому title=\"Send\" заменяет title из spread.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Что содержит span?\n\n```\nfunction Tag({ label = 'New' }) {\n  return <span>{label}</span>;\n}\n<Tag label={null} />\n```",
    "options": [
      "New, потому что null запускает значение по умолчанию",
      "Текст null",
      "Ничего видимого, потому что null рендерится как пустота",
      "Ошибка из-за передачи null"
    ],
    "correctIndex": 2,
    "explanation": "Значения по умолчанию при деструктуризации применяются только к undefined. null проходит дальше и рендерится как ничего.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "conditional-rendering"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Какой инлайн-стиль получает этот абзац?\n\n```\n<p style={{ backgroundColor: 'navy', fontWeight: 700 }}>Hi</p>\n```",
    "options": [
      "CSS-класс с именем backgroundColor",
      "Ошибка, потому что числа недопустимы в стилях",
      "backgroundColor, установленный как буквальное пользовательское свойство",
      "background-color navy и жирное начертание шрифта"
    ],
    "correctIndex": 3,
    "explanation": "React преобразует ключи стиля в camelCase в свойства CSS и добавляет px там, где числовому значению нужна единица, считая fontWeight свойством без единицы.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Какой текст появляется внутри div?\n\n```\nfunction F() {\n  const count = 3;\n  return <div>{count && <b>Ready</b>}</div>;\n}\n```",
    "options": [
      "Только Ready, потому что && отбрасывает левый операнд",
      "Ничего, потому что count не является булевым значением",
      "3Ready, потому что 3 истинно, поэтому элемент рендерится после числа 3",
      "Ошибка, потому что числа не могут быть дочерними элементами JSX"
    ],
    "correctIndex": 2,
    "explanation": "Выражение && вычисляется в правую сторону только когда левая сторона истинна, и здесь само левое значение 3 также рендерится как дочерний элемент.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Какие списки рендерятся при videos = []?\n\n```\nfunction Feed({ videos }) {\n  return videos.length ? <ul>{videos.map(v => <li key={v.id}>{v.title}</li>)}</ul> : <p>Empty</p>;\n}\n```",
    "options": [
      "Пустой <ul> без резервного варианта",
      "<p>Empty</p>, потому что тернарный оператор выбирает резервную ветку",
      "Ошибка от вызова map на пустом массиве",
      "Число 0"
    ],
    "correctIndex": 1,
    "explanation": "Проверка длины ложна для пустого массива, поэтому тернарный оператор рендерит абзац Empty вместо списка.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Какой текст рендерит этот список?\n\n```\nfunction Names() {\n  return <ul>{['Ana','Bo','Cy'].filter(n => n.length > 2).map(n => <li key={n}>{n}</li>)}</ul>;\n}\n```",
    "options": [
      "Ana и Cy",
      "Ana, Bo и Cy",
      "Только Bo",
      "Только Cy"
    ],
    "correctIndex": 0,
    "explanation": "filter оставляет имена длиннее двух символов, оставляя Ana и Cy, которые map затем рендерит как элементы списка.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Что происходит при отправке этой формы без preventDefault?\n\n```\nfunction F() {\n  return <form onSubmit={() => console.log('saved')}><button>Save</button></form>;\n}\n```",
    "options": [
      "Выполняется только лог; React всегда предотвращает значения по умолчанию",
      "Форма недопустима, и React блокирует отправку",
      "Обработчик логирует saved, и также происходит стандартная отправка/навигация браузера",
      "Ничего, потому что у button нет type"
    ],
    "correctIndex": 2,
    "explanation": "React не вызывает preventDefault за вас. Без него браузер выполняет стандартную отправку формы, что может перезагрузить страницу.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "После того как пользователь отметит изначально неотмеченный флажок, чем станет checked?\n\n```\nfunction Box() {\n  const [on, setOn] = useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```",
    "options": [
      "Строкой 'on' от флажка",
      "false, потому что prop checked никогда не меняется",
      "true, прочитанным из e.target.checked",
      "undefined до отправки"
    ],
    "correctIndex": 2,
    "explanation": "Для флажков событие изменения даёт в target.checked новое булево значение, которое обновляет контролируемый prop checked.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Сколько элементов возвращает Children.toArray для этих дочерних элементов?\n\n```\nimport { Children } from 'react';\nfunction Count(props) {\n  return <div>{Children.toArray(props.children).length}</div>;\n}\n<Count>{null}<i key=\"a\" />{false}</Count>\n```",
    "options": [
      "3, считая каждый слот",
      "2, считая null, но не false",
      "1, потому что toArray опускает дочерние элементы null и булевы",
      "0, потому что утилиты Children отклоняют null"
    ],
    "correctIndex": 2,
    "explanation": "Children.toArray нормализует дочерние элементы в массив, отбрасывая пустые значения, такие как null и false.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "<Panel start={7} />, затем родитель перерендеривается с start={9}. Какое значение остаётся в состоянии?\n\n```\nfunction Panel({ start }) {\n  const [value] = useState(start);\n  return <span>{value}</span>;\n}\n```",
    "options": [
      "9, потому что состояние отслеживает последний prop",
      "7, потому что useState использует свой аргумент только при начальном монтировании",
      "Ошибка, потому что props не могут задавать начальное состояние",
      "0, потому что useState игнорирует аргументы"
    ],
    "correctIndex": 1,
    "explanation": "Аргумент начального значения используется только при монтировании экземпляра компонента. Более поздние изменения props не перезадают существующее состояние.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "props"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Начиная с n = 5, чему равно n после срабатывания таймаута?\n\n```\nfunction C() {\n  const [n, setN] = useState(5);\n  const later = () => setTimeout(() => { setN(n + 1); setN(n + 1); }, 10);\n  return <button onClick={later}>{n}</button>;\n}\n```",
    "options": [
      "6, потому что оба вызова используют захваченное n = 5",
      "7, потому что поставленные в очередь обновления накапливаются",
      "5, потому что таймауты не могут устанавливать состояние",
      "Ошибка, потому что setState недоступен в таймерах"
    ],
    "correctIndex": 0,
    "explanation": "Колбэк таймаута захватывает отрендеренное n, поэтому оба обновления с прямым значением ставят в очередь 6. Чтобы накапливаться дважды, нужны функциональные обновления.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Что выводится при монтировании и затем после одного клика?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    console.log('run ' + n);\n    return () => console.log('clean ' + n);\n  }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "run 0, run 1, clean 1",
      "clean 0, run 0, run 1",
      "run 0, clean 0, run 1",
      "Только run 0 до размонтирования"
    ],
    "correctIndex": 2,
    "explanation": "Когда n меняется, React запускает предыдущую очистку (замыкающуюся на n = 0) перед повторным запуском эффекта с n = 1.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Сколько раз этот эффект логирует на первых двух зафиксированных рендерах в приложении без Strict Mode?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => console.log('commit'));\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "Дважды, по одному разу после каждой фиксации",
      "Один раз, только при монтировании",
      "Ноль раз при разработке",
      "Один раз на переменную состояния"
    ],
    "correctIndex": 0,
    "explanation": "Без массива зависимостей эффект запускается после каждого зафиксированного рендера, поэтому монтирование и обновление по клику каждое дают по логу.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Кнопка сохраняет r.current = setInterval(tick, 1000) в ref, а очистка при размонтировании очищает интервал из r.current. Что происходит после размонтирования?",
    "options": [
      "Тики продолжаются, потому что refs переживают размонтирование",
      "React автоматически очищает каждый когда-либо созданный интервал",
      "Дальнейшие тики не выполняются, потому что очистка очищает сохранённый идентификатор интервала",
      "Компонент перерендеривается, чтобы остановить таймер"
    ],
    "correctIndex": 2,
    "explanation": "Хранение идентификатора в ref позволяет очистке эффекта очистить именно этот интервал при размонтировании компонента.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Состояние tick родителя меняется дважды, пока a остаётся 4. Сколько раз запускается compute?\n\n```\nfunction C({ a }) {\n  const [tick, setTick] = useState(0);\n  const v = useMemo(() => compute(a), [a]);\n  return <button onClick={() => setTick(t => t + 1)}>{v}:{tick}</button>;\n}\n```",
    "options": [
      "Три раза, по одному на рендер",
      "Ноль раз, пока не изменится a",
      "Дважды, потому что изменился tick",
      "Один раз, при первом рендере"
    ],
    "correctIndex": 3,
    "explanation": "Зависимость a никогда не меняется, поэтому useMemo возвращает кэшированное значение на перерендерах, вызванных родителем.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "state"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Мемоизированный Row получает onGo, созданный инлайн при каждом рендере. После того как родитель инкрементирует несвязанное состояние, что происходит?",
    "options": [
      "Row перерендеривается, потому что инлайн-функция каждый раз является новой идентичностью prop",
      "Row всегда пропускает рендер, потому что memo сравнивает тела функций",
      "Row размонтируется, потому что функции не могут быть props",
      "React предупреждает и удаляет prop"
    ],
    "correctIndex": 0,
    "explanation": "Мемоизация сравнивает ссылки props с Object.is. Только что созданная стрелочная функция ломает memo, хотя её поведение идентично.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Какое число рендерится после dispatching { type: 'add', amount: 5 } из 20?\n\n```\nfunction r(s, a) { return a.type === 'add' ? s + a.amount : s; }\nfunction C() {\n  const [total, dispatch] = useReducer(r, 20);\n  return <button onClick={() => dispatch({ type: 'add', amount: 5 })}>{total}</button>;\n}\n```",
    "options": [
      "25",
      "Только 5",
      "20, потому что содержимое игнорируется",
      "Ошибка, потому что действия должны быть строками"
    ],
    "correctIndex": 0,
    "explanation": "Объект действия доходит до редьюсера, который прибавляет его поле amount к текущему состоянию.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Редьюсер возвращает то же состояние для неизвестного действия. Что показывает интерфейс после dispatch этого неизвестного действия?",
    "options": [
      "0, потому что неизвестные действия сбрасывают состояние",
      "То же значение, что и раньше, потому что редьюсер вернул неизменённое состояние",
      "Строку типа действия",
      "Ошибка, выбрасываемую редьюсером"
    ],
    "correctIndex": 1,
    "explanation": "Возврат предыдущего состояния сигнализирует об отсутствии изменения для этого действия, поэтому отрендеренное значение остаётся прежним.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Счётчик внутри Provider value={n} начинается с 8. После того как кнопка провайдера инкрементирует n до 9, что показывает потребитель?",
    "options": [
      "9, прочитанное через useContext от ближайшего Provider",
      "8, пока потребитель не перемонтируется",
      "Ошибка, потому что значения Provider статичны",
      "Текст действия, изменившего его"
    ],
    "correctIndex": 0,
    "explanation": "Provider публикует новое значение при перерендере, и потребители useContext под ним читают это последнее значение.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "useWindowWidth вызывается в Header и Sidebar. Если окно изменяет размер, сколько независимых подписок хука обновляется?",
    "options": [
      "Одно разделяемое значение, хранящееся внутри хука",
      "Ноль, потому что пользовательские хуки не могут подписываться",
      "Два отдельных вызова каждый поддерживает своё состояние и подписку эффекта",
      "Обновляется только значение первого вызывающего компонента"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательские хуки разделяют код, а не состояние. Каждый компонент, вызывающий хук, получает своё состояние и запускает свои эффекты.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Два поля каждое рендерят id = useId() и input с aria-describedby={`${id}-hint`}. Что верно о двух значениях describedby?",
    "options": [
      "Они идентичны и являются пустыми строками",
      "Оба равны 'hint'",
      "Они различаются, потому что каждый вызов useId генерирует уникальный идентификатор для этого экземпляра",
      "React выбрасывает ошибку, потому что идентификаторы нельзя формировать шаблоном"
    ],
    "correctIndex": 2,
    "explanation": "useId генерирует уникальный стабильный идентификатор на место вызова и экземпляр, поэтому добавление суффикса всё равно сохраняет объединённые значения различными.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Пока useTransition сообщает pending для медленного обновления списка, какое содержимое шаблон сохраняет доступным для показа?",
    "options": [
      "Пустой экран до завершения перехода",
      "Предыдущее содержимое списка, а pending используется для индикатора занятости",
      "Резервный вариант границы обработки ошибок",
      "Только текст булева pending"
    ],
    "correctIndex": 1,
    "explanation": "Переходы сохраняют текущий интерфейс зафиксированным, пока готовится несрочное обновление, поэтому pending обычно показывают как тонкий индикатор поверх старого содержимого.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Этот компонент сначала рендерится с user = null, затем user становится объектом. Что происходит?\n\n```\nfunction Profile({ user }) {\n  if (!user) return <p>Guest</p>;\n  const [tab, setTab] = useState('posts');\n  return <p>{tab}</p>;\n}\n```",
    "options": [
      "Он чисто рендерит Guest, затем posts",
      "Он рендерит tab до того, как существует user",
      "Ничего, ранние return отключают хуки",
      "React сообщает о проблеме порядка хуков, потому что useState пропускается при первом рендере"
    ],
    "correctIndex": 3,
    "explanation": "Ранний return означает, что хук не вызывается при каждом рендере, нарушая Правила хуков и повреждая порядок хуков при переключении ветки.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useState"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Counter с key 'a' был кликнут до 2. Родитель меняет ключ на 'b'. Что показывает перемонтированный Counter?",
    "options": [
      "2, потому что ключи влияют только на стили",
      "Ошибка, потому что ключи нельзя менять",
      "Предыдущий текст до следующего клика",
      "0, потому что новый ключ создаёт новый экземпляр компонента со свежим состоянием"
    ],
    "correctIndex": 3,
    "explanation": "Изменение ключа в той же позиции сообщает React, что это другой экземпляр, поэтому старое состояние отбрасывается и используется начальное состояние.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "useState"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Состояние — { count: 1 }. Обработчик изменяет state.count на 9 и вызывает setState(state) с той же ссылкой. Что отображается после попытки обновления?",
    "options": [
      "9, потому что изменение обнаруживается автоматически",
      "По-прежнему 1 с последнего зафиксированного рендера, потому что React прекращает рендер при идентичной ссылке",
      "Ошибка, потому что объекты не могут быть состоянием",
      "9 только после форсированной перезагрузки страницы"
    ],
    "correctIndex": 1,
    "explanation": "React сравнивает следующее состояние с Object.is. Передача той же изменённой ссылки выглядит неизменённой, поэтому React может прекратить рендер и продолжать показывать предыдущий вывод.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "immutable-updates"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Состояние — { user: 'Ada', visits: 4 }. После setS(s => ({ ...s, visits: s.visits + 1 })), что содержит отрендеренный объект?",
    "options": [
      "{ user: 'Ada', visits: 4 }, потому что spread копирует устаревшие значения",
      "{ user: 'Ada', visits: 5 } как новый объект",
      "Только { visits: 5 }",
      "Та же ссылка объекта с изменённым visits"
    ],
    "correctIndex": 1,
    "explanation": "Распределение предыдущего состояния в новый объект сохраняет нетронутые поля, заменяя поле visits.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "useState"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Родитель перерендеривается с тем же n, но при каждом рендере передаёт style={{ color: 'red' }} инлайн memo-дочернему компоненту. После изменения состояния родителя дочерний компонент рендерится снова?",
    "options": [
      "Нет, потому что memo глубоко сравнивает объекты style",
      "Нет, потому что memo игнорирует prop children",
      "Да, потому что инлайн-объект style каждый раз является новой ссылкой prop",
      "Только если также изменится n"
    ],
    "correctIndex": 2,
    "explanation": "memo использует поверхностное сравнение props по Object.is. Свежий объект-литерал prop ломает прекращение рендера даже при идентичном содержимом.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Memo-дочерний компонент получает <span>x</span> как children, пересоздаваемые его родителем при каждом рендере. Родитель перерендеривается дважды. Что происходит с memo-дочерним компонентом?",
    "options": [
      "Он никогда не перерендеривается, потому что мемоизирован",
      "Он размонтируется при изменении идентичности children",
      "React автоматически кэширует элементы JSX",
      "Он перерендеривается, потому что children каждый раз является новым объектом элемента"
    ],
    "correctIndex": 3,
    "explanation": "Элементы — обычные объекты, поэтому пересозданные children не проходят поверхностную проверку на равенство, если сам элемент не мемоизирован или не вынесен наружу.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Где это содержимое появляется в DOM?\n\n```\nfunction Tip() {\n  return createPortal(<p>tip</p>, document.getElementById('tip-root'));\n}\n<div id=\"app\"><Tip /></div>\n```",
    "options": [
      "Внутри div#app как его последний дочерний элемент",
      "Непосредственно под <body> независимо от цели",
      "Внутри элемента с id tip-root, вне div#app",
      "Нигде до размонтирования портала"
    ],
    "correctIndex": 2,
    "explanation": "createPortal монтирует дочерние элементы в переданный контейнер DOM, сохраняя компонент на его позиции в дереве React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "rendering"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Дочерний компонент выбрасывает ошибку только пока props.fail истинно. Граница обработки ошибок вокруг него имеет key={attempt}. Когда attempt меняется с 1 на 2, пока fail остаётся истинным, что показывается?",
    "options": [
      "Снова резервный вариант, потому что перемонтированная граница рендерит всё ещё бросающего дочернего компонента",
      "Содержимое дочернего компонента, потому что смена ключа исправляет ошибки",
      "Пустая страница",
      "Предыдущий успешный интерфейс"
    ],
    "correctIndex": 0,
    "explanation": "Сброс границы по ключу перемонтирует её, но если дочерний компонент всё ещё бросает ошибку, граница снова перехватывает её и показывает резервный вариант.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Внешний резервный вариант Suspense — 'outer', внутренний — 'panel', и Panel приостанавливается. Какой текст показывается?",
    "options": [
      "outer, потому что выигрывает самая высокая граница",
      "panel, от ближайшей границы Suspense вокруг Panel",
      "Оба текста, сложенные вместе",
      "Сообщение границы обработки ошибок"
    ],
    "correctIndex": 1,
    "explanation": "Приостанавливающееся поддерево перехватывается его ближайшей границей Suspense, оставляя внешнее содержимое, такое как разметка, смонтированным.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Panel.js имеет только именованный экспорт. Какое определение lazy загружает его правильно?\n\n```\nconst LazyPanel = lazy(() => import('./Panel').then(m => ({ default: m.Panel })));\n```",
    "options": [
      "Оно всё равно падает, потому что lazy нужен файл с именем default",
      "Адаптированный модуль разрешается в экспорт по умолчанию, поэтому LazyPanel рендерит Panel",
      "Оно рендерит undefined без ошибки",
      "Оно загружает Panel дважды на рендер"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy ожидает, что компонент — это экспорт по умолчанию загружаемого модуля. Отображение именованного экспорта в default удовлетворяет этому контракту.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Три вложенных Provider для одного контекста имеют значения 'base', 'middle' и 'leaf'. Что читает самый глубокий потребитель?",
    "options": [
      "base, от самого внешнего Provider",
      "leaf, от ближайшего Provider-предка",
      "middle, потому что провайдеры сливают значения",
      "undefined, потому что вложенность недопустима"
    ],
    "correctIndex": 1,
    "explanation": "useContext читает ближайший подходящий Provider выше потребителя, затеняя внешние провайдеры с тем же контекстом.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Колбэк-ref сохраняет свой узел в переменную, а кнопка позже вызывает savedNode.focus(). Когда это работает?",
    "options": [
      "Во время первого рендера до фиксации",
      "Только пока input приостановлен",
      "Никогда, колбэк-ref не могут хранить узлы",
      "После того как фиксация при монтировании прикрепляет input и вызывает колбэк с узлом DOM"
    ],
    "correctIndex": 3,
    "explanation": "Колбэк-ref запускаются во время фиксации с узлом DOM, поэтому после монтирования сохранённый узел можно сфокусировать императивно.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "events"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Родитель хранит текстовое состояние и передаёт value и onChange в input; соседний Preview получает тот же текст. После ввода 'hi' что показывает Preview?",
    "options": [
      "Пустой превью до отправки",
      "hi, потому что оба дочерних компонента читают единое поднятое состояние в родителе",
      "Только последний введённый символ",
      "Ошибка, потому что соседние компоненты не могут разделять props"
    ],
    "correctIndex": 1,
    "explanation": "Подъём текста к общему родителю даёт input и превью один источник истины, обновляемый через callback-prop.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "У input значение defaultValue 'first'. Пользователь вводит 'typed', затем родитель перерендеривается с defaultValue 'second'. Что отображается?",
    "options": [
      "second, перезаписанное новым значением по умолчанию",
      "first, сброшенное React",
      "Ничего, потому что контролируемость и неконтролируемость конфликтуют",
      "typed, потому что неконтролируемые поля сохраняют значение, которым владеет DOM, после монтирования"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue задаёт только начальное монтирование. После монтирования неконтролируемое поле DOM игнорирует более поздние изменения defaultValue.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Какой текст появляется после одного клика?\n\n```\nfunction C() {\n  const [colors, setColors] = useState(['red','blue','green']);\n  return <button onClick={() => setColors(colors.filter(c => c !== 'red'))}>{colors.join(',')}</button>;\n}\n```",
    "options": [
      "red,blue,green",
      "red,green",
      "blue,green",
      "green,blue"
    ],
    "correctIndex": 2,
    "explanation": "filter возвращает новый массив без red, и следующий рендер соединяет оставшиеся цвета.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const next = [...items]; next.push('z'); setItems(next); — какой текст рендерится, если items начинался как ['a']?",
    "options": [
      "Только a, потому что push изменил копию невидимо",
      "Только z, потому что push заменяет массив",
      "Ошибка, потому что push запрещён на копиях",
      "a,z, потому что next — новый массив, содержащий добавленное значение"
    ],
    "correctIndex": 3,
    "explanation": "Сначала распространение создаёт новый массив, поэтому push в эту копию и установка её как состояния — допустимое неизменяемое обновление.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Эффект устанавливает интервал, логирующий 'tick' каждую секунду, и очищает его при размонтировании. Компонент размонтируется на 0.5 с. Что логируется после этого?",
    "options": [
      "Ничего, потому что очистка очищает интервал до его первого тика",
      "tick каждую секунду бесконечно",
      "Один финальный tick во время размонтирования",
      "Ошибка от очистки таймера"
    ],
    "correctIndex": 0,
    "explanation": "Очистка запускается при размонтировании и очищает интервал, предотвращая срабатывание любого более позднего колбэка.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "useRef"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Этот компонент хранит функцию как состояние с ленивым инициализатором. Какой текст рендерится?\n\n```\nfunction C() {\n  const [produce] = useState(() => () => 'made');\n  return <p>{produce()}</p>;\n}\n```",
    "options": [
      "made, путём вызова сохранённой функции produce",
      "Пустой абзац, потому что функции не рендерятся",
      "Исходный код функции",
      "Ошибка, потому что состояние не может хранить функции"
    ],
    "correctIndex": 0,
    "explanation": "Внешняя стрелка — это ленивый инициализатор, поэтому состояние хранит внутреннюю функцию. Её вызов во время рендера даёт 'made'.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "jsx"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Скрыт ли этот абзац?\n\n```\n<p hidden={false}>Visible</p>\n```",
    "options": [
      "Да, потому что любой prop hidden скрывает элемент",
      "Ошибка, потому что hidden должен быть строкой",
      "Только в форме",
      "Нет. hidden равно false, поэтому абзац видим"
    ],
    "correctIndex": 3,
    "explanation": "React передаёт булево значение в атрибут hidden. false означает, что атрибут отсутствует, поэтому содержимое показывается.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Какой текст содержит этот div?\n\n```\nfunction C() {\n  return <div>{['A', 'B'].map(ch => ch)}</div>;\n}\n```",
    "options": [
      "A,B с запятой",
      "AB, две строки, отрендеренные подряд",
      "Ошибка, потому что массивам нужны ключи в виде текста",
      "Только B, последний элемент массива"
    ],
    "correctIndex": 1,
    "explanation": "Массивы строк являются допустимыми дочерними элементами и рендерятся конкатенацией, хотя массивам элементов обычно нужны ключи для примирения.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "lists-and-keys"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Сколько дополнительных обёрточных элементов DOM окружают эти термины?\n\n```\nfunction Terms() {\n  return <dl><><dt>Term</dt><dd>Definition</dd></></dl>;\n}\n```",
    "options": [
      "React добавляет одну обёртку div",
      "Две обёртки, по одной на дочерний элемент",
      "Span вокруг каждого термина",
      "Ноль. Фрагмент не добавляет элемент внутри dl"
    ],
    "correctIndex": 3,
    "explanation": "Фрагменты рендерят только своих дочерних элементов, поэтому dt и dd находятся напрямую внутри dl без промежуточного узла.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Элементы a и b каждый хранят локальный счётчик. b инкрементируется до 1, затем порядок списка становится [b, a] с теми же ключами. Какой счётчик перемещается вместе с b?",
    "options": [
      "1, потому что экземпляр b с ключом сохраняет своё состояние в новой позиции",
      "0, потому что перестановка сбрасывает всё состояние",
      "1 остаётся на первой позиции и теперь помечает a",
      "Ошибка, потому что ключи не могут перемещаться"
    ],
    "correctIndex": 0,
    "explanation": "Стабильные ключи позволяют React сопоставлять экземпляры по ключу при перестановке, поэтому состояние следует за идентичностью элемента, а не за его индексом.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Ввод срочно обновляет q через setQ, а результаты несрочно внутри startTransition. Пока результаты в ожидании, что уже обновлено на экране?",
    "options": [
      "Ни текст, ни результаты, оба ожидают",
      "Текст ввода q, а предыдущий список результатов остаётся",
      "Только результаты, текст ждёт их",
      "Страница показывает резервную границу"
    ],
    "correctIndex": 1,
    "explanation": "Сохранение обновления от нажатия клавиши срочным делает ввод отзывчивым. Дорогая фильтрация откладывается как переход, чтобы старые результаты оставались видимыми.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "forms"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "const deferred = useDeferredValue(q) питает медленный фильтр, пока input показывает q. Пользователь ввёл 'abc', но deferred всё ещё отстаёт на 'ab'. По чему фильтрует список?",
    "options": [
      "Сразу по abc, потому что отложенные значения пропускают отставания",
      "По пустой строке",
      "По самому элементу input",
      "По ab, предыдущему отложенному значению, пока React не догонит"
    ],
    "correctIndex": 3,
    "explanation": "useDeferredValue возвращает последнее отрендеренное значение, пока не будет готов перерендер с новым значением, сглаживая дорогие обновления за срочным вводом.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Эффект запрашивает для id с AbortController и отменяет в очистке. Когда id быстро меняется, что происходит с первым запросом?",
    "options": [
      "Оба запроса гоняются, и медленный молча выигрывает",
      "Очистка отменяет его до того, как эффект для нового id начнёт свежий запрос",
      "React полностью отменяет монтирование компонента",
      "Первый запрос становится состоянием для нового id"
    ],
    "correctIndex": 1,
    "explanation": "Отмена в очистке предотвращает перезапись более свежих данных устаревшими ответами при смене зависимостей в полёте.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "ref.current начинается с 0. Обработчик клика выполняет r.current += 1 и форсирует обновление tick-состояния. После одного клика какое число отображается из r.current?",
    "options": [
      "0 навсегда, потому что refs никогда нельзя отображать",
      "1, потому что форсированный перерендер читает изменённый ref",
      "Ошибка, потому что refs нельзя читать в рендере",
      "2, потому что обработчик запускался дважды"
    ],
    "correctIndex": 1,
    "explanation": "Перерендер, вызванный другим состоянием, читает текущее значение ref. Само изменение ref не запланировало бы этот рендер.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "ListItems получает функцию как children и вызывает её для каждого элемента. Что рендерит <ListItems items={['x','y']}>{n => <b>{n}</b>}</ListItems> в простой реализации?",
    "options": [
      "<b>x</b> и <b>y</b>, по одному элементу на элемент",
      "Исходный код функции как текст",
      "Только x, потому что функции принимают один аргумент",
      "Ошибка, потому что children должны быть элементами"
    ],
    "correctIndex": 0,
    "explanation": "Шаблон «функция как дочерний элемент» (render prop) трактует children как колбэк, который родитель вызывает для каждого элемента.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Select имеет value=\"blue\" и параметры red и blue, при этом onChange обновляет это состояние. Какой параметр показан выбранным?",
    "options": [
      "red, первый параметр всегда выигрывает",
      "Ни один, React выбирает оба",
      "blue, потому что value у select контролирует, какой параметр выбран",
      "Ошибка, потому что select нужен selected у option"
    ],
    "correctIndex": 2,
    "explanation": "В React значение value элемента select определяет выбранный параметр, а не атрибут selected у элемента option.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Как обычно правильно обрабатывать значение, полностью производное от props, во время рендера?",
    "options": [
      "Копировать props в состояние и продолжать синхронизировать их в эффекте",
      "Хранить производное значение в ref и читать его во время рендера",
      "Изменять объект props, добавляя производное поле",
      "Вычислять его во время рендера из текущих props/состояния, а не дублировать в состояние"
    ],
    "correctIndex": 3,
    "explanation": "Производные значения следует вычислять из их входных данных при каждом рендере, если только они не дороги; в этом случае useMemo может кэшировать вычисление. Их дублирование в состояние создаёт ошибки синхронизации.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Как шаблон «функция как дочерний элемент» (render props) использует children?",
    "options": [
      "В этом шаблоне children всегда должны быть элементом DOM",
      "React автоматически вызывает дочерние функции с состоянием",
      "Дочерняя функция хранится как состояние компонента",
      "Родитель рендерит children как функцию, передавая данные, чтобы вызывающий компонент превратил их в интерфейс"
    ],
    "correctIndex": 3,
    "explanation": "Вместо рендера фиксированной разметки компонент может вызвать props.children(data) и позволить вызывающему компоненту решить представление.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Почему правило линтинга exhaustive-deps просит эффекты перечислять каждое реактивное значение, которое они читают?",
    "options": [
      "Потому что React перерендеривает эффекты на основе вывода линтинга",
      "Потому что ESLint глубоко сравнивает массивы зависимостей",
      "Потому что иначе эффекты не могут читать переменные",
      "Чтобы эффект перезапускался при изменении этих значений, а не замыкался на устаревшие значения"
    ],
    "correctIndex": 3,
    "explanation": "Эффекты захватывают значения рендера. Перечисление реактивных зависимостей сохраняет эффект синхронизированным со значениями, которые он действительно использует.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks-rules"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "В React 19 как функциональный компонент получает ref, когда родитель использует <input ref={myRef} />, пробрасываемый через пользовательский Input?",
    "options": [
      "Только через forwardRef, который теперь обязателен",
      "Как обычный prop с именем ref, переданный функциональному компоненту",
      "Как props.children",
      "Как атрибут DOM, который React удаляет"
    ],
    "correctIndex": 1,
    "explanation": "Функциональные компоненты в React 19 могут получать ref как обычный prop, поэтому пользовательские компоненты могут пробрасывать его элементу DOM без старой обёртки forwardRef.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "components"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Что настраивает useImperativeHandle(ref, createHandle)?",
    "options": [
      "Объект props компонента",
      "Значение Provider контекста",
      "Действия dispatch редьюсера",
      "Значение,предоставляемое через ref элемента DOM или проброшенный объект ref"
    ],
    "correctIndex": 3,
    "explanation": "Оно ограничивает, какие методы или свойства предоставляет ref, обычно чтобы позволить родителю вызывать focus или scroll через границу компонента.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "refs"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что происходит, когда Component B определяется внутри тела рендера Component A при каждом рендере?",
    "options": [
      "B сохраняет состояние, потому что его имя неизменно",
      "B обновляется нормально без недостатков",
      "React видит новый тип компонента при каждом рендере и перемонтирует B, теряя его состояние",
      "React автоматически мемоизирует B"
    ],
    "correctIndex": 2,
    "explanation": "Идентичность компонента — это ссылка на функцию. Создание новой функции при каждом рендере заставляет примирение размонтировать старое поддерево и смонтировать новое.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Компонент возвращает массив из двух элементов без ключей. Что требует React?",
    "options": [
      "Массивы недопустимы как возврат компонента",
      "Ключ нужен только первому элементу",
      "Каждый элемент в динамическом массиве требует стабильного ключа, точно так же, как в отображаемом списке",
      "Ключи требуются только для элементов DOM"
    ],
    "correctIndex": 2,
    "explanation": "Возвращаемые массивы трактуются как списки дочерних элементов, поэтому статическим массивам элементов нужны ключи для стабильного примирения между рендерами.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "lists-and-keys"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Что происходит, если JSX рендерит обычный объект как дочерний элемент, например <div>{user}</div>, где user — объект?",
    "options": [
      "React выбрасывает ошибку, потому что объекты не являются допустимыми дочерними элементами React",
      "Он рендерит [object Object] как текст",
      "Он сериализует объект в JSON",
      "Он рендерит ключи объекта"
    ],
    "correctIndex": 0,
    "explanation": "Допустимыми дочерними элементами являются только строки, числа, элементы, массивы и пустые значения. Обычные объекты нужно преобразовать в данные, которые интерфейс рендерит явно.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Какое значение получает функция обновления, переданная сеттеру состояния?",
    "options": [
      "Начальное состояние с первого рендера",
      "Undefined до следующей фиксации",
      "Событие DOM, вызвавшее обновление",
      "Последнее поставленное в очередь состояние для этого хука, после более ранних обновлений в пакете"
    ],
    "correctIndex": 3,
    "explanation": "Функциональные обновления выполняются в порядке очереди во время следующего рендера, каждое получает результат, произведённый предыдущими обновлениями.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Как можно чисто смоделировать несколько независимых значений состояния в одном функциональном компоненте?",
    "options": [
      "На компонент разрешён только один вызов useState",
      "Сохраняя всё в ref",
      "Отдельными вызовами useState, каждый управляет одним значением",
      "Используя одну глобальную переменную вне React"
    ],
    "correctIndex": 2,
    "explanation": "Несколько хуков useState идиоматичны; каждый вызов соответствует стабильному слоту хука независимо от того, сколько других хуков использует компонент.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "В React чему соответствует обработчик onChange текстового ввода при каждом нажатии клавиши?",
    "options": [
      "Нативному событию input, срабатывающему непрерывно при изменении значения",
      "Нативному событию change, которое срабатывает только при потере фокуса",
      "Событию submit для всей формы",
      "Событию рендера после фиксации"
    ],
    "correctIndex": 0,
    "explanation": "onChange в React следует современной семантике события input, а не классическому событию change только при потере фокуса, поэтому контролируемые поля обновляются при каждом нажатии.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Почему родитель не может задать prop value у file input выбранным локальным путём?",
    "options": [
      "Потому что React полностью запрещает file input",
      "Потому что value принимает только числа",
      "File input неконтролируемы по соображениям безопасности; выбранные пользователем файлы нельзя присвоить программным путём",
      "Потому что установка value сделала бы его флажком"
    ],
    "correctIndex": 2,
    "explanation": "Браузеры намеренно не дают скриптам устанавливать значения file input. React оставляет эти поля неконтролируемыми и читает выбранные файлы из DOM или события.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Как неконтролируемая форма обычно читает отправленные значения в React?",
    "options": [
      "Только через useState, который React создаёт автоматически",
      "Через значения props.children",
      "Через обязательный document.getElementById",
      "Через refs, прикреплённые к полям ввода внутри обработчика отправки"
    ],
    "correctIndex": 3,
    "explanation": "Неконтролируемые поля хранят свои значения в DOM. Ref позволяет обработчику отправки читать текущие значения, не отслеживая каждое нажатие в состоянии.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Где нужно разместить ключ, когда map возвращает пользовательский компонент строки?",
    "options": [
      "Только внутри первого элемента компонента строки",
      "Только на родителе ul",
      "Нигде, ключи выводятся из имён компонентов",
      "На элементе компонента, созданном в map, а не внутри корня этого компонента"
    ],
    "correctIndex": 3,
    "explanation": "Ключи принадлежат месту создания в списке, чтобы React мог сопоставлять соседние экземпляры. Ключ внутри дочернего компонента не идентифицирует его среди соседних.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "components"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Какая ошибка или предупреждение возникает при попытке передать props сокращённому фрагменту <>?",
    "options": [
      "Они молча прикрепляются к каждому дочернему элементу",
      "Сокращённый синтаксис не принимает атрибутов, поэтому лишние props — ошибка уровня синтаксиса",
      "React преобразует его в div с этими props",
      "Только key принимается у сокращённых фрагментов"
    ],
    "correctIndex": 1,
    "explanation": "Только явная форма <Fragment> может принимать props, такие как key. Сокращение <> — это чисто синтаксис группировки без обёртки.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Как клиентский компонент может получить серверный компонент как children, не импортируя серверный компонент в клиентский код?",
    "options": [
      "Клиентский компонент импортирует и выполняет серверный код",
      "Серверный компонент рендерится на сервере и передаётся вниз как уже созданные элементы children",
      "Исходный код серверного компонента сериализуется как функции",
      "Директива границы преобразует его автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Композиция через границу передаёт отрендеренные элементы как props. Клиентская обёртка получает готовый интерфейс, не запуская код, доступный только серверу.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "composition"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Какое соглашение об именовании и размещении делает переиспользуемый хук узнаваемым для инструментов React и Правил хуков?",
    "options": [
      "Любая вспомогательная функция с useState внутри автоматически считается хуком",
      "Его имя начинается с 'use', и он вызывается на верхнем уровне компонентов или других хуков",
      "Он должен возвращать JSX, чтобы быть хуком",
      "Он должен быть объявлен внутри классового компонента"
    ],
    "correctIndex": 1,
    "explanation": "Префикс use сигнализирует линтерам и инструментам Fast Refresh о хуке. Пользовательские хуки могут вызывать другие хуки, но должны следовать тем же правилам верхнего уровня.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Каков безопасный шаблон для запоминания предыдущего значения prop для сравнения после фиксации?",
    "options": [
      "Присваивать ref.current во время рендера при каждом проходе",
      "Читать ref, который никогда не обновлялся",
      "Хранить его в ref, обновляемом внутри useEffect, затем сравнивать во время следующего рендера",
      "Сравнивать с состоянием, обновлённым во время рендера"
    ],
    "correctIndex": 2,
    "explanation": "Обновление ref в эффекте сохраняет чистоту рендера, записывая последний зафиксированный prop для последующего сравнения.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Какую операцию DOM ref может позволить в эффекте после фиксации макета?",
    "options": [
      "Чтение props до рендера компонента",
      "Запуск перерендера одним изменением",
      "Измерение элементов через getBoundingClientRect для позиционирования оверлеев",
      "Сериализацию дерева компонентов"
    ],
    "correctIndex": 2,
    "explanation": "Refs дают императивный доступ к смонтированным узлам DOM, поэтому эффекты могут измерять их или фокусировать после того, как React их зафиксировал.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useEffect"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Разрешено ли useMemo отбрасывать свой кэш и пересчитывать даже при неизменённых зависимостях?",
    "options": [
      "Да. React может отбрасывать кэшированные значения, например чтобы освободить память неактивных деревьев",
      "Нет. Кэш становится постоянным обязательством",
      "Только при первом рендере",
      "Только когда зависимости являются объектами"
    ],
    "correctIndex": 0,
    "explanation": "useMemo — это подсказка по производительности, а не семантическая гарантия. Код должен оставаться корректным, если фабрика запускается чаще, чем ожидалось.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Как следует выбирать зависимости для useCallback?",
    "options": [
      "Перечислять реактивные значения, которые читает колбэк, чтобы он пересоздавался ровно тогда, когда изменилось бы его поведение",
      "Всегда использовать пустой массив ради производительности",
      "Включать только props, никогда состояние",
      "Копировать ключ обёрнутого компонента"
    ],
    "correctIndex": 0,
    "explanation": "Идентичность колбэка стабильна, пока его перечисленные зависимости остаются равными. Пропуск прочитанного значения заставляет его захватывать устаревшие данные.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks-rules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Когда useReducer обычно лучше подходит, чем несколько вызовов useState?",
    "options": [
      "Когда переходы состояния сложны или взаимозависимы и несколько действий обновляют связанные поля",
      "Всякий раз, когда состояние вообще меняется",
      "Только для серверных компонентов",
      "Только когда нет эффектов"
    ],
    "correctIndex": 0,
    "explanation": "Редьюсер централизует логику переходов для связанного состояния, делая обновления, управляемые действиями, проще для рассуждения, чем разбросанные булевы сеттеры.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Provider перерендеривается, но передаёт точно ту же ссылку значения. Что React может сделать для мемоизированного потребителя useContext?",
    "options": [
      "Он может прекратить его рендер, если контекст не изменился, а его остальные props равны",
      "Он всегда перемонтирует каждого потребителя",
      "Он выбрасывает ошибку, потому что значения должны меняться",
      "Он глубоко клонирует значение перед сравнением"
    ],
    "correctIndex": 0,
    "explanation": "Распространение контекста проверяется по идентичности значения. Неизменённый контекст позволяет React пропускать потребителей, чьи props также прекращают рендер.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Почему идентичные вызовы useId в одном серверном дереве и дереве гидратации должны совпадать?",
    "options": [
      "Потому что идентификаторы хранятся в localStorage",
      "Потому что React сравнивает идентификаторы для генерации ключей",
      "Гидратация опирается на стабильные детерминированные идентификаторы, чтобы разметка клиента совпадала с HTML сервера",
      "Потому что CSS требует совпадающих идентификаторов"
    ],
    "correctIndex": 2,
    "explanation": "useId детерминирован для заданной позиции в дереве, позволяя атрибутам, отрендеренным на сервере, совпасть с рендером гидратации.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Чем отдельная функция startTransition отличается от формы хука useTransition?",
    "options": [
      "Она работает только в классовых компонентах",
      "Она форсирует синхронный рендер",
      "Она заменяет границы Suspense",
      "Она запускает обновление перехода, не предоставляя флаг isPending"
    ],
    "correctIndex": 3,
    "explanation": "Импорт startTransition запускает переход обновления, а useTransition дополнительно сообщает, находится ли какой-либо переход ещё в ожидании.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Что возвращает useDeferredValue при самом первом рендере?",
    "options": [
      "Начальное значение, переданное в него",
      "Undefined, пока переход не завершится",
      "Значение предыдущего экрана",
      "Promise для нового значения"
    ],
    "correctIndex": 0,
    "explanation": "До любого обновления отставать не от чего, поэтому первый рендер возвращает само значение; отставание появляется только когда ввод меняется быстрее рендера.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Почему вызов useState внутри колбэка useEffect запрещён?",
    "options": [
      "Потому что эффекты выполняются на сервере",
      "Потому что useState недоступен после монтирования",
      "Хуки можно вызывать только на верхнем уровне компонента или пользовательского хука, а не внутри колбэков",
      "Потому что колбэки не могут принимать аргументы"
    ],
    "correctIndex": 2,
    "explanation": "Колбэки эффектов выполняются после рендера, поэтому вызовы хуков там нарушили бы контракт стабильного порядка вызовов.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useEffect"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "В Strict Mode для разработки React может дважды рендерить компонент и отбросить один результат. Почему это безопасно только для чистых рендеров?",
    "options": [
      "Отброшенный вывод чистого рендера не имеет побочных эффектов, поэтому его повторение ничего наблюдаемого не меняет",
      "Потому что DOM фиксируется дважды и в продакшене",
      "Потому что отброшенные рендеры всё равно запускают эффекты",
      "Потому что состояние сбрасывается между двумя рендерами"
    ],
    "correctIndex": 0,
    "explanation": "Двойной рендер — это проверка нечистоты при разработке. Побочные эффекты относятся к событиям или эффектам, чтобы их не дублировала отброшенная работа.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Компонент в той же позиции сохраняет свой тип и ключ, получая новые props. Что происходит с его состоянием?",
    "options": [
      "Состояние сбрасывается при любом изменении props",
      "Состояние сливается с объектом props",
      "Компонент молча перемонтируется",
      "Состояние сохраняется, хотя props обновляются для следующего рендера"
    ],
    "correctIndex": 3,
    "explanation": "Примирение сохраняет экземпляр, когда совпадают тип и ключ, поэтому меняются только новые props; ранее сохранённое состояние остаётся.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Как дорожки Fiber (lanes) связаны с конкурентными приоритетами?",
    "options": [
      "Все обновления разделяют одну дорожку в порядке вставки",
      "Срочные обновления получают дорожки более высокого приоритета и могут прерывать работу переходов более низкого приоритета",
      "Дорожки назначают CSS z-index в конкурентном режиме",
      "Приоритеты применяются только к серверному рендеру"
    ],
    "correctIndex": 1,
    "explanation": "Дорожки кодируют приоритет обновления, чтобы React мог планировать важную работу ввода раньше откладываемого фонового рендера.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "React 18 создаёт одну фиксацию для двух вызовов setState внутри колбэка setTimeout. Какая возможность это вызвала?",
    "options": [
      "Автоматический батчинг в таймаутах, промисах и нативных обработчиках",
      "Ручной вызов flushSync браузером",
      "Двойной вызов Strict Mode таймаута",
      "Suspense, задерживающий таймер"
    ],
    "correctIndex": 0,
    "explanation": "React 18 по умолчанию батчит обновления во всех контекстах, группируя запланированные обновления в один рендер вместо сброса каждого по отдельности.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Какие проверки при разработке выполняет Strict Mode помимо двойных эффектов?",
    "options": [
      "Он дважды отправляет формы",
      "Он дважды запускает продакшен-сборки",
      "Он отключает Fast Refresh",
      "Он дважды вызывает рендер, инициализаторы состояния и функции обновления, чтобы выявить нечистоту"
    ],
    "correctIndex": 3,
    "explanation": "Strict Mode намеренно повторяет фазы чистых функций при разработке, чтобы выявить изменения, случайность и другие небезопасные шаблоны.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Портал рендерится под ThemeProvider в React, но добавляется к document.body. Какую тему видит потребитель useContext внутри портала?",
    "options": [
      "Тему предков React, потому что контекст следует дереву компонентов",
      "Контекст родителя body",
      "Никакой темы, потому что порталы покидают дерево",
      "Только что созданный контекст по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Порталы меняют размещение в DOM, а не иерархию React, поэтому контекст и всплытие событий продолжаются через логическое дерево.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "context"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Что такое шаблон resetKeys для границ обработки ошибок?",
    "options": [
      "Ключи, которые React автоматически генерирует после ошибок",
      "CSS-классы, применяемые к резервному интерфейсу",
      "Передача меняющихся ключей, таких как счётчик повторов, которые перемонтируют границу и очищают её состояние ошибки",
      "Ключи, хранящиеся на брошенном объекте ошибки"
    ],
    "correctIndex": 2,
    "explanation": "Когда ключи сброса меняются, React перемонтирует поддерево границы, давая дочерним компонентам свежую попытку после исправления основной проблемы.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Почему приостанавливающий промис данных нужно кэшировать, а не создавать заново во время рендера?",
    "options": [
      "Потому что промисы нельзя создавать в компонентах",
      "Новый промис при каждом рендере приостанавливал бы бесконечно вместо повторного использования ожидающего или разрешённого ресурса",
      "Потому что React сериализует промисы в HTML",
      "Потому что свежие промисы всегда отклоняются"
    ],
    "correctIndex": 1,
    "explanation": "Интеграции Suspense передают React один и тот же ожидающий промис, пока он не уляжется. Пересоздание его на каждый рендер бесконечно перезапускает ожидание.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Что даёт предварительная загрузка ленивого компонента до его рендера?",
    "options": [
      "Она немедленно выполняет компонент на сервере",
      "Она навсегда отменяет необходимость в границе Suspense",
      "Она раньше запускает динамический импорт, поэтому при фактическом рендере компонента остаётся меньше времени приостановки",
      "Она встраивает чанк в главный бандл"
    ],
    "correctIndex": 2,
    "explanation": "Запуск импорта заранее прогревает кэш; React.lazy всё равно приостанавливается, пока модуль не разрешится.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "createContext({ user: null, login: () => {} }) не имеет Provider выше потребителя, деструктурирующего другую форму. Каков вероятный симптом?",
    "options": [
      "React автоматически сливает формы",
      "Потребитель рендерит функцию login как текст",
      "Ошибка компиляции во всех случаях",
      "Неопределённые поля или ошибки времени выполнения, потому что значение по умолчанию не совпадает с ожидаемой формой контекста"
    ],
    "correctIndex": 3,
    "explanation": "Значение по умолчанию — это только резервная форма. Если её форма отличается от ожидаемой потребителями, отсутствующие поля появляются как undefined во время выполнения.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Инлайн-колбэк-ref (node => save(node)) пересоздаётся при каждом рендере. Что происходит при каждой фиксации, когда его идентичность меняется?",
    "options": [
      "Ничего; колбэк-ref запускаются только при монтировании",
      "Узел DOM пересоздаётся каждый раз",
      "React запускает очистку предыдущего колбэка (или вызов с null), а затем новый колбэк с узлом",
      "React предупреждает и игнорирует колбэк-ref"
    ],
    "correctIndex": 2,
    "explanation": "Изменение идентичности колбэка сообщает React, что прикрепление ref изменилось, поэтому он отключает старый колбэк и прикрепляет новый.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Почему состояние следует размещать рядом с компонентами, которые его используют, а не всегда поднимать к корню?",
    "options": [
      "Потому что состояние корня нельзя передать вниз",
      "Локальное состояние перерендеривает меньше компонентов, а владение остаётся за ближайшим общим предком",
      "Потому что React ограничивает состояние одним компонентом",
      "Потому что размещённое локально состояние разделяется глобально"
    ],
    "correctIndex": 1,
    "explanation": "Состояние должно жить у самого низкого общего владельца его потребителей. Подъём всего к корню заставляет несвязанные поддеревья перерендериваться вместе.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Что не даёт отображаемому значению контролируемого компонента разойтись с его состоянием?",
    "options": [
      "Браузер блокирует поле",
      "React читает DOM раз в секунду",
      "Атрибут value становится HTML только для чтения",
      "React перерендеривает prop value из состояния при каждой фиксации, перезаписывая правки DOM"
    ],
    "correctIndex": 3,
    "explanation": "В контролируемом поле значение DOM всегда повторно применяется из состояния, поэтому любое изменение должно пройти через обработчик обратно в состояние.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "state"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Что такое структурное разделение (structural sharing) в неизменяемых обновлениях состояния?",
    "options": [
      "Все объекты глубоко клонируются при каждом обновлении",
      "Состояние хранится в бинарном дереве на диске",
      "React автоматически сливает старые и новые объекты",
      "Неизменённые ветви сохраняют свои ссылки, а новые объекты получают только изменённые пути"
    ],
    "correctIndex": 3,
    "explanation": "Распространение только по изменённому пути сохраняет ссылки в остальных местах, позволяя поверхностным сравнениям пропускать нетронутые поддеревья.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "memoization"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Memo-обёртка продолжает перерендериваться, потому что children пересоздаётся. Как родитель может сохранить идентичность элемента-потомка?",
    "options": [
      "Создать элемент один раз, например в переменной вне пути рендера или с помощью useMemo",
      "Вместо этого передавать children строкой",
      "Обернуть children в Fragment",
      "Добавить ключ обёртке"
    ],
    "correctIndex": 0,
    "explanation": "Если каждый раз передаётся точно тот же объект элемента, поверхностное сравнение props видит children неизменёнными, и memo может прекратить рендер.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Почему обычную функцию, определённую в серверном компоненте, нельзя передать как prop клиентскому компоненту?",
    "options": [
      "Функции запрещены браузером",
      "Клиентские компоненты не могут получать props",
      "React лениво сериализует замыкания",
      "Только сериализуемые значения пересекают границу; замыкание на серверное состояние в обычной функции нельзя передать"
    ],
    "correctIndex": 3,
    "explanation": "Сервер отправляет клиенту отрендеренный интерфейс и сериализуемые props. Обычные замыкания не переживают эту сериализацию (серверные действия — особое исключение).",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "props"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Какое преимущество серверные компоненты дают для доступа к данным?",
    "options": [
      "Они могут напрямую запрашивать базы данных и бэкенд-сервисы, не раскрывая учётные данные или лишний API-слой",
      "Они приватно выполняются в браузере посетителя",
      "Они автоматически кэшируют данные в localStorage",
      "Они везде отменяют необходимость в состояниях загрузки"
    ],
    "correctIndex": 0,
    "explanation": "Серверные компоненты выполняются там, где живут секреты и источники данных, поэтому они могут запрашивать в источнике и передавать клиенту только результаты.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Что renderToPipeableStream даёт SSR-серверу помимо renderToString?",
    "options": [
      "Он возвращает только JSON",
      "Он выполняет эффекты на сервере",
      "Он потоково отправляет чанки HTML по мере готовности, сначала сбрасывая резервные варианты Suspense",
      "Он гидратирует страницу без JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Потоковая передача позволяет оболочке и резервным вариантам рано достичь браузера, пока приостановленные разделы поступают по мере готовности.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Что React делает в продакшене, когда гидратация встречает несовпадающий текст, который не может примирить в стиле восстановления при разработке?",
    "options": [
      "Он сохраняет текст сервера и игнорирует состояние клиента",
      "Он отправляет форму, чтобы исправить разметку",
      "Он преобразует дерево в портал",
      "Он отбрасывает несовпадающее серверно отрендеренное поддерево и клиентски рендерит это содержимое"
    ],
    "correctIndex": 3,
    "explanation": "Гидратация ожидает совпадения серверного и клиентского деревьев. Невосстановимые несовпадения заставляют React отбросить и перерендерить затронутое серверное содержимое на клиенте.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Каково узкое законное применение suppressHydrationWarning на элементе?",
    "options": [
      "Исправление всех несовпадений по всему поддереву",
      "Подавление предупреждений для намеренно иного текстового или атрибутного значения именно в этом узле, например метки времени",
      "Глобальное отключение гидратации",
      "Заставить несовпадающие деревья совпасть"
    ],
    "correctIndex": 1,
    "explanation": "Подавление предупреждения применяется только к собственному тексту или атрибутам этого элемента; оно не примиряет дочерние элементы и не скрывает структурные несовпадения.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "rendering"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Во время разработки Vite с React Fast Refresh вы редактируете подпись кнопки в компоненте, содержащем счётчик. Что обычно происходит со счётчиком?",
    "options": [
      "Страница всегда полностью перезагружается, и состояние сбрасывается",
      "Счётчик сбрасывается к своему инициализатору",
      "Подпись обновляется, а состояние счётчика сохраняется, когда правка остаётся внутри вывода рендера компонента",
      "Горячие обновления отключаются для компонентов с состоянием"
    ],
    "correctIndex": 2,
    "explanation": "Fast Refresh подменяет обновлённый код компонента на месте и сохраняет совместимое состояние, делая итеративные правки интерфейса мгновенными.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "На какой вопрос помогает ответить информация 'why did this render' в React DevTools Profiler?",
    "options": [
      "Какие изменения props, состояния, хуков или контекста вызвали перерендер компонента",
      "Какой сервер вернул HTML",
      "Сколько пользователей посетило страницу",
      "Валиден ли CSS"
    ],
    "correctIndex": 0,
    "explanation": "DevTools может атрибутировать рендеры изменившимся входным данным, выявляя избегаемые перерендеры от нестабильных props или значений контекста.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Почему в тестах компонентов предпочитать запросы по роли или метке и взаимодействия user-event?",
    "options": [
      "Потому что CSS-селекторы запрещены в React",
      "Потому что act не может сбросить запросы по роли",
      "Потому что тестовые базы данных требуют ARIA",
      "Они упражняют доступный интерфейс, на который полагаются реальные пользователи, а не детали реализации"
    ],
    "correctIndex": 3,
    "explanation": "Запрос по роли и реалистичные последовательности указателя и клавиатуры ловят регрессии доступности и избегают хрупкой зависимости от структуры DOM.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Внешний компонент перерендеривается после того, как счётчик Inner достигает 3. Inner определяется внутри тела Outer при каждом рендере. Что Inner показывает после несвязанного обновления Outer?",
    "options": [
      "0, потому что новая идентичность функции Inner перемонтирует его со свежим состоянием",
      "3, потому что Inner сохраняет состояние по имени",
      "Ошибка, потому что вложенные компоненты недопустимы",
      "Только начальные props, затем падает"
    ],
    "correctIndex": 0,
    "explanation": "Определение компонента внутри другого создаёт новый тип при каждом рендере, поэтому React отбрасывает старый экземпляр и его состояние.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Что происходит, когда это рендерится?\n\n```\nfunction Shy({ on }) {\n  if (!on) return;\n  return <p>On</p>;\n}\n<Shy on={false} />\n```",
    "options": [
      "Он рендерит пустой абзац",
      "React выбрасывает ошибку, потому что Shy вернул undefined",
      "Он рендерит слово undefined",
      "Он сохраняет предыдущий вывод On"
    ],
    "correctIndex": 1,
    "explanation": "Чтобы ничего видимого не вернуть, нужен явный null. Голый return даёт undefined, который React отклоняет как результат компонента.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "conditional-rendering"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Что происходит, когда это рендерится, где user — обычный объект?\n\n```\nfunction Card({ user }) {\n  return <div>{user}</div>;\n}\n```",
    "options": [
      "Он отображает [object Object]",
      "React выбрасывает ошибку: объекты недопустимы как дочерний элемент React",
      "Он отображает Ada из user.name",
      "Он автоматически строково сериализует ключи и значения"
    ],
    "correctIndex": 1,
    "explanation": "Объекты нужно распаковать в примитивы или элементы. React не может рендерить сырой объект как дочерний элемент.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Что происходит, когда этот div рендерится?\n\n```\n<div>{() => 'text'}</div>\n```",
    "options": [
      "Он отображает text, вызвав функцию",
      "Он отображает исходный код функции",
      "React выбрасывает ошибку, потому что функции недопустимы как дочерний элемент React",
      "Он безопасно ничего не рендерит"
    ],
    "correctIndex": 2,
    "explanation": "Дочерняя функция имеет смысл только когда её вызывает родительский компонент. Элементы DOM отклоняют дочерние функции.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "children"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Начиная с 0, один клик запускает setN(1), затем setN(x => x + 1), затем setN(x => x + 1). Какое число показывается?",
    "options": [
      "1, потому что все обновления читают снимок 0",
      "3, потому что прямое обновление устанавливает 1, а каждый апдейтер прибавляет по одному",
      "2, потому что первый вызов игнорируется",
      "Ошибка от смешения форм обновлений"
    ],
    "correctIndex": 1,
    "explanation": "Поставленные в очередь обновления применяются по порядку: значение 1 заменяет 0, затем два функциональных инкремента каждый получает последний результат из очереди.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Клик дважды планирует setTimeout(() => setN(n + 1)), но версия с таймаутом вместо этого дважды использует setN(v => v + 1). Начиная с 10, что показывается после таймера?",
    "options": [
      "12, потому что каждое функциональное обновление получает ранее поставленное в очередь значение",
      "11, потому что таймеры захватывают только устаревшее состояние",
      "10, потому что таймеры не могут батчиться",
      "Ошибка, потому что сеттеры истекают в таймерах"
    ],
    "correctIndex": 0,
    "explanation": "Функциональные апдейтеры корректно компонуются даже в асинхронных колбэках, в отличие от прямых значений, захваченных из снимка рендера.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "id меняется с 1 на 2, а эффект подписывается с очисткой unsubscribe(id). Каков порядок лога вокруг изменения?",
    "options": [
      "subscribe 1, unsubscribe 1, subscribe 2",
      "subscribe 1, subscribe 2, unsubscribe 1",
      "unsubscribe 2, subscribe 2",
      "Только subscribe 1 до размонтирования"
    ],
    "correctIndex": 0,
    "explanation": "При изменении зависимости React запускает старую очистку перед повторным вызовом эффекта с новой зависимостью.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "prevRef начинается с undefined, а эффект копирует value в него после каждой фиксации. Когда value меняется с 1 на 2, что показывает чтение prevRef.current во время рендера в этом рендере?",
    "options": [
      "1, значение, зафиксированное предыдущим эффектом",
      "2, потому что эффекты копируются до рендера",
      "undefined навсегда",
      "Ошибка от чтения refs"
    ],
    "correctIndex": 0,
    "explanation": "Во время рендера ref всё ещё содержит предыдущее зафиксированное значение; эффект обновит его на 2 только после этой фиксации.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Фабрика возвращает a * b. Props меняются с a=2,b=3 на a=2,b=4 (меняется только b), а зависимости — [a, b]. Сколько раз фабрика запускается на монтировании плюс этом обновлении?",
    "options": [
      "Дважды, по разу на каждую отдельную пару зависимостей",
      "Один раз, потому что a неизменен",
      "Трижды, включая отброшенный рендер",
      "Ноль раз после монтирования"
    ],
    "correctIndex": 0,
    "explanation": "Одна перечисленная зависимость изменилась, поэтому useMemo пересчитывает. Она запускается при монтировании и снова для изменившейся пары.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "props"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "MemoChild получает onSave из useCallback(save, [id]). Несвязанное с id состояние родителя меняется дважды, затем меняется id. Когда MemoChild перерендеривается из-за идентичности onSave?",
    "options": [
      "При каждом рендере родителя",
      "Никогда, потому что функции сравниваются по телу",
      "Только после изменения id, когда useCallback возвращает новую функцию",
      "Только при монтировании"
    ],
    "correctIndex": 2,
    "explanation": "Идентичность колбэка остаётся стабильной, пока id неизменен, поэтому memo может прекратить рендер до изменения зависимости.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Редьюсер с switch обрабатывает 'next' (page + 1) и 'reset' (page = 1), начиная с page 3. Dispatching next, next, reset оставляет какую page?",
    "options": [
      "3, потому что reset игнорируется",
      "5, потому что reset только очищает ошибки",
      "1, после достижения 5 и затем сброса",
      "Ошибка, потому что строки не могут быть действиями"
    ],
    "correctIndex": 2,
    "explanation": "Каждое отправленное действие запускает редьюсер по порядку, а финальное действие reset устанавливает page обратно в 1.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Потребитель обёрнут в memo, но читает контекст, чьё значение Provider — новый объект { theme: 'dark' } при каждом рендере родителя. Родитель перерендеривается с тем же текстом темы. Рендерится ли потребитель снова?",
    "options": [
      "Да, потому что контекст изменился по идентичности и обходит memo",
      "Нет, memo блокирует обновления контекста",
      "Только если у потребителя также есть props",
      "Вместо этого он размонтируется"
    ],
    "correctIndex": 0,
    "explanation": "useContext подписывается ниже memo: новая ссылка значения контекста перерендеривает потребителей, даже если компонент-потребитель мемоизирован.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "memoization"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Header и Sidebar каждый вызывают useOpen(). Переключатель Header открывается в true. Каким остаётся значение useOpen у Sidebar?",
    "options": [
      "true, разделяемое через функцию хука",
      "undefined, пока Header не размонтируется",
      "false, потому что каждый вызов хука владеет независимым состоянием",
      "Та же ссылка объекта, что у Header"
    ],
    "correctIndex": 2,
    "explanation": "Состояние пользовательского хука принадлежит месту вызова. Переключение одного экземпляра не трогает useState другого.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Пока переход фильтрует большой список, интерфейс показывает pending ? 'Filtering…' : oldResults. Что видно, пока pending истинно?",
    "options": [
      "Пустая область без предыдущих результатов",
      "Только слово Filtering без возможного списка",
      "Filtering… плюс предыдущие результаты, пока переход не зафиксируется",
      "Резервный вариант границы обработки ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Флаг pending сигнализирует о незавершённой работе перехода, поэтому интерфейсы обычно сохраняют старые результаты под индикатором занятости.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Обработчик планирует setTimeout(() => { const [x] = useState(0); }). Что происходит, когда срабатывает таймер?",
    "options": [
      "React выбрасывает ошибку хука, потому что хуки не могут запускаться внутри колбэков",
      "Он создаёт вложенное состояние компонента",
      "Он логирует только безвредное предупреждение",
      "React игнорирует таймер"
    ],
    "correctIndex": 0,
    "explanation": "Хуки допустимы только во время рендера компонента или пользовательского хука. Вызов одного из колбэка таймера нарушает Правила хуков.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "events"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Два Counter с локальными счётчиками 5 (первый) и 9 (второй) перечислены с key={index}. Порядок их меток меняется на [second, first]. Какой счётчик остаётся на первой позиции строки?",
    "options": [
      "9 перемещается на первую позицию со своей меткой",
      "Оба сбрасываются в 0 после перестановки",
      "Ошибка, потому что ключи-индексы запрещены",
      "5, потому что ключи-индексы сохраняют состояние на позиции, а не следуют за элементом"
    ],
    "correctIndex": 3,
    "explanation": "Ключи-индексы идентифицируют экземпляры по позиции. Перестановка данных повторно использует состояние позиции с отрендеренной в него новой меткой.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Та же позиция переключается с <div> на <section>, пока дочерний Counter внутри имеет count 4. После переключения с тем же ключом что показывает Counter?",
    "options": [
      "4, потому что позиция и ключ сохранены",
      "Ошибка, потому что section не может содержать div",
      "4 только если у section есть ключ",
      "0, потому что смена типа элемента перемонтирует поддерево"
    ],
    "correctIndex": 3,
    "explanation": "Смены типа отбрасывают старое поддерево fiber независимо от ключа, поэтому состояние потомков инициализируется заново.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Во время монтирования map возвращает сокращённые фрагменты без ключей: items.map(x => <><dt>{x.t}</dt></>). Что делает React?",
    "options": [
      "Он выбрасывает синтаксическую ошибку во время выполнения",
      "Он молча автоматически присваивает ключи-индексы",
      "Он удаляет элементы dt",
      "Он рендерит термины и предупреждает, что каждый дочерний элемент в списке должен иметь уникальный ключ"
    ],
    "correctIndex": 3,
    "explanation": "Рендер во время выполнения успешен, но React предупреждает, потому что немаркированным спискам элементов нужны явные ключи для стабильной идентичности.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Кнопка портала кликается и логирует из обработчика на её родительском div в React. Портал целится в document.body. Какой лог происходит?",
    "options": [
      "Запускается обработчик родителя, потому что события всплывают через дерево React",
      "Лога родителя нет; его заменяют обработчики body",
      "Может запускаться только обработчик document",
      "Логируют соседние элементы целевого div портала"
    ],
    "correctIndex": 0,
    "explanation": "Дочерние элементы портала остаются логическими потомками, поэтому синтетические события поднимаются через их предков React как обычно.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "<ChildBad /> выбрасывает ошибку во время рендера внутри классовой границы с getDerivedStateFromError, возвращающим { failed: true }. Что появляется?",
    "options": [
      "Пустой экран с распространяющейся ошибкой",
      "Резервный интерфейс границы вместо ChildBad",
      "Сообщение об ошибке как единственный текстовый узел",
      "Частичный вывод ChildBad"
    ],
    "correctIndex": 1,
    "explanation": "Границы обработки ошибок перехватывают ошибки рендера потомков и фиксируют резервный интерфейс вместо падающего поддерева.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "LazyPanel приостанавливается, затем его импорт разрешается. Был показан резервный вариант Suspense 'Loading panel'. Что на экране после разрешения?",
    "options": [
      "Загруженное содержимое Panel, заменяющее резервный вариант",
      "Loading panel навсегда",
      "Сообщение границы обработки ошибок",
      "Резервный вариант и Panel вместе"
    ],
    "correctIndex": 0,
    "explanation": "Когда модуль разрешится, React повторит приостановленный рендер и зафиксирует Panel вместо резервного варианта.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Widget.js экспортирует Widget по умолчанию, но код делает lazy(() => import('./Widget').then(m => ({ default: m.Widget }))). Что происходит после загрузки?",
    "options": [
      "Он не рендерит Widget, потому что m.Widget равен undefined как компонент по умолчанию",
      "Он рендерит Widget, потому что адаптер переименовывает его",
      "Он автоматически откатывается к определению именованного экспорта",
      "React вместо этого читает имя файла"
    ],
    "correctIndex": 0,
    "explanation": "Адаптер перезаписывает допустимый экспорт по умолчанию несуществующим именованным, поэтому lazy получает недопустимый компонент.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "jsx"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Код выполняет document.querySelector('#' + id), где id из useId() равен ':r1:'. Каков вероятный результат?",
    "options": [
      "Он всегда выбирает помеченное поле ввода",
      "Нет совпадения или SyntaxError о недопустимом селекторе, потому что ':' начинает псевдокласс, если не экранирован",
      "React безопасно переписывает селектор",
      "Он выбирает по имени компонента"
    ],
    "correctIndex": 1,
    "explanation": "Символы сгенерированного идентификатора, такие как двоеточия, нужно экранировать в CSS для селекторов. Неэкранированное двоеточие разбирается как синтаксис псевдокласса.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Поле Field использует useId для htmlFor и рендерится на сервере через renderToString, затем гидратируется с тем же деревом. Как связаны серверный и клиентский идентификаторы?",
    "options": [
      "Они независимо случайны с каждой стороны",
      "Клиент отбрасывает серверный идентификатор",
      "Серверный идентификатор пуст",
      "Они совпадают, потому что useId детерминирован для той же позиции в дереве"
    ],
    "correctIndex": 3,
    "explanation": "Детерминированные идентификаторы — смысл useId для SSR: идентичные деревья генерируют идентичные идентификаторы, избегая несовпадений гидратации.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Серверный HTML показывает 'Welcome, guest' из кода, защищённого localStorage, но первый клиентский рендер даёт 'Welcome, Ada'. О чём сообщает гидратация при разработке?",
    "options": [
      "О молчаливом успехе, потому что текст похож",
      "Об ошибке синтаксиса сервера",
      "Об автоматическом слиянии обеих строк",
      "О предупреждении о несовпадении гидратации и клиентском восстановлении этого содержимого"
    ],
    "correctIndex": 3,
    "explanation": "Разный текст первого рендера между сервером и клиентом — это несовпадение гидратации; React предупреждает и перерендеривает клиентское содержимое для несовпадающей области.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Работающее приложение Vite показывает Counter 4. Вы редактируете только текст подписи его кнопки и сохраняете. Что обновляется при Fast Refresh?",
    "options": [
      "Появляется новая подпись, а счётчик остаётся 4",
      "Счётчик сбрасывается в 0 при каждом сохранении",
      "Весь браузер перезагружается, потому что изменилось состояние",
      "Fast Refresh отказывается обновлять файлы с состоянием"
    ],
    "correctIndex": 0,
    "explanation": "Fast Refresh сохраняет совместимое состояние компонента, подменяя отредактированный код рендера.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "В DevTools Profiler вы один раз кликаете кнопку и инспектируете фиксацию. Что список фиксаций раскрывает для этого клика?",
    "options": [
      "Только время ответа сервера",
      "Содержимое localStorage",
      "Какие компоненты рендерились в этой фиксации и сколько она заняла времени",
      "Вычисления специфичности CSS"
    ],
    "correctIndex": 2,
    "explanation": "Profiler записывает зафиксированные рендеры и их длительности, позволяя увидеть фактическую стоимость обновления от взаимодействия.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Тест ожидает screen.findByText('Ready') после запуска загрузки. Почему использовать findBy вместо немедленного getBy?",
    "options": [
      "getBy никогда не может найти асинхронный текст",
      "findBy форсирует серверный рендер",
      "act запрещён с запросами findBy",
      "findBy повторяет попытки, пока элемент не появится или не истечёт время, обрабатывая асинхронный рендер"
    ],
    "correctIndex": 3,
    "explanation": "Запросы findBy* опрашивают с семантикой waitFor, поэтому они терпят обновления, приходящие после запуска.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "hooks"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Ввод напрямую устанавливает q и фильтрует результаты внутри startTransition. Сразу после нажатия клавиши что согласованно на экране?",
    "options": [
      "Старое q и новые результаты",
      "Во всех случаях сразу и новое q, и отфильтрованные результаты",
      "Новое q в поле ввода и всё ещё показанные предыдущие результаты",
      "Резервный вариант Suspense, заменяющий поле ввода"
    ],
    "correctIndex": 2,
    "explanation": "Срочный ввод фиксируется немедленно, пока дорогой фильтр остаётся переходом, который ещё не завершился.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "q изменился с 'pen' на 'pencil', но useDeferredValue(q) всё ещё возвращает 'pen' во время занятого рендера. Что содержит отфильтрованный по отложенному значению список?",
    "options": [
      "Элементы, соответствующие pencil, немедленно",
      "Элементы, соответствующие pen, пока отложенное значение не догонит pencil",
      "Никаких элементов",
      "Весь нефильтрованный список"
    ],
    "correctIndex": 1,
    "explanation": "Отрендеренное отложенное значение отстаёт от срочного значения ввода, поэтому последующая работа продолжается с предыдущим поисковым текстом.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "После setOpen(true) внутри flushSync код читает listRef.current.scrollHeight. Какая высота измеряется?",
    "options": [
      "Высота после фиксации обновления открытия, включая новые строки",
      "Высота до перерендера React",
      "Ноль до следующего кадра анимации",
      "Высота, отрендеренная на сервере"
    ],
    "correctIndex": 0,
    "explanation": "flushSync синхронно фиксирует обновление, поэтому последующие чтения DOM наблюдают сброшенный макет.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "refs"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Колбэк Promise.then устанавливает count в 1 и label в 'done'. Какой единый результат фиксации показывает React 18?",
    "options": [
      "count 1 и label done вместе после одного батченного рендера",
      "Обновляется count, label ждёт другой фиксации",
      "Ничего не обновляется до таймаута",
      "Ошибка от обновления в промисах"
    ],
    "correctIndex": 0,
    "explanation": "Автоматический батчинг группирует обновления, запланированные в одном колбэке промиса, в один рендер.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "events"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Чистый App логирует 'render' в своём теле. Обёрнутый в StrictMode при разработке, сколько логов рендера происходит при начальном монтировании?",
    "options": [
      "Только один проход рендера",
      "Два прохода рендера логируются до одной фиксации",
      "Ноль, Strict Mode скрывает логи рендера",
      "Четыре прохода в продакшене"
    ],
    "correctIndex": 1,
    "explanation": "Strict Mode дважды вызывает функции рендера при разработке, чтобы выявить нечистоту, отбрасывая один результат.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Колбэк-ref в React 19 возвращает () => console.log('bye'). При размонтировании что логируется?",
    "options": [
      "bye, из возвращённой функции очистки",
      "null, по-прежнему применяется только соглашение о вызове с null",
      "Ничего, очистки глотаются",
      "Ошибка за возврат функции"
    ],
    "correctIndex": 0,
    "explanation": "React 19 запускает возвращённую очистку колбэк-ref при отключении вместо того, чтобы полагаться только на вызов колбэка с null.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Инлайн-колбэк-ref логирует 'on' для узла и 'off' для null, без возвращённой очистки. Компонент перерендеривается с новой идентичностью колбэка. Какая последовательность логируется вокруг этого перерендера?",
    "options": [
      "Только on один раз при монтировании",
      "Ничего, изменения идентичности игнорируются",
      "Только off без повторного прикрепления",
      "off затем on, когда React отключает старый колбэк и прикрепляет новый"
    ],
    "correctIndex": 3,
    "explanation": "Когда идентичность колбэка меняется, React вызывает предыдущий ref с null, а новый ref с узлом во время фиксации.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Wrap использует Children.only(props.children) вокруг двух дочерних span. Что происходит при рендере?",
    "options": [
      "Он рендерит первый span",
      "Он соединяет оба span",
      "React выбрасывает ошибку, потому что Children.only ожидает ровно одного дочернего элемента",
      "Он возвращает массив из двух"
    ],
    "correctIndex": 2,
    "explanation": "Children.only утверждает один дочерний узел и выбрасывает ошибку при нуле или нескольких дочерних элементах.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Объект обработчиков — { value: 'typed', onChange: save }. Код рендерит <input value=\"fixed\" {...handlers} />. Что контролирует поле?",
    "options": [
      "Более ранние литеральные props всегда выигрывают",
      "Более поздние props из spread, поэтому value равно 'typed', а onChange — save",
      "React ошибается на дублирующихся источниках value",
      "Поле становится неконтролируемым"
    ],
    "correctIndex": 1,
    "explanation": "Порядок spread имеет значение: атрибуты после spread переопределяют более ранние, и наоборот при обратном порядке.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "forms"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Какой текст появляется в <div>{flag}{false}{'A'}{true}{'B'}</div>, когда flag истинно?",
    "options": [
      "truefalseABtrue",
      "AB, потому что булевы дочерние элементы ничего не рендерят",
      "ABtrue",
      "Ошибка от смешения булевых значений"
    ],
    "correctIndex": 1,
    "explanation": "Дочерние элементы true и false игнорируются рендерером, оставляя только строковые дочерние элементы.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "items пуст, а код — <section>{items.length && <List />}</section>. Что содержит section?",
    "options": [
      "Ничего, потому что выражение ложно",
      "Только резервное слово empty",
      "Ошибка от && с массивами",
      "Число 0 как видимый текст, потому что 0 является отрендеренным дочерним элементом"
    ],
    "correctIndex": 3,
    "explanation": "Когда левый операнд равен 0, && вычисляется в 0, и React рендерит это число вместо элемента.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Какой объект стиля даёт opacity 0.5 и z-index 10 без суффиксов px?\n\n```\n<div style={{ opacity: 0.5, zIndex: 10 }} />\n```",
    "options": [
      "Оба становятся 0.5px и 10px",
      "React трактует opacity и zIndex как числовые свойства без единицы",
      "React отклоняет числовые значения стилей",
      "Они преобразуются в имена классов"
    ],
    "correctIndex": 1,
    "explanation": "Известные CSS-свойства без единицы принимают голые числа в объектах стилей React, а размерные свойства автоматически получают px.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Контролируемый textarea имеет value={bio} и onChange, обновляющий bio. Пользователь вводит 'a', затем 'b'. Что показывается в превью, привязанном к bio?",
    "options": [
      "Только b, потому что контролируемые значения заменяются из props",
      "ba, потому что события идут наоборот",
      "Ничего до потери фокуса",
      "ab, накопленное через два обновления состояния"
    ],
    "correctIndex": 3,
    "explanation": "Каждое нажатие проходит через onChange в состояние, и контролируемый textarea перерендеривается с накопленной строкой.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Неконтролируемое поле имени имеет ref={nameRef}. При отправке обработчик читает nameRef.current.value. Если пользователь ввёл 'Sam', что сохраняется?",
    "options": [
      "Всегда начальное defaultValue ''",
      "Значение состояния, которое React создаёт автоматически",
      "Undefined, потому что refs нельзя читать",
      "Sam, прочитанное напрямую из узла DOM во время отправки"
    ],
    "correctIndex": 3,
    "explanation": "Чтение ref.current в обработчике событий получает живое значение DOM без отслеживания нажатий в состоянии.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Строки с ключевыми Fragment каждая содержат Counter со своим счётчиком и переставляются. Строка, чей Counter достиг 7, перемещается со второй на первую. Где находится 7?",
    "options": [
      "Перемещается в строку, которая после сортировки окажется второй",
      "По-прежнему внутри Counter этой строки, теперь отображается первой",
      "Теряется, потому что фрагменты сбрасывают состояние",
      "Копируется в другой Counter"
    ],
    "correctIndex": 1,
    "explanation": "Ключевой фрагмент идентифицирует экземпляр строки, поэтому состояние его дочернего Counter перемещается через перестановку.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "memo читает arePropsEqual(prev, next) { return prev.id === next.id; }, а label меняется с 'old' на 'new' при том же id. Какую метку продолжает показывать пропущенный рендер?",
    "options": [
      "new, потому что сравнения не могут пропускать обновления",
      "Ошибка от пользовательских сравнений",
      "Обе метки по очереди",
      "old, намеренно подавленную пользовательским сравнением"
    ],
    "correctIndex": 3,
    "explanation": "Возврат true объявляет props равными, поэтому React повторно использует предыдущий вывод, а изменившаяся метка игнорируется по замыслу этого сравнения.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Значение Provider — useMemo(() => ({ theme }), [theme]), и его читает memo-потребитель. Несвязанное изменение состояния провайдера перерендеривает провайдер. Прекратит ли memo-потребитель рендер?",
    "options": [
      "Нет, контекст всегда форсирует потребителей при рендерах провайдера",
      "Да, если его собственные props также равны, потому что ссылка значения контекста неизменна",
      "Он размонтируется и перемонтируется",
      "Только в Strict Mode"
    ],
    "correctIndex": 1,
    "explanation": "Мемоизация значения Provider сохраняет идентичность между несвязанными рендерами, позволяя мемоизированным потребителям пропускать рендер.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "memoization"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Родитель хранит childElement = useMemo(() => <Badge />, []) и передаёт его в memo Wrapper. Состояние родителя меняется дважды. Сколько раз рендерится Badge?",
    "options": [
      "Один раз при монтировании, потому что Wrapper получает идентичный элемент и прекращает рендер",
      "Трижды, по разу на рендер родителя",
      "Дважды только из-за Strict Mode",
      "Никогда после монтирования в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Сохранение объекта элемента сохраняет prop children у Wrapper равным по Object.is, поэтому memo может пропустить поддерево.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "async Page ожидает запрос к базе данных и возвращает <p>{title}</p> рядом с ClientButton. Какое утверждение верно в RSC-фреймворке?",
    "options": [
      "Page выполняется в браузере с учётными данными базы данных",
      "ClientButton нужно импортировать на сервере для гидратации",
      "Page выполняется на сервере с прямым доступом к данным; ClientButton обрабатывает взаимодействие в браузере",
      "Оба компонента выполняются только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Серверные компоненты запрашивают и рендерят на сервере, а помеченные клиентские листья получают props и обеспечивают интерактивность.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "renderToString(<App />) рендерит App, чей эффект логирует 'effect'. Что верно о возвращаемом HTML и логе?",
    "options": [
      "Эффект логирует до создания HTML",
      "HTML пуст до гидратации",
      "Эффект запускается дважды",
      "HTML содержит разметку App, а эффект на сервере не запускается"
    ],
    "correctIndex": 3,
    "explanation": "Эффекты — это клиентские синхронизации; серверный рендер создаёт разметку без фиксации эффектов.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Тест оборачивает клик по счётчику в act(() => { fireEvent.click(button); }), а затем утверждает текст 1. Почему утверждение надёжно проходит?",
    "options": [
      "fireEvent рендерит на сервере",
      "Утверждения запускают гидратацию",
      "React батчит обновления между тестовыми файлами",
      "act сбросил обновление состояния от клика перед утверждением"
    ],
    "correctIndex": 3,
    "explanation": "Оборачивание взаимодействий в act гарантирует, что ожидающие обновления и эффекты завершатся до того, как утверждения инспектируют DOM.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "batching"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Неконтролируемое поле ввода использует key={userId} и defaultValue=''. Пользователь вводит 'hello', затем userId меняется. Что показывает перемонтированное поле ввода?",
    "options": [
      "Пустое поле, потому что новый ключ монтирует свежий input DOM",
      "hello, сохранённое сменой defaultValue",
      "Ошибка от смены ключей",
      "hello, потому что ключи сливают значения"
    ],
    "correctIndex": 0,
    "explanation": "Смена ключа создаёт новый экземпляр ввода, инициализированный из defaultValue, отбрасывая предыдущий текст, которым владел DOM.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "forms"
    ]
  }
];
