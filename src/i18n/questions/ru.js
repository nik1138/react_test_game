// React questions (ru), from the standalone question bank.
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
    "question": "Какой элемент рендерится этим компонентом?\nfunction Badge() {\n  return <strong className=\"tag\">Ready</strong>;\n}",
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
    "question": "Что рендерит этот компонент?\nfunction Sum() {\n  return <p>{2 + 3}</p>;\n}",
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
    "question": "Что отображается при <Greeting name=\"Ada\" /> с этим компонентом?\nfunction Greeting(props) {\n  return <h1>Hello, {props.name}</h1>;\n}",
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
    "question": "Какой начальный текст рендерит этот компонент?\nfunction Counter() {\n  const [count, setCount] = useState(10);\n  return <span>{count}</span>;\n}",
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
    "question": "Что показывает кнопка после одного клика?\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}",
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
    "question": "Что рендерится, когда show равно false?\nfunction Note({ show }) {\n  return <div>{show && <p>Visible</p>}</div>;\n}",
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
    "question": "Какой вывод получается, когда loggedIn равно true?\nfunction Status({ loggedIn }) {\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\n}",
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
    "question": "Какой текст появляется в списке?\nfunction List() {\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\n}",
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
    "question": "Что сохраняется в value после того, как пользователь вводит \"Z\" в пустое поле?\nfunction Field() {\n  const [value, setValue] = useState(\"\");\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\n}",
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
    "question": "Что рендерит <Panel><b>Hi</b></Panel> с этим Panel?\nfunction Panel({ children }) {\n  return <section>{children}</section>;\n}",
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
    "question": "Сколько дополнительных обёрточных элементов DOM добавляет этот компонент?\nfunction Pair() {\n  return <><dt>A</dt><dd>1</dd></>;\n}",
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
    "question": "Что отображает этот Wrap для <Wrap><a /><b /></Wrap>?\nimport { Children } from \"react\";\nfunction Wrap(props) {\n  return <div>{Children.count(props.children)}</div>;\n}",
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
    "question": "Какое отображаемое значение счётчика получается после одного клика?\nfunction C() {\n  const [n, setN] = useState(0);\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\n  return <button onClick={go}>{n}</button>;\n}",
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
    "question": "Когда выводится строка лога?\nfunction App() {\n  useEffect(() => { console.log(\"effect\"); }, []);\n  return <p>App</p>;\n}",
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
    "question": "Что происходит с отображаемым счётчиком при клике по кнопке?\nfunction C() {\n  const r = useRef(0);\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\n}",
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
    "question": "Как часто compute вызывается при повторных рендерах?\nfunction C({ a }) {\n  const v = useMemo(() => compute(a), [a]);\n  return <p>{v}</p>;\n}",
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
    "question": "Что остаётся стабильным по ссылке, когда x не изменяется?\nfunction C({ x }) {\n  const fn = useCallback(() => doThing(x), [x]);\n  return <button onClick={fn}>Go</button>;\n}",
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
    "question": "Какое состояние получается после одного dispatch?\nfunction reducer(s, a) {\n  return a === \"inc\" ? s + 1 : s;\n}\nfunction C() {\n  const [state, dispatch] = useReducer(reducer, 0);\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\n}",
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
    "question": "Что отображает Child без Provider?\nconst Ctx = createContext(\"light\");\nfunction Child() {\n  const theme = useContext(Ctx);\n  return <p>{theme}</p>;\n}",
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
    "question": "Что изначально возвращает этот пользовательский хук?\nfunction useToggle() {\n  const [on, setOn] = useState(false);\n  return [on, () => setOn(v => !v)];\n}",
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
    "question": "Какое предупреждение React выдаёт для этого списка?\nitems.map((x) => <li key=\"same\">{x}</li>)",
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
    "question": "Что происходит после отправки этой формы?\nfunction F() {\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\n}",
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
    "question": "Что логируется при одном клике по кнопке?\nfunction C() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\n}",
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
    "question": "Чему равно user.name после этого обновления?\n// user starts as { name: \"Ada\", age: 30 }\nsetUser({ ...user, name: \"Grace\" });",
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
    "question": "Сколько элементов списка рендерится?\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)",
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
    "question": "Какой рендерящийся вывод получается?\nfunction Inner() { return <em>inner</em>; }\nfunction Outer() { return <div><Inner /></div>; }",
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
    "question": "Какой атрибут DOM создаёт этот JSX?\n<div className=\"box\" />",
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
    "question": "Какой инлайн-стиль применяется?\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>",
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
    "question": "Кнопка отключена?\n<button disabled={false}>Save</button>",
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
    "question": "Что появляется в DOM?\nfunction Nothing() {\n  return null;\n}",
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
    "question": "Какова цель key в этом элементе списка?\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)",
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
    "question": "Сколько раз инициализатор вызывается при первом рендере?\nconst [value, setValue] = useState(() => expensive());",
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
    "question": "Что делает возвращаемая функция?\nfunction C() {\n  useEffect(() => {\n    const id = setInterval(tick, 1000);\n    return () => clearInterval(id);\n  }, []);\n  return null;\n}",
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
    "question": "На что ссылается inputRef.current после монтирования?\nfunction F() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}",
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
    "question": "Что родитель должен предоставить, чтобы дочерний компонент мог обновлять общее состояние?\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}",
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
    "question": "Что происходит с этим полем ввода?\n<input value=\"fixed\" />",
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
    "question": "Когда мемоизированный дочерний компонент пропускает повторный рендер?\nconst MemoChild = memo(Child);\n<MemoChild name=\"Ada\" />",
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
    "question": "Куда помещается содержимое модального окна?\nfunction Modal() {\n  return createPortal(<div>Hi</div>, document.body);\n}",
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
    "question": "В Strict Mode в разработке сколько раз этот эффект выполняется при монтировании?\n<StrictMode><App /></StrictMode>\n// App calls useEffect(() => { ping(); }, [])",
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
    "question": "Сколько повторных рендеров происходит для этого обработчика клика?\nfunction C() {\n  const [a, setA] = useState(0);\n  const [b, setB] = useState(0);\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\n}",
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
    "question": "Какое свойство применимо к значению, возвращаемому useId?\nfunction F() {\n  const id = useId();\n  return <label htmlFor={id}>Name</label>;\n}",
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
    "question": "Что логируется после ввода \"x\" в поле?\n<input onChange={(e) => console.log(e.target.value)} />",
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
    "question": "Какая строка сохраняет свой узел DOM при изменении порядка?\nitems.map(item => <Row key={item.id} data={item} />)",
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
    "question": "Что рендерится, когда user равен null?\nfunction Greet({ user }) {\n  return <div>{user ? user.name : null}</div>;\n}",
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
    "question": "Как часто выполняется этот эффект?\nfunction C() {\n  useEffect(() => {\n    console.log(\"mounted\");\n  }, []);\n  return null;\n}",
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
    "question": "Почему изменение этого ключа сбрасывает состояние компонента?\n<Counter key={userId} />",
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
    "question": "Что предотвращает этот обработчик отправки?\nfunction F() {\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\n}",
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
    "question": "Какой элемент рендерится?\nfunction F() {\n  const Tag = \"section\";\n  return <Tag className=\"box\">Hi</Tag>;\n}",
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
    "question": "Каково значение свойства title на кнопке?\nfunction F() {\n  const props = { title: \"Save\", disabled: true };\n  return <button {...props}>Go</button>;\n}",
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
    "question": "Что показывается до и после одного клика?\nfunction App() {\n  const [n, setN] = useState(1);\n  return (\n    <>\n      <p>{n * 2}</p>\n      <button onClick={() => setN(n + 1)}>Next</button>\n    </>\n  );\n}",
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
    "question": "Где должно находиться состояние, когда двум соседним компонентам нужно одно и то же значение?",
    "options": [
      "Независимо в каждом соседнем компоненте",
      "В их ближайшем общем родителе",
      "В ref на уровне модуля вне React",
      "В контейнере портала"
    ],
    "correctIndex": 1,
    "explanation": "Подъём состояния вверх помещает общее состояние в ближайшего общего предка, который передаёт значение и функцию обновления вниз как props. Это сохраняет единый источник истины.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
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
    "question": "Что делает hydrateRoot?",
    "options": [
      "Прикрепляет обработчики событий React к разметке, созданной сервером",
      "Удаляет всю серверную разметку и перестраивает DOM с нуля",
      "Сериализует дерево компонентов в строку HTML",
      "Создаёт портал в head документа"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot сообщает React взять на себя существующий серверный HTML и прикрепить обработчики событий и состояние. Клиентская разметка должна совпадать с серверной, чтобы избежать несоответствий гидратации.",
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
    "question": "Что может проверять React Developer Tools?",
    "options": [
      "Только стили CSS, применённые к узлам DOM",
      "Дерево компонентов, props, состояние и значения хуков",
      "Только финальный вывод сборщика",
      "Только сообщения консоли, выданные приложением"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools показывает иерархию компонентов и позволяет проверять props, состояние и хуки для каждого выбранного компонента. Профайлер также записывает времена рендера.",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\nНачиная с 0, какой текст появится после двух кликов?",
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
    "question": "function r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\nКакое число показывается после одного клика?",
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
    "question": "function App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\nЕсли a остаётся равным 3, а label меняется дважды, сколько раз выполнится фабрика memo за три рендера?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\nПосле изменения n с 0 на 1 какое утверждение о cb истинно?",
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
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\nКакой текст рендерит Child?",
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
    "question": "function useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\nЧто показывается после одного клика?",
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
    "question": "function Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nКогда рендерятся два компонента Field, какое утверждение об id истинно?",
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
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\nПока переход ожидается, что может показывать кнопка?",
    "options": [
      "busy, пока по-прежнему отображается старый список",
      "новую длину немедленно и никогда busy",
      "ошибку, потому что start не может оборачивать setList",
      "ничего, поскольку переходы скрывают весь UI"
    ],
    "correctIndex": 0,
    "explanation": "isPending становится true, пока необязательное обновление выполняется, поэтому кнопка может показывать busy. Зафиксированный список по-прежнему хранит старое значение, пока переход не завершится.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "function App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\nЧто происходит, когда ok меняется с true на false?",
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
    "question": "function App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nКаков порядок записей в консоли при начальном монтировании?",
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
    "question": "function App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nПосле setItems([\"X\", \"A\", \"B\"]) что происходит с узлами li в DOM?",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\nСколько рендеров вызывает один клик в React 18?",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\nСколько рендеров даёт тайм-аут в React 18?",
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
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\nЧто выведет StrictMode в режиме разработки при начальном монтировании?",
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
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nКуда помещается элемент p и куда всплывают его клики?",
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
    "question": "class B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\nЕсли дочерний элемент B выбрасывает ошибку во время рендера, что появляется?",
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
    "question": "function App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\nЧто содержит div?",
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
    "question": "function App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\nКакое сообщение в консоли выводит React?",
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
    "question": "function App() {\n  return <><td>A</td><td>B</td></>;\n}\nКакой дополнительный элемент DOM это рендерит?",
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
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\nПосле того как пользователь вводит x, что истинно?",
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
    "question": "function App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\nЧто происходит при отправке?",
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
    "question": "function Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\nЧто это рендерит и что не меняется?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nКакое число появляется после одного клика?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nКакое число появляется после одного клика?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\nКогда выполняется тело эффекта?",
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
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\nПосле двух кликов что записывается и что отображается?",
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
    "question": "function App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\nПосле одного клика что истинно о состоянии?",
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
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\nПосле переключения flag записывается ли child снова?",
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
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\nЧто происходит с потребителями C при обновлении состояния?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\nПока модуль Panel ещё загружается, что показывается?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nЕсли Panel.js экспортирует только export function Panel(), что происходит при рендере Lazy?",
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
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\nЕсли серверный HTML и клиентская разметка различаются по текстовому содержимому, что делает React в режиме разработки?",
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
    "question": "import { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\nКакое утверждение об этом вызове истинно?",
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
    "question": "async function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\nКакое утверждение о Page как серверном компоненте истинно?",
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
    "question": "act(() => {\n  root.render(<App />);\n});\nКакова главная цель оборачивания рендера в act в тестах?",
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
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nКак трактуется обновление setPage(2)?",
    "options": [
      "Оно отбрасывается",
      "Оно выполняется синхронно до возврата обработчика клика",
      "Оно превращается в запись в ref",
      "Оно необязательное и может быть прервано более новым вводом"
    ],
    "correctIndex": 3,
    "explanation": "startTransition помечает обновление состояния как необязательное, поэтому React может прервать его, если поступит более обязательное обновление.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "function App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\nВ чём проблема этого кода?",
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
    "question": "function App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\nЧто здесь не так?",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\nПочему этот паттерн input не рекомендуется?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\nЧто показывает кнопка после клика?",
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
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\nКак часто выполняется фабрика при повторных рендерах?",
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
    "question": "function App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\nКаково начальное отображаемое значение?",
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
    "question": "const C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\nЧто рендерит Child?",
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
    "question": "function Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\nПри клике на go записывается ли parent?",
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
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\nОбёрнутый в границу ошибок, что происходит при клике?",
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
    "question": "function App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\nВ StrictMode в режиме разработки сколько раз init записывается при монтировании?",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\nСколько рендеров вызывает обратный вызов промиса в React 18?",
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
    "question": "function App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\nКогда flag меняется с true на false, что происходит с состоянием Counter?",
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
    "question": "function Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\nЧто записывается во время фазы рендера?",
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
    "question": "function App() {\n  return <SlowList />;\n}\nЕсли SlowList рендерится внутри startTransition, что React может делать во время этого рендера?",
    "options": [
      "Навсегда отменить все будущие рендеры",
      "Ставить работу на паузу и возобновлять её на волокнах, сохраняя текущий UI видимым",
      "Изменять DOM до завершения рендера",
      "Полностью пропускать рендер SlowList"
    ],
    "correctIndex": 1,
    "explanation": "Конкурентный рендер работает на волокнах, позволяя React ставить необязательный рендер на паузу и возобновлять позже без показа частично обновлённого интерфейса.",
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
      "В их ближайшего общего родителя"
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
    "question": "Какой API недоступен в серверном компоненте React?",
    "options": [
      "useState",
      "async и await",
      "fetch",
      "Композиция JSX"
    ],
    "correctIndex": 0,
    "explanation": "Серверные компоненты выполняются только на сервере и не могут использовать интерактивное состояние или эффекты. Они могут быть асинхронными, напрямую получать данные и компоновать JSX.",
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
    "question": "Что могут проверить React Developer Tools?",
    "options": [
      "Только CSS-правила, применённые к узлам DOM",
      "Дерево компонентов, пропсы, состояние и значения хуков",
      "Только итоговый вывод продакшен-сборки",
      "Только сообщения консоли, выводимые React"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools показывает иерархию компонентов и позволяет проверять пропсы, состояние и хуки. Его профилировщик записывает времена рендера для работы над производительностью.",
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
      "Он помечает обновление как необязательное, чтобы React мог прервать его",
      "Он делает обновление синхронным и блокирующим",
      "Он хранит новое состояние в ref вместо состояния",
      "Он работает только в классовых компонентах"
    ],
    "correctIndex": 0,
    "explanation": "startTransition помечает обновления как необязательные, чтобы React мог сохранять отзывчивость ввода. Обязательные обновления могут прервать выполняющийся переход.",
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
    "explanation": "React сопоставляет дочерние элементы по позиции, типу и ключу. Совпадающие элементы переиспользуют существующее волокно и состояние, а изменения типа или ключа размонтируют старое поддерево.",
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
    "question": "Почему имя пользовательского компонента в JSX должно начинаться с заглавной буквы?",
    "options": [
      "Заглавные имена требуются для работы хуков",
      "Теги в нижнем регистре трактуются как встроенные хост-элементы",
      "JavaScript запрещает имена функций в нижнем регистре",
      "React поддерживает только имена CSS-классов с заглавной буквы"
    ],
    "correctIndex": 1,
    "explanation": "JSX трактует теги в нижнем регистре как хост-элементы, такие как div. Теги с заглавной буквы разрешаются как привязки компонентов в области видимости.",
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
    "question": "Когда выполняется функция очистки useEffect?",
    "options": [
      "Перед повторным выполнением эффекта после изменения зависимостей и при unmount",
      "Сразу после тела эффекта на том же commit",
      "Во время фазы рендера до commit",
      "Только при закрытии вкладки браузера"
    ],
    "correctIndex": 0,
    "explanation": "Очистка выполняется перед повторным запуском эффекта с изменившимися зависимостями и один раз при unmount. Она позволяет освобождать подписки, таймеры и слушатели.",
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
    "question": "Для чего предназначен useId?",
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
    "question": "Что такое волокно во внутренних механизмах рендеринга React?",
    "options": [
      "Единица работы, представляющая экземпляр компонента со ссылками на связанные волокна",
      "Узел DOM, вставленный createPortal",
      "Примитив CSS-макета",
      "Специальный хук для отмены переходов"
    ],
    "correctIndex": 0,
    "explanation": "Волокна — это узлы, которые React использует для представления работы и экземпляров компонентов. Их ссылки позволяют React ставить на паузу, возобновлять и примирять части дерева.",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\nПока модуль ожидается, какой текст показывается?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Widget\"));\nЕсли в Widget.js есть только export function Widget() {}, что происходит при рендере Lazy?",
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
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\nЧто происходит с потребителями при клике на кнопку?",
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
    "question": "const C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\nКакой текст рендерится?",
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
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\nПосле двух кликов что записывается и показывается?",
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
    "question": "function App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\nЧто записывает начальное монтирование?",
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
    "question": "function Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\nПосле одного клика что показывается?",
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
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\nПосле того как пользователь вводит z, что истинно?",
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
    "question": "function App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\nПосле одного клика какой текст появляется?",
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
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\nПосле переключения flag выводится ли child в консоль снова?",
    "options": [
      "Да, потому что каждый рендер родителя повторно рендерит дочерние элементы",
      "Да, потому что memo работает только в классовых компонентах",
      "Нет, потому что фрагмент перемонтирует дочерний элемент",
      "Нет, потому что проп n поверхностно равен"
    ],
    "correctIndex": 3,
    "explanation": "React.memo сравнивает новые пропсы с предыдущими. Поскольку n по-прежнему равен 1, React пропускает рендер дочернего элемента, и запись не появляется.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\nСколько раз фабрика запускается при нескольких рендерах подряд?",
    "options": [
      "Только один раз",
      "Никогда",
      "Через один рендер",
      "При каждом рендере, потому что объект зависимости новый каждый раз"
    ],
    "correctIndex": 3,
    "explanation": "Массив зависимостей содержит свежий литерал объекта при каждом рендере. Он никогда не равен предыдущему объекту по Object.is, поэтому useMemo пересчитывает значение.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\nВо время ожидающего обновления что может показывать кнопка?",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\nПочему этот паттерн input не рекомендуется?",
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
    "question": "import { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\nЧто истинно?",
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
    "question": "function App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\nЧто может произойти в режиме разработки?",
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
    "question": "async function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\nКакое утверждение истинно для Page как серверного компонента?",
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
    "question": "'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\nЧто включает эта директива?",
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
    "question": "import { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\nЧто предоставляет этот API?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\nЧто можно наблюдать в React DevTools Profiler после клика на кнопку?",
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
    "question": "act(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\nПочему act используется перед утверждением?",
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
    "question": "function App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\nЕсли Child приостанавливается, какой ближайший запасной вариант?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\nЧто запускает приведённый выше динамический импорт?",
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
    "question": "function App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\nЧто происходит при клике?",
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
    "question": "function App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\nЕсли show меняется с true на false, что записывается во время commit?",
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
    "question": "function App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\nПосле ввода a в input, что получает Mirror?",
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
    "question": "function App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\nПосле того как пользователь отмечает флажок, что истинно?",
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
    "question": "function App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\nПосле одного клика какой текст появляется?",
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
    "question": "const Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\nПосле изменения n записывается ли row снова?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\nПосле одного клика что показывается и что произошло с read?",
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
    "question": "async function Page() {\n  return <ClientButton label=\"save\" />;\n}\nЕсли ClientButton — клиентский компонент, что должно быть истинно?",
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
    "question": "import { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\nПочему useId здесь полезен?",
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
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\nЧто hydrateRoot добавляет к существующей разметке?",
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
    "question": "await act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\nПочему используется асинхронный act?",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\nПочему setQ следует держать вне перехода?",
    "options": [
      "Обновления состояния внутри обработчиков игнорируются",
      "Переходы принимают только числовое состояние",
      "Input должен быть неконтролируемым",
      "Введённое значение должно срочно обновляться, а работа со списком может быть прервана"
    ],
    "correctIndex": 3,
    "explanation": "Вводу нужно срочное обновление, чтобы input реагировал немедленно. Дорогой производный список может быть необязательным и прерван более новым вводом.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\nПока показывается busy, какое содержимое страницы всё ещё может быть зафиксировано?",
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
    "question": "function Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\nЧто React DevTools может показать для Card?",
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
    "question": "function App() {\n  return <h1>v1</h1>;\n}\nВы редактируете возвращаемый текст на v2, пока работает сервер разработки Vite.\nЧто обычно происходит?",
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
    "question": "function App() {\n  return <p>hello</p>;\n}\nКогда Vite собирает это приложение для продакшена, что создаётся?",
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
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\nПри клике на hi записывается ли parent?",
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
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\nЕсли кнопка обёрнута в границу ошибок, что произойдёт при клике?",
    "options": [
      "Граница рендерит свой запасной вариант",
      "React записывает предупреждение и продолжает как обычно",
      "Клик игнорируется",
      "Ошибка не перехватывается границей"
    ],
    "correctIndex": 3,
    "explanation": "Границы ошибок не перехватывают ошибки, выбрасываемые в обработчиках событий. Ошибку нужно обрабатывать локально с помощью try и catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "function Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\nРендер Bad внутри B показывает что?",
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
    "question": "function App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\nОбёрнутый в StrictMode, сколько раз render записывается при начальном монтировании в режиме разработки?",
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
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\nВ StrictMode в режиме разработки что записывается при начальном монтировании?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\nСколько рендеров вызывает тайм-аут в React 18?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nКакое число отобразится после одного нажатия?",
    "options": [
      "0",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Функциональные обновляющие функции получают последнее значение из очереди. Два приращения компонуются, поэтому итоговое отображаемое число равно 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "function App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\nПри начальном монтировании Profile читает ожидающий промис. Что рендерится?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\nПосле разрешения импорта что рендерит Suspense?",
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
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\nКакие два текста рендерятся?",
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
    "question": "function Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\nЕсли ids переупорядочиваются, что происходит с состоянием каждого Item?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\nВ тесте что должно оборачивать клик и завершать переход?",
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
  }
];
