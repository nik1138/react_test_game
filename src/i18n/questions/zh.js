// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "以下哪项最能描述 React 组件？",
    "options": [
      "返回描述一段 UI 的 React 元素的函数或类",
      "应用于某个 DOM 节点的 CSS 规则",
      "打包 JavaScript 文件的构建工具",
      "存储 UI 状态的数据库表"
    ],
    "correctIndex": 0,
    "explanation": "React 组件是可复用的 UI 单元，它接受输入，并返回描述屏幕上应显示内容的元素。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "在典型的 React 配置中，JSX 会编译成什么？",
    "options": [
      "插入 DOM 的原始 HTML 字符串",
      "CSS-in-JS 样式对象",
      "调用 React.createElement 或自动 jsx 运行时",
      "表示服务器响应的 JSON 对象"
    ],
    "correctIndex": 2,
    "explanation": "JSX 是一种语法糖，会被转换为元素创建调用或现代的 jsx 运行时，生成 React 可渲染的普通 JavaScript 对象。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "父组件如何向子组件传递数据？",
    "options": [
      "直接修改子组件的状态",
      "传递会成为 props 对象的属性",
      "在子组件中调用 useState",
      "导出一个全局变量"
    ],
    "correctIndex": 1,
    "explanation": "Props 沿组件树向下流动：写在组件上的属性会成为子组件所接收 props 对象的属性。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "state 与 props 的关键区别是什么？",
    "options": [
      "props 可变；state 只读",
      "props 仅在类组件中工作",
      "state 只能保存字符串",
      "state 是可变的组件本地内存，而 props 是父组件传入的输入"
    ],
    "correctIndex": 3,
    "explanation": "state 是组件拥有并随时间更新的数据，而 props 是父组件传入的值，不应被修改。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "哪个 JSX 属性可为 React 元素附加点击处理函数？",
    "options": [
      "onClick",
      "onclick",
      "click",
      "handleClick"
    ],
    "correctIndex": 0,
    "explanation": "React 使用 onClick 等驼峰命名的事件 prop，并期望处理函数值是一个函数。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "jsx"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "当 isVisible 为 false 时，{isVisible && <Panel />} 会渲染什么？",
    "options": [
      "空的 <Panel />",
      "字符串 false",
      "什么都不渲染",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "当左操作数为 false 时，&& 表达式求值为 false，而 React 会忽略作为子节点的 false。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "为什么 React 在渲染列表时需要 key？",
    "options": [
      "为了自动对列表排序",
      "为了让每个元素在重新渲染之间保持稳定标识",
      "为了给列表项设置样式",
      "为了让列表可访问"
    ],
    "correctIndex": 1,
    "explanation": "key 告诉 React 哪些项发生了变化、被添加或被移除，从而使其能在各次渲染之间匹配元素。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "什么使输入框成为 React 中的受控组件？",
    "options": [
      "它附带了 ref",
      "它位于 form 元素内部",
      "它使用 defaultValue",
      "其 value 由 state 驱动，并通过 onChange 更新"
    ],
    "correctIndex": 3,
    "explanation": "受控输入框从 React state 中取其值，并在 onChange 处理函数中更新该 state。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "state"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "对于包装任意内容的组件，哪种模式最符合惯用法？",
    "options": [
      "使用 props.children 渲染嵌套的 JSX",
      "将子元素标记复制到父文件",
      "挂载后克隆 DOM",
      "以字符串形式传递 HTML"
    ],
    "correctIndex": 0,
    "explanation": "children 使包装组件能够渲染父组件置于其开始与结束标签之间的任何 JSX。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "<React.Fragment> 或 <></> 提供了什么？",
    "options": [
      "真实的 DOM 包装元素",
      "新的组件实例",
      "在不添加 DOM 节点的情况下组合多个子元素",
      "CSS 布局盒"
    ],
    "correctIndex": 2,
    "explanation": "Fragment 将 JSX 中的多个子元素组合在一起，而不在 DOM 树中添加额外元素。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "在 <Card>Hello</Card> 中，Card 如何访问文本 Hello？",
    "options": [
      "通过 props.text",
      "通过 props.children",
      "通过 this.innerHTML",
      "通过 useRef"
    ],
    "correctIndex": 1,
    "explanation": "嵌套的 JSX 会以特殊的 children prop 形式传递给组件，组件可将其置于自身输出中。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "props"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "可以在哪里调用 React Hook？",
    "options": [
      "在循环内部",
      "在嵌套函数内部",
      "在事件处理函数内部",
      "在函数组件或自定义 Hook 的顶层"
    ],
    "correctIndex": 3,
    "explanation": "Hook 必须在每次渲染时以相同顺序调用，因此应位于组件或自定义 Hook 的顶层。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "传递给 useState(initial) 的初始值会发生什么？",
    "options": [
      "仅用于第一次渲染",
      "在每次渲染时都会应用",
      "除非是类组件，否则被忽略",
      "每当 props 变化时重置"
    ],
    "correctIndex": 0,
    "explanation": "初始参数在创建 state 时使用；之后的渲染会读取当前 state 值。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "默认情况下，传递给 useEffect 的函数何时运行？",
    "options": [
      "每次渲染之前",
      "在渲染过程中同步运行",
      "组件提交到 DOM 之后",
      "仅在卸载时"
    ],
    "correctIndex": 2,
    "explanation": "副作用在 React 将渲染提交到 DOM 之后运行，从而使它们不处于渲染阶段。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "写入 ref.current 时会发生什么？",
    "options": [
      "组件立即重新渲染",
      "值发生变化但不会触发重新渲染",
      "React 抛出错误",
      "该值在下次渲染时被清除"
    ],
    "correctIndex": 1,
    "explanation": "ref 是可变容器，其更新不会像 state 更新那样安排重新渲染。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "useMemo(fn, deps) 返回什么？",
    "options": [
      "记忆化的回调函数",
      "ref 对象",
      "state setter",
      "当 deps 未变化时调用 fn 的缓存结果"
    ],
    "correctIndex": 3,
    "explanation": "useMemo 会缓存计算值，仅当某个依赖项发生变化时才重新计算。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "useCallback(fn, deps) 缓存什么？",
    "options": [
      "两次渲染之间的函数标识",
      "fn 返回的值",
      "组件的渲染输出",
      "DOM 节点"
    ],
    "correctIndex": 0,
    "explanation": "当依赖项保持相等时，useCallback 在两次渲染之间返回相同的函数对象。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "reducer 函数接收哪些参数？",
    "options": [
      "props 和 state",
      "仅 action",
      "state 和 action",
      "dispatch 和 state"
    ],
    "correctIndex": 2,
    "explanation": "reducer 的签名为 (state, action) => newState，由 useReducer 在每个被分发的 action 时调用。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "useContext(MyContext) 返回什么？",
    "options": [
      "分发函数",
      "最近的匹配 Provider 的值",
      "Context 对象本身",
      "指向 DOM 的 ref"
    ],
    "correctIndex": 1,
    "explanation": "useContext 读取调用组件上方最近的 Provider 所提供的值。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "什么命名约定标识自定义 Hook？",
    "options": [
      "以 get 开头，如 getState",
      "必须是类方法",
      "必须默认导出",
      "以 use 开头，并可调用其他 Hook"
    ],
    "correctIndex": 3,
    "explanation": "自定义 Hook 是名称以 use 开头的函数，这也使 lint 规则能够校验 Hook 的调用顺序。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "useId 有何用处？",
    "options": [
      "它生成在服务器与客户端渲染之间一致的稳定 ID",
      "它创建一个唯一的 DOM 节点",
      "它替代列表中的 key",
      "它将 state 存储在 localStorage 中"
    ],
    "correctIndex": 0,
    "explanation": "useId 生成在树内唯一且在水合期间一致的 ID，可避免无障碍属性不匹配。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "startTransition 做什么？",
    "options": [
      "取消待处理的网络请求",
      "将渲染延迟到卸载",
      "将 state 更新标记为非紧急，使其可被中断",
      "创建一个新根节点"
    ],
    "correctIndex": 2,
    "explanation": "startTransition 内部的更新被视为较低优先级，从而让紧急交互优先渲染。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "哪种用法违反了 Hook 规则？",
    "options": [
      "在组件顶部调用 useState",
      "在 if 语句内调用 useState",
      "在自定义 Hook 内调用 useEffect",
      "在同一组件中两次调用 useRef"
    ],
    "correctIndex": 1,
    "explanation": "条件调用会改变两次渲染之间 Hook 的顺序，并破坏 React 依赖的位置匹配。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "React 中的提交阶段（commit phase）是什么？",
    "options": [
      "计算元素树",
      "运行构建步骤",
      "在服务器上序列化 HTML",
      "渲染后将变化应用到 DOM"
    ],
    "correctIndex": 3,
    "explanation": "渲染计算目标树，然后提交阶段应用由此产生的 DOM 变更并运行布局副作用。",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "为什么在协调（reconciliation）期间稳定的 key 很重要？",
    "options": [
      "它们让 React 复用组件实例并保留 state",
      "它们通过跳过所有比较来提高渲染速度",
      "CSS 类需要使用它们",
      "它们消除了对 props 的需要"
    ],
    "correctIndex": 0,
    "explanation": "稳定的 key 使 React 能在各次渲染之间识别同一逻辑项，从而保留其组件 state 与 DOM 节点。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "概括来说，React 中的 Fiber 是什么？",
    "options": [
      "CSS 动画原语",
      "用于事件监听的浏览器 API",
      "用于增量渲染的内部工作单元",
      "测试工具"
    ],
    "correctIndex": 2,
    "explanation": "React 将工作表示为 fiber 节点，因此渲染可被拆分、暂停和恢复，而不是作为一次阻塞调用运行。",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "React 18 中的自动批处理（automatic batching）做什么？",
    "options": [
      "消除了对 state setter 的需要",
      "将多个 state 更新合并为一次重新渲染",
      "在渲染之前运行副作用",
      "禁用 Strict Mode"
    ],
    "correctIndex": 1,
    "explanation": "批处理将同一事件中的 state 更新合并到一次渲染过程中，避免出现中间不一致的视图。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Strict Mode 在开发环境中做什么？",
    "options": [
      "隐藏所有控制台警告",
      "压缩生产环境包",
      "禁用事件处理函数",
      "双重调用渲染与副作用，以暴露不安全的模式"
    ],
    "correctIndex": 3,
    "explanation": "Strict Mode 在开发环境中故意运行额外检查，以暴露不纯渲染和缺失的副作用清理。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "关于 portal，以下哪项正确？",
    "options": [
      "它在保持 React 树的同时，将子元素渲染到不同的 DOM 节点",
      "它改变 React 树的层级",
      "它仅在类组件中工作",
      "它无法接收事件"
    ],
    "correctIndex": 0,
    "explanation": "createPortal 将 DOM 子元素放置在别处，但 React 事件与 context 仍沿组件树传递。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "哪些组件可充当错误边界？",
    "options": [
      "任何使用 useState 的函数组件",
      "仅被 Suspense 包装的组件",
      "带有 getDerivedStateFromError 或 componentDidCatch 的类组件",
      "仅根组件"
    ],
    "correctIndex": 2,
    "explanation": "错误边界是类组件，可捕获其子树中的渲染错误并显示备用 UI。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Suspense 允许组件做什么？",
    "options": [
      "捕获所有运行时错误",
      "在子组件等待某事时显示备用内容",
      "记忆化昂贵的函数",
      "渲染到 portal 中"
    ],
    "correctIndex": 1,
    "explanation": "当后代组件在数据获取或懒加载期间挂起时，Suspense 显示备用内容。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "哪一对通常用于对组件进行代码拆分？",
    "options": [
      "memo 与 useMemo",
      "useRef 与 createPortal",
      "useState 与 useEffect",
      "React.lazy 与 Suspense"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy 动态加载组件，Suspense 在该模块加载期间提供备用内容。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Context 解决了什么问题？",
    "options": [
      "无需逐层传递 props 即可深入传递数据",
      "使 state 不可变",
      "将 CSS 与组件打包在一起",
      "更快地渲染列表"
    ],
    "correctIndex": 0,
    "explanation": "Context 使 Provider 能够提供值，由深层嵌套的消费者无需 prop 逐层传递即可读取。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "props"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "以下哪项是 ref 的有效用途？",
    "options": [
      "在每次变化时触发渲染",
      "在所有情况下都替代 state 存储表单值",
      "不重新渲染地保存先前的值",
      "创建新组件"
    ],
    "correctIndex": 2,
    "explanation": "ref 可保存定时器或先前值等可变值，这些值不应导致重新渲染。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "当两个兄弟组件需要相同的值时，state 应放在哪里？",
    "options": [
      "在每个兄弟组件中独立存放",
      "在它们最近的共同父组件中",
      "在全局 CSS 变量中",
      "在附加到文档的 ref 中"
    ],
    "correctIndex": 1,
    "explanation": "将 state 提升到最近的共同父组件，使两个子组件都能读取该值，并通过 props 接收 setter。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "对于受控文本输入框，当用户输入时什么应该改变？",
    "options": [
      "仅 DOM，不更新 state",
      "defaultValue 属性",
      "输入框的 key",
      "保存值的 state，通过 onChange 处理函数"
    ],
    "correctIndex": 3,
    "explanation": "onChange 处理函数将新文本存入 state，该 state 再回流到 value prop。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "为什么必须替换 state 对象而不是修改它？",
    "options": [
      "React 通过引用比较来检测变化",
      "修改在所有情况下都更慢",
      "对象不能存入 state",
      "React 默认冻结所有 state"
    ],
    "correctIndex": 0,
    "explanation": "React 使用引用比较，因此修改现有对象可能不会安排重新渲染；应改为创建一个新对象。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "React.memo(Component) 做什么？",
    "options": [
      "使组件永远不重新渲染",
      "将其转换为类组件",
      "当 props 浅相等时跳过重新渲染",
      "自动缓存副作用"
    ],
    "correctIndex": 2,
    "explanation": "React.memo 比较传入的 props，当它们与上次渲染浅相等时跳过渲染。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "以下哪项关于 Server Components 的说法准确？",
    "options": [
      "它们仅在浏览器中运行",
      "它们在服务器上渲染，且代码可不进入客户端包",
      "它们需要类组件",
      "它们不能使用 props"
    ],
    "correctIndex": 1,
    "explanation": "Server Components 在服务器上执行，因此其代码与依赖无需发送到浏览器。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "哪个 React DOM 服务器 API 将组件树渲染为字符串？",
    "options": [
      "createRoot",
      "hydrateRoot",
      "createPortal",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString 在服务器上由 React 树生成 HTML，用于初始页面交付。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "hydrateRoot 做什么？",
    "options": [
      "将 React 附加到已有的服务器渲染 HTML 并使其可交互",
      "删除服务器 HTML 并从头渲染",
      "将 JSX 编译为 JavaScript",
      "创建 CSS 样式表"
    ],
    "correctIndex": 0,
    "explanation": "水合会复用服务器 HTML，并在浏览器中为其附加事件处理函数与 state。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "在 React 项目中 Vite 通常用于什么？",
    "options": [
      "React 状态容器",
      "仅 CSS 预处理器",
      "带热模块替换的快速开发服务器",
      "数据库驱动"
    ],
    "correctIndex": 2,
    "explanation": "Vite 提供带热模块替换的快速开发服务器，并对生产构建进行打包。",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "React Developer Tools 可检查什么？",
    "options": [
      "仅网络请求",
      "组件树、props、state 与 Hook 值",
      "仅 CSS 样式",
      "仅构建输出"
    ],
    "correctIndex": 1,
    "explanation": "React DevTools 扩展显示组件层级，并允许你检查 props、state 与 Hook 值。",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "为什么在测试 React 组件时使用 act()？",
    "options": [
      "为每个测试创建一个新 React 根",
      "禁用副作用",
      "渲染服务器 HTML",
      "在断言前刷新待处理的 React 更新"
    ],
    "correctIndex": 3,
    "explanation": "act 确保 React 已处理更新与副作用，使断言能观察到已提交的 UI。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "哪项能力与并发渲染相关？",
    "options": [
      "根据优先级暂停与恢复渲染工作",
      "在无任何 state 的情况下渲染",
      "消除对 key 的需要",
      "仅同步的 DOM 更新"
    ],
    "correctIndex": 0,
    "explanation": "并发 React 可中断渲染工作、优先处理紧急更新，并在稍后恢复，而不会阻塞输入。",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "rendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "对 React 组件渲染函数有何期望？",
    "options": [
      "它应始终修改全局变量",
      "它应直接写入 DOM",
      "它应是纯的：相同的 props 与 state 产生相同的输出",
      "它应无条件调用 setState"
    ],
    "correctIndex": 2,
    "explanation": "纯性使 React 能随时安全地重新渲染组件，而不改变可观察行为。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "哪个属性为 React 元素设置 CSS 类名？",
    "options": [
      "class",
      "className",
      "cssClass",
      "style"
    ],
    "correctIndex": 1,
    "explanation": "JSX 使用 className，React 将其映射为 DOM 中的 class 属性。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "在 React 17 及之后，合成事件池化是否仍在使用？",
    "options": [
      "是，事件始终被池化",
      "仅用于键盘事件",
      "仅用于生产构建",
      "否，事件池化已被移除"
    ],
    "correctIndex": 3,
    "explanation": "事件池化在 React 17 中被移除，因此处理函数返回后事件属性不再被置空。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "为什么使用函数式更新形式 setCount(c => c + 1)？",
    "options": [
      "它基于最新 state 计算下一个值，避免过时闭包",
      "每次 state 更新都必须使用它",
      "它跳过重新渲染",
      "它将 state 重置为零"
    ],
    "correctIndex": 0,
    "explanation": "React 将最近的排队 state 传给更新函数，因此多个更新可以正确组合。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "useState"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "useEffect 返回的清理函数的目的是什么？",
    "options": [
      "在每次渲染前运行",
      "重置所有组件 state",
      "在依赖变化或卸载时撤销订阅或定时器",
      "阻止副作用运行"
    ],
    "correctIndex": 2,
    "explanation": "清理在副作用重新运行前及卸载时运行，以释放订阅与定时器等资源。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "该组件渲染了什么元素？\n\n```\nfunction Badge() {\n  return <strong className=\"tag\">Ready</strong>;\n}\n```",
    "options": [
      "带有 class \"tag\" 且内容为 Ready 的 <strong> 元素",
      "包含字符串 className 的 <div>",
      "什么都不渲染，因为 className 无效",
      "带有 style 属性的 <strong> 元素"
    ],
    "correctIndex": 0,
    "explanation": "React 将 className 映射为 DOM 的 class 属性，因此生成带有 class tag 与文本 Ready 的 strong 元素。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "该组件渲染什么？\n\n```\nfunction Sum() {\n  return <p>{2 + 3}</p>;\n}\n```",
    "options": [
      "<p>2 + 3</p>",
      "<p>23</p>",
      "<p>5</p>",
      "错误，因为 JSX 中不允许表达式"
    ],
    "correctIndex": 2,
    "explanation": "JSX 大括号内的表达式按 JavaScript 求值，因此 2 + 3 渲染为 5。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "<Greeting name=\"Ada\" /> 与以下组件一起时显示什么？\n\n```\nfunction Greeting(props) {\n  return <h1>Hello, {props.name}</h1>;\n}\n```",
    "options": [
      "Hello, props.name",
      "Hello, Ada",
      "Hello, undefined",
      "错误"
    ],
    "correctIndex": 1,
    "explanation": "name 属性成为 props.name，并被插入标题中，显示为 Ada。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "该组件最初渲染的文本是什么？\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(10);\n  return <span>{count}</span>;\n}\n```",
    "options": [
      "0",
      "undefined",
      "错误，因为 useState 需要对象",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "useState 接受任意值作为初始 state，因此第一次渲染显示 10。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "state"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "点击按钮一次后显示什么？\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
    "options": [
      "1",
      "0",
      "2",
      "什么都不显示"
    ],
    "correctIndex": 0,
    "explanation": "点击处理函数排队一次从 0 到 1 的 state 更新，下一次渲染显示新值。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "useState"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "当 show 为 false 时渲染什么？\n\n```\nfunction Note({ show }) {\n  return <div>{show && <p>Visible</p>}</div>;\n}\n```",
    "options": [
      "包含 Visible 的 <p>",
      "单词 false",
      "空的 <div>",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "false && 表达式解析为 false，React 会忽略它，因此 DOM 中剩下一个空 div。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "当 loggedIn 为 true 时产生什么输出？\n\n```\nfunction Status({ loggedIn }) {\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\n}\n```",
    "options": [
      "<p>Out</p>",
      "<p>In</p>",
      "<p>true</p>",
      "什么都不显示"
    ],
    "correctIndex": 1,
    "explanation": "三元条件为 true，因此第一个分支字符串 In 被渲染到段落内。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "列表中显示什么文本？\n\n```\nfunction List() {\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\n}\n```",
    "options": [
      "仅 a",
      "字符串 a 与 b 直接相连、无元素",
      "错误，因为 key 必须是数字",
      "作为独立列表项的 a 与 b"
    ],
    "correctIndex": 3,
    "explanation": "map 返回两个带不同字符串 key 的 li 元素，因此列表将 a 与 b 显示为独立项。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "用户向空输入框键入 \"Z\" 后，value 中存储了什么？\n\n```\nfunction Field() {\n  const [value, setValue] = useState(\"\");\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\n}\n```",
    "options": [
      "\"Z\"",
      "\"\"",
      "undefined",
      "\"z\""
    ],
    "correctIndex": 0,
    "explanation": "onChange 读取 e.target.value 并存入 state，因此受控输入框保存了键入的精确字符 Z。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "<Panel><b>Hi</b></Panel> 在此 Panel 下渲染什么？\n\n```\nfunction Panel({ children }) {\n  return <section>{children}</section>;\n}\n```",
    "options": [
      "section 内字面文本 <b>Hi</b>",
      "仅 Hi，无标记",
      "<section><b>Hi</b></section>",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "嵌套 JSX 以 children 形式到达并被插入 section 中，从而保留加粗元素。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "该组件添加了多少个额外包装 DOM 元素？\n\n```\nfunction Pair() {\n  return <><dt>A</dt><dd>1</dd></>;\n}\n```",
    "options": [
      "一个 div",
      "没有",
      "DOM 中一个 Fragment 元素",
      "两个"
    ],
    "correctIndex": 1,
    "explanation": "Fragment 允许返回多个子元素，而不创建任何额外 DOM 节点。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "<Wrap><a /><b /></Wrap> 时该 Wrap 显示什么？\n\n```\nimport { Children } from \"react\";\nfunction Wrap(props) {\n  return <div>{Children.count(props.children)}</div>;\n}\n```",
    "options": [
      "1",
      "3",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Children.count 计算传入 Wrap 的两个嵌套 JSX 子元素，因此 div 显示 2。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "点击一次后显示的计数是多少？\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\n  return <button onClick={go}>{n}</button>;\n}\n```",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "两个更新函数都接收最新排队值，因此计数增加两次到 2。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "日志行何时输出？\n\n```\nfunction App() {\n  useEffect(() => { console.log(\"effect\"); }, []);\n  return <p>App</p>;\n}\n```",
    "options": [
      "在段落提交前渲染过程中",
      "仅在卸载时",
      "段落提交到 DOM 之后",
      "不输出日志"
    ],
    "correctIndex": 2,
    "explanation": "useEffect 在提交后运行，因此记录消息时段落已在 DOM 中。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "点击按钮时显示的计数会发生什么？\n\n```\nfunction C() {\n  const r = useRef(0);\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\n}\n```",
    "options": [
      "每次点击递增",
      "保持为 0，因为未触发重新渲染",
      "变为 undefined",
      "抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "写入 ref.current 不会安排渲染，因此尽管 ref 已变化，显示值仍为 0。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "跨重新渲染 compute 被调用的频率如何？\n\n```\nfunction C({ a }) {\n  const v = useMemo(() => compute(a), [a]);\n  return <p>{v}</p>;\n}\n```",
    "options": [
      "每次渲染",
      "从不",
      "每次事件",
      "仅当 a 变化时"
    ],
    "correctIndex": 3,
    "explanation": "useMemo 在某个依赖变化前复用缓存结果，因此 compute 仅当 a 不同时运行。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "当 x 未变化时，什么保持引用稳定？\n\n```\nfunction C({ x }) {\n  const fn = useCallback(() => doThing(x), [x]);\n  return <button onClick={fn}>Go</button>;\n}\n```",
    "options": [
      "fn 函数对象",
      "doThing 返回的值",
      "x 变量",
      "整个组件"
    ],
    "correctIndex": 0,
    "explanation": "当其依赖保持相等时，useCallback 在两次渲染之间保留相同的函数对象。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "一次 dispatch 后 state 是什么？\n\n```\nfunction reducer(s, a) {\n  return a === \"inc\" ? s + 1 : s;\n}\nfunction C() {\n  const [state, dispatch] = useReducer(reducer, 0);\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\n}\n```",
    "options": [
      "0",
      "\"inc\"",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "reducer 接收当前 state 与 action，对于 inc action 返回 1。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "没有 Provider 时 Child 显示什么？\n\n```\nconst Ctx = createContext(\"light\");\nfunction Child() {\n  const theme = useContext(Ctx);\n  return <p>{theme}</p>;\n}\n```",
    "options": [
      "Ctx",
      "\"light\"",
      "undefined",
      "错误"
    ],
    "correctIndex": 1,
    "explanation": "当组件上方没有匹配的 Provider 时，useContext 返回 context 的默认值。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "该自定义 Hook 最初返回什么？\n\n```\nfunction useToggle() {\n  const [on, setOn] = useState(false);\n  return [on, () => setOn(v => !v)];\n}\n```",
    "options": [
      "true 与切换函数",
      "undefined",
      "DOM 节点",
      "false 与切换函数"
    ],
    "correctIndex": 3,
    "explanation": "初始 state 为 false，数组第二个元素是翻转该布尔值的函数。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "React 对该列表发出什么警告？\n\n```\nitems.map((x) => <li key=\"same\">{x}</li>)\n```",
    "options": [
      "重复 key 警告",
      "无警告",
      "缺失 key 警告",
      "prop 类型警告"
    ],
    "correctIndex": 0,
    "explanation": "每项的 key 都相同，而 React 警告 key 在兄弟元素之间必须唯一。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "提交该表单后会发生什么？\n\n```\nfunction F() {\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\n}\n```",
    "options": [
      "页面重新加载",
      "抛出错误",
      "默认提交被取消，不发生导航",
      "按钮被禁用"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault 阻止浏览器的默认表单提交，因此页面不会重新加载。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "点击按钮一次时记录了什么？\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\n}\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "处理函数闭包捕获当前渲染值 0，而 state 更新仅在下次渲染时可见。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "该更新后 user.name 是什么？\n\n```\n// user starts as { name: \"Ada\", age: 30 }\nsetUser({ ...user, name: \"Grace\" });\n```",
    "options": [
      "\"Ada\"",
      "undefined",
      "30",
      "\"Grace\""
    ],
    "correctIndex": 3,
    "explanation": "展开旧对象会复制 age 字段，后面的 name 属性将 Ada 覆盖为 Grace。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "渲染了多少个列表项？\n\n```\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)\n```",
    "options": [
      "2",
      "4",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "filter 保留偶数 2 与 4，因此 map 生成两个列表项。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "渲染输出是什么？\n\n```\nfunction Inner() { return <em>inner</em>; }\nfunction Outer() { return <div><Inner /></div>; }\n```",
    "options": [
      "<div>&lt;Inner /&gt;</div>",
      "仅 inner",
      "<div><em>inner</em></div>",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "作为 JSX 使用的组件会被调用，其返回的元素被置于 div 内部。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "jsx"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "该 JSX 产生什么 DOM 属性？\n\n```\n<div className=\"box\" />\n```",
    "options": [
      "className=\"box\"",
      "class=\"box\"",
      "style=\"box\"",
      "无属性"
    ],
    "correctIndex": 1,
    "explanation": "React 将 JSX 的 className prop 转换为标准 DOM class 属性。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "应用了什么内联样式？\n\n```\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>\n```",
    "options": [
      "color: red; font-size: 14",
      "color: red; fontSize: 14",
      "错误",
      "color: red; font-size: 14px"
    ],
    "correctIndex": 3,
    "explanation": "样式键使用驼峰命名，数字值被视为像素，从而生成 font-size: 14px。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "按钮被禁用了吗？\n\n```\n<button disabled={false}>Save</button>\n```",
    "options": [
      "否",
      "是",
      "抛出错误",
      "仅取决于浏览器"
    ],
    "correctIndex": 0,
    "explanation": "React 会省略值为 false 的布尔属性，因此按钮保持启用。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "events"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "DOM 中出现什么？\n\n```\nfunction Nothing() {\n  return null;\n}\n```",
    "options": [
      "空 div",
      "单词 null",
      "什么都没有",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "返回 null 告诉 React 该组件不渲染任何可见输出。",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "该列表项中 key 的目的是什么？\n\n```\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)\n```",
    "options": [
      "它创建 DOM 包装元素",
      "它为兄弟组提供稳定标识",
      "它为该组设置样式",
      "它对列表排序"
    ],
    "correctIndex": 1,
    "explanation": "短语法 Fragment 不能接受 key，因此显式 Fragment 形式为每一组提供标识。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "首次渲染时初始化函数被调用多少次？\n\n```\nconst [value, setValue] = useState(() => expensive());\n```",
    "options": [
      "两次",
      "每次渲染",
      "从不",
      "一次"
    ],
    "correctIndex": 3,
    "explanation": "React 仅在创建 state 时调用惰性初始化函数，避免重复的昂贵工作。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "返回的函数做什么？\n\n```\nfunction C() {\n  useEffect(() => {\n    const id = setInterval(tick, 1000);\n    return () => clearInterval(id);\n  }, []);\n  return null;\n}\n```",
    "options": [
      "在卸载时清除定时器",
      "在每次渲染前运行",
      "在卸载时启动新定时器",
      "抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "清理函数在组件卸载时取消该定时器，防止残留定时器。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "挂载后 inputRef.current 引用什么？\n\n```\nfunction F() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}\n```",
    "options": [
      "无 DOM 访问的普通对象",
      "组件实例",
      "DOM input 元素",
      "永远为 null"
    ],
    "correctIndex": 2,
    "explanation": "作为 ref prop 传递的 ref 在挂载后会被填入底层 DOM 元素。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "父组件必须提供什么，子组件才能更新共享 state？\n\n```\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}\n```",
    "options": [
      "仅 value",
      "作为 prop 的回调 setter",
      "指向父 DOM 的 ref",
      "什么都不需要，子组件可直接修改 state"
    ],
    "correctIndex": 1,
    "explanation": "将 setter 作为 prop 向下传递，使子组件可请求更新，而父组件仍是 state 的拥有者。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "该输入框会发生什么？\n\n```\n<input value=\"fixed\" />\n```",
    "options": [
      "可自由编辑",
      "抛出错误",
      "渲染为空输入框",
      "在 React 中只读，并就缺少 onChange 发出警告"
    ],
    "correctIndex": 3,
    "explanation": "没有 onChange 的 value prop 会产生只读字段，并触发 React 关于缺少变更处理函数的警告。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "记忆化子组件何时跳过重新渲染？\n\n```\nconst MemoChild = memo(Child);\n<MemoChild name=\"Ada\" />\n```",
    "options": [
      "当其 props 与上次渲染浅相等时",
      "当父组件以新 props 重新渲染时",
      "当其内部 state 变化时",
      "从不"
    ],
    "correctIndex": 0,
    "explanation": "React.memo 浅比较 props，并在匹配时复用上次渲染结果。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "模态内容被放置在哪里？\n\n```\nfunction Modal() {\n  return createPortal(<div>Hi</div>, document.body);\n}\n```",
    "options": [
      "其 React 父 DOM 节点内部",
      "在被点击之前哪都不在",
      "DOM 中的 document.body",
      "新窗口中"
    ],
    "correctIndex": 2,
    "explanation": "portal 将 JSX 插入 document.body，同时保持事件与 context 与 React 树相关联。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "在开发环境 Strict Mode 中，该副作用在挂载时运行多少次？\n\n```\n<StrictMode><App /></StrictMode>\n// App calls useEffect(() => { ping(); }, [])\n```",
    "options": [
      "一次",
      "两次",
      "三次",
      "零次"
    ],
    "correctIndex": 1,
    "explanation": "Strict Mode 在开发环境中会重新挂载组件一次，因此 setup 与 cleanup 额外运行一次。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "该点击处理函数发生多少次重新渲染？\n\n```\nfunction C() {\n  const [a, setA] = useState(0);\n  const [b, setB] = useState(0);\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\n}\n```",
    "options": [
      "两次，每个 setter 一次",
      "零次",
      "四次",
      "一次，因为更新被批处理"
    ],
    "correctIndex": 3,
    "explanation": "React 18 将事件中的两个更新批处理为一次渲染过程。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "以下哪项适用于 useId 返回的值？\n\n```\nfunction F() {\n  const id = useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```",
    "options": [
      "它们在服务器与客户端之间稳定且唯一",
      "它们每次渲染都随机",
      "它们是数字索引",
      "它们对所有组件都相同"
    ],
    "correctIndex": 0,
    "explanation": "useId 生成确定性唯一标识符，在水合期间与整棵树中保持一致。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "向输入框键入 \"x\" 后记录了什么？\n\n```\n<input onChange={(e) => console.log(e.target.value)} />\n```",
    "options": [
      "\"\"",
      "input 元素",
      "\"x\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "变更事件的目标是 input 元素，其当时值是键入的字符 x。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "顺序变化时哪一行保留其 DOM 节点？\n\n```\nitems.map(item => <Row key={item.id} data={item} />)\n```",
    "options": [
      "索引最小的那一行",
      "其 key 与上次渲染匹配的那一行",
      "始终最后一行",
      "都不保留"
    ],
    "correctIndex": 1,
    "explanation": "React 按 key 匹配元素，因此相同 key 的行会复用其现有实例与 DOM 节点。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "当 user 为 null 时渲染什么？\n\n```\nfunction Greet({ user }) {\n  return <div>{user ? user.name : null}</div>;\n}\n```",
    "options": [
      "字符串 null",
      "单词 undefined",
      "错误",
      "空 div"
    ],
    "correctIndex": 3,
    "explanation": "React 忽略 null 子节点，因此 div 存在但不含文本。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "该副作用运行的频率如何？\n\n```\nfunction C() {\n  useEffect(() => {\n    console.log(\"mounted\");\n  }, []);\n  return null;\n}\n```",
    "options": [
      "初始挂载后一次",
      "每次渲染后",
      "仅在卸载时",
      "在开发环境中从不"
    ],
    "correctIndex": 0,
    "explanation": "空依赖数组使副作用在挂载后运行一次，启用 Strict Mode 时另有一次仅开发环境的过程。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "为什么改变该 key 会重置组件 state？\n\n```\n<Counter key={userId} />\n```",
    "options": [
      "key 作为 props 传给 Counter",
      "它不会重置 state",
      "React 将新 key 视为新组件实例",
      "key 会全局清除所有 state"
    ],
    "correctIndex": 2,
    "explanation": "变化的 key 使 React 卸载旧实例并挂载全新一个，因此其 state 重新开始。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "该提交处理函数阻止了什么？\n\n```\nfunction F() {\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\n}\n```",
    "options": [
      "save() 调用",
      "浏览器的默认表单提交与页面重新加载",
      "整个点击事件",
      "React 渲染"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault 阻止浏览器的默认导航，而 save 仍在处理函数中运行。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "渲染了什么元素？\n\n```\nfunction F() {\n  const Tag = \"section\";\n  return <Tag className=\"box\">Hi</Tag>;\n}\n```",
    "options": [
      "<Tag> 元素",
      "错误，因为 Tag 必须大写",
      "什么都不渲染",
      "包含 Hi 的 <section class=\"box\">"
    ],
    "correctIndex": 3,
    "explanation": "用作 JSX 标签名的变量选择元素类型，因此渲染带 class box 的 section。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "按钮上 title prop 的值是什么？\n\n```\nfunction F() {\n  const props = { title: \"Save\", disabled: true };\n  return <button {...props}>Go</button>;\n}\n```",
    "options": [
      "\"Save\"",
      "undefined",
      "\"Go\"",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "JSX 展开语法将对象的每个可枚举属性作为 prop 传递，因此 title 为 Save 且按钮被禁用。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "点击一次前后显示什么？\n\n```\nfunction App() {\n  const [n, setN] = useState(1);\n  return (\n    <>\n      <p>{n * 2}</p>\n      <button onClick={() => setN(n + 1)}>Next</button>\n    </>\n  );\n}\n```",
    "options": [
      "点击后 1 然后 2",
      "点击后 4 然后 6",
      "点击后 2 然后 4",
      "在按下按键之前什么都不显示"
    ],
    "correctIndex": 2,
    "explanation": "初始段落显示 1 * 2 = 2，一次点击将 n 变为 1 + 1 = 2，因此段落随后显示 4。",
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
    "question": "当同一组件实例的两次渲染之间传递给 useMemo 的依赖数组未变化时，useMemo 返回什么？",
    "options": [
      "每次渲染都由工厂函数新计算的值",
      "一个 ref 对象，其 current 属性保存缓存值",
      "上次依赖发生变化时缓存的值",
      "直到组件卸载前一直为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "当每个依赖都与上次渲染 Object.is 相等时，useMemo 复用已存储的工厂结果。React 可丢弃该缓存，因此应将其视为性能优化，而非语义保证。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "当 useCallback 的依赖数组在各次渲染之间未变化时，它返回什么？",
    "options": [
      "与上次渲染完全相同的函数引用",
      "每次渲染都创建一个函数体相同的新函数",
      "指示回调函数是否已变化的布尔值",
      "组件 props 的记忆化副本"
    ],
    "correctIndex": 0,
    "explanation": "useCallback 缓存函数标识本身，而非其结果。依赖未变化时 React 返回相同引用，这有助于记忆化子组件跳过重新渲染。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "以下关于传给 useReducer 的 reducer 的说法哪项准确？",
    "options": [
      "它在挂载时调用一次，之后从不调用",
      "它可就地修改 state 对象以提高性能",
      "它以 dispatch 为第一参数、state 为第二参数接收",
      "它接收当前 state 与被分发的 action，并返回下一个 state"
    ],
    "correctIndex": 3,
    "explanation": "reducer 是 (state, action) 的纯函数，产生下一个 state。React 在分发 action 后于渲染期间调用它。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "对于上方没有匹配 Provider 的组件，useContext 返回什么值？",
    "options": [
      "在每种情况下都为 null",
      "传给 createContext 的默认值",
      "无论 context 标识如何，来自最近 Provider 的值",
      "空对象"
    ],
    "correctIndex": 1,
    "explanation": "没有匹配 Provider 时，useContext 读取传给 createContext 的默认值。若未提供默认值，结果为 undefined。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "哪条规则适用于自定义 Hook？",
    "options": [
      "其名称必须以 use 开头，并可无条件调用其他 Hook",
      "它们必须定义在组件函数内部",
      "它们只能从事件处理函数中调用",
      "它们在每个调用它们的组件之间共享同一 state 实例"
    ],
    "correctIndex": 0,
    "explanation": "自定义 Hook 是名称以 use 开头并可调用其他 Hook 的函数。每次调用都有其独立的 state；它们复用的是有状态逻辑，而非 state 本身。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "useId 的设计用途是什么？",
    "options": [
      "为映射的列表项生成稳定 key",
      "生成在服务器与客户端渲染之间一致的唯一 DOM id",
      "为每次 dispatch 调用创建唯一标识符",
      "替代 Fragment 上的 key prop"
    ],
    "correctIndex": 1,
    "explanation": "useId 生成在水合期间稳定的 id，避免无障碍属性不匹配。它不应用于列表 key，列表 key 必须来自你的数据。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "useTransition 如何改变 state 更新？",
    "options": [
      "将更新延迟到组件卸载",
      "禁用本次会话其余所有重新渲染",
      "将更新转换为 ref 修改",
      "将更新标记为非紧急，并暴露 isPending 标志"
    ],
    "correctIndex": 3,
    "explanation": "useTransition 的 startTransition 将更新标记为非紧急，使 React 可为让路于用户输入而中断它们。isPending 告诉你该过渡是否仍在进行中。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "哪个调用点遵守 Hook 规则？",
    "options": [
      "在遍历 props 的循环内调用 Hook",
      "在函数组件顶层调用 Hook",
      "在嵌套 if 块内调用 Hook",
      "在类组件 render 方法内调用 Hook"
    ],
    "correctIndex": 1,
    "explanation": "Hook 必须在函数组件或自定义 Hook 的顶层调用，绝不能位于条件、循环或嵌套函数内。稳定的调用顺序使 React 能将 state 与组件关联。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "渲染阶段与提交阶段相比发生了什么？",
    "options": [
      "渲染写入 DOM，提交调用组件",
      "渲染调用组件构建元素树，提交应用 DOM 变更并运行副作用",
      "渲染仅运行副作用，提交仅计算样式",
      "渲染与提交是同一同步步骤的两个相同名称"
    ],
    "correctIndex": 1,
    "explanation": "渲染调用你的组件，React 在不触碰 DOM 的情况下协调由此生成的元素树。提交阶段随后应用宿主变更并运行布局与被动副作用。",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "fiber"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "React 在协调期间何时保留组件 state？",
    "options": [
      "当相同位置的元素具有相同类型与 key 时",
      "每当组件函数体未变化时",
      "仅当组件没有 props 时",
      "当父组件是类组件时"
    ],
    "correctIndex": 0,
    "explanation": "React 按位置、类型与 key 匹配子元素。匹配成功的元素复用其现有 fiber 与 state；改变类型或 key 会卸载上一个子树。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "React 内部中的 Fiber 是什么？",
    "options": [
      "由 createPortal 创建的 DOM 节点",
      "用于取消待处理过渡的特殊 Hook",
      "调度动画帧的浏览器 API",
      "表示组件实例的工作单元，带有指向子、兄弟与父 fiber 的链接"
    ],
    "correctIndex": 3,
    "explanation": "Fiber 是 React 增量渲染树的节点，每个都保存组件 state、待处理 props 及指向相关 fiber 的指针。这种结构使 React 能暂停与恢复渲染工作。",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "reconciliation"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "React 18 自动批处理哪些更新模式？",
    "options": [
      "仅 React 事件处理函数内部的更新",
      "Promise、定时器、原生处理函数与 React 事件内部的更新",
      "仅提交阶段执行的更新",
      "对 ref 的 current 属性直接进行的更新"
    ],
    "correctIndex": 1,
    "explanation": "React 18 的自动批处理覆盖 Promise、setTimeout、原生事件处理函数与 React 事件中的更新。同一 tick 内的所有更新在一次渲染中共同刷新。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "StrictMode 在开发环境中做什么？",
    "options": [
      "从生产环境包中移除所有副作用",
      "将每个组件转换为服务器组件",
      "双重调用渲染、state 初始化器及副作用 setup 与 cleanup，以暴露不纯代码",
      "自动为列表项添加 key"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode 仅用于开发环境，并故意重新运行渲染与副作用生命周期，使渲染中的副作用或缺失的清理变得可见。它对生产构建没有影响。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "以下关于用 createPortal 创建的 portal 的说法哪项正确？",
    "options": [
      "子元素被插入不同的 DOM 节点，但事件沿 React 树冒泡",
      "子元素被渲染到独立的 React 根，具有隔离的 context",
      "portal 完全绕过 React 协调",
      "portal 内容无法接收点击事件"
    ],
    "correctIndex": 0,
    "explanation": "createPortal 将子元素置于不同的 DOM 容器，同时它们仍是同一 React 树的一部分。因此事件冒泡与 context 沿 React 层级而非 DOM 层级传递。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "错误边界能捕获哪些错误？",
    "options": [
      "事件处理函数中抛出的错误",
      "异步回调中抛出的错误",
      "边界自身抛出的错误",
      "渲染其子组件时抛出的错误"
    ],
    "correctIndex": 3,
    "explanation": "基于类的错误边界通过 getDerivedStateFromError 与 componentDidCatch 捕获后代的渲染、生命周期与构造函数中的错误。它们不捕获事件处理函数或异步错误。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "作为惰性初始化器传给 useState 的函数何时执行？",
    "options": [
      "每次渲染时在 React 比较依赖之前",
      "仅在该 state 初始挂载期间",
      "每当组件接收新 props 时",
      "仅在第一次提交后的 useEffect 内部"
    ],
    "correctIndex": 1,
    "explanation": "React 在挂载时调用惰性初始化函数一次，并将其结果存储为初始 state。后面的渲染忽略该函数，这使昂贵的初始化变得廉价。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "useEffect 清理函数何时运行？",
    "options": [
      "同一提交中紧跟副作用函数体之后",
      "仅当应用关闭时",
      "因依赖变化副作用再次运行前以及卸载时",
      "渲染阶段提交之前"
    ],
    "correctIndex": 2,
    "explanation": "React 在因依赖变化重新运行副作用之前以及组件卸载时运行清理。这使订阅与定时器能被正确释放。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "在渲染期间给 ref.current 赋值有何效果？",
    "options": [
      "它本身不会安排重新渲染",
      "它始终触发立即重新渲染",
      "它重置组件 state",
      "它因 ref 不可变而抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "ref 是渲染数据流之外的可变容器。写入 ref.current 不会通知 React，因此除非另有 state 变化引起渲染，否则 UI 不会更新。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "为什么自定义组件名称在 JSX 中必须以大写字母开头？",
    "options": [
      "JavaScript 禁止小写函数名",
      "小写标签保留给 div 等宿主元素",
      "Hook 工作需要大写名称",
      "React 仅支持大写的 CSS 类名"
    ],
    "correctIndex": 1,
    "explanation": "JSX 将小写标签视为内在宿主元素，将大写开头标签视为作用域内的组件绑定。写 <myComponent /> 会查找名为 myComponent 的 HTML 元素。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "现代 JSX 转换将 JSX 编译成什么？",
    "options": [
      "用 innerHTML 插入的原始 HTML 字符串",
      "调用 jsx 或 jsxs 运行时函数产生 React 元素",
      "存储在组件 state 中的 JSON 描述",
      "CSS-in-JS 样式对象"
    ],
    "correctIndex": 1,
    "explanation": "使用自动运行时，JSX 会变成来自 react/jsx-runtime 的 jsx 或 jsxs 调用。结果是描述要渲染的宿主或组件的普通 React 元素对象。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "rendering"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "以下关于 props 的说法哪项准确？",
    "options": [
      "子组件可修改其 props 以更新父组件",
      "props 存储在 ref 中并在所有渲染之间保留",
      "props 是从父组件传给子组件的只读快照",
      "props 仅在类组件中可用"
    ],
    "correctIndex": 2,
    "explanation": "props 是组件的输入，必须视为不可变。当父组件需要改变它们时，它会以新值重新渲染，子组件接收更新后的快照。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "在 React 合成事件上调用 preventDefault 做什么？",
    "options": [
      "阻止浏览器默认行为，如表单提交",
      "阻止事件到达父组件",
      "卸载处理该事件的组件",
      "取消该处理函数中排队的所有 state 更新"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault 抑制浏览器默认行为，例如表单提交时的导航。要阻止沿 React 树传播，应改用 stopPropagation。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "当 count 为 0 时，{count && <p>ready</p>} 渲染什么？",
    "options": [
      "什么都不渲染，因为 0 是假值",
      "文本 ready",
      "仅开发环境中的字符串 0",
      "数字 0"
    ],
    "correctIndex": 3,
    "explanation": "&& 运算符返回假值左操作数本身，React 会渲染数字 0。应使用 count > 0 && ... 以避免意外渲染零。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "当列表项可重排时，为什么数组索引是不好的 key？",
    "options": [
      "索引始终是字符串，而 React 要求数字",
      "key 绑定在位置上，因此 React 复用错误的组件 state",
      "React 在运行时拒绝数字 key",
      "索引仅在服务器组件中允许"
    ],
    "correctIndex": 1,
    "explanation": "key 在各次渲染之间标识项。顺序变化时，索引 key 指向不同的项，因此 React 可能保留属于旧项的 state，或不必要地重新挂载节点。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "哪个输入框是受控组件？",
    "options": [
      "带有 defaultValue 且没有 onChange 处理函数的输入框",
      "提交时从 ref 读取值的输入框",
      "其 value prop 由 state 驱动并在 onChange 中更新的输入框",
      "在服务器组件中渲染的输入框"
    ],
    "correctIndex": 2,
    "explanation": "受控输入框从 React state 取当前值，并通过 onChange 更新该 state。React 始终拥有该值。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "children prop 提供什么？",
    "options": [
      "嵌套在组件开始与结束标签之间的 JSX",
      "组件使用的所有 Hook 列表",
      "DevTools 中的组件显示名称",
      "指向父 DOM 节点的引用"
    ],
    "correctIndex": 0,
    "explanation": "children 是包含父组件传入的嵌套 JSX 的特殊 prop。它使组件无需为每段内容显式命名即可进行组合。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Fragment 支持哪个属性？",
    "options": [
      "className",
      "style",
      "id",
      "key"
    ],
    "correctIndex": 3,
    "explanation": "Fragment 在不产生 DOM 节点的情况下组合子元素，因此只有 key 有意义，例如渲染 Fragment 列表时。DOM 属性必须放在内部真实元素上。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "React.Children.toArray 对返回的子元素做了什么？",
    "options": [
      "按文本内容字母排序子元素",
      "展平子元素，并为每个子元素分配稳定的前缀 key",
      "将每个子元素转换为普通字符串",
      "移除所有 null 子元素并保持原始 key 不变"
    ],
    "correctIndex": 1,
    "explanation": "Children.toArray 展平嵌套数组，并为每个顶层子元素分配 key，使它们在移动时保持稳定。它还会丢弃 null 与 undefined 项。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Hook 为什么依赖调用顺序？",
    "options": [
      "因为 React 按 Hook 的函数名存储 Hook state",
      "因为 React 在 fiber 中按位置的链表存储 Hook state",
      "因为 JavaScript 不允许嵌套函数",
      "因为 Hook 仅在类 render 方法中有效"
    ],
    "correctIndex": 1,
    "explanation": "React 按渲染期间 Hook 的调用顺序跟踪 Hook state。改变该顺序会使后面的 Hook 读取另一个 Hook 的 state 槽，因此调用点必须是无条件的。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "React.memo 如何决定跳过重新渲染？",
    "options": [
      "它以浅相等比较 props",
      "它以深相等比较渲染的 DOM",
      "它仅跳过不使用 state 的组件",
      "它永远缓存组件返回值"
    ],
    "correctIndex": 0,
    "explanation": "React.memo 包装组件，当新 props 与旧 props 浅相等时退出渲染。可将自定义比较函数作为第二个参数传入。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "useContext 消费者何时重新渲染？",
    "options": [
      "每当应用中任何组件重新渲染时",
      "仅当 Provider 卸载时",
      "当 Provider 值按 Object.is 比较发生变化时",
      "从不，因为 context 值是静态的"
    ],
    "correctIndex": 2,
    "explanation": "当 Provider 值按 Object.is 改变标识时，React 重新渲染消费者。因此每次父渲染都传入新创建的对象作为 value 会使它们每次都重新渲染。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
    {
    "id": 132,
    "type": "theoretical",
    "question": "子组件从 userId prop 初始化本地 state，当 userId 变化时必须丢弃旧 state 并重新初始化。哪种做法无需在 effect 中将 props 复制到 state 即可重置 state？",
    "options": [
      "每当 userId 变化时，用 useEffect 将 prop 复制到 state",
      "以 key={userId} 渲染子组件，使 React 为新的 userId 挂载新实例",
      "在渲染期间修改 prop 以存储新值",
      "在渲染期间读取并递增 ref，以跟踪新的 userId"
    ],
    "correctIndex": 1,
    "explanation": "改变 key 会卸载旧实例并挂载新实例，因此 useState 初始化函数会为新的 userId 再次运行。这避免了复制 prop 并用过期 state 渲染一次的 effect。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "state",
      "rendering"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "哪种 state 更新是不可变的？",
    "options": [
      "state.items.push(newItem); setState(state)",
      "setState({ ...state, items: state.items })",
      "setState({ ...state, items: [...state.items, newItem] })",
      "state.count++"
    ],
    "correctIndex": 2,
    "explanation": "不可变更新会为被改变的对象或数组创建新副本。React 依赖新引用来检测 state 更新的发生。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "当子组件挂起时，Suspense 显示什么？",
    "options": [
      "Promise 解析前一直空白页",
      "错误边界备用内容",
      "先前已提交的 UI，无任何指示",
      "直到子组件可渲染为止的 fallback prop 内容"
    ],
    "correctIndex": 3,
    "explanation": "当后代读取尚不可用的 thenable 时，Suspense 显示其 fallback。资源解析后，React 渲染子内容并隐藏 fallback。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "React.lazy 对其动态导入有何要求？",
    "options": [
      "带有名为 Component 的命名导出的模块",
      "导出默认组件的模块",
      "导出 JSON 对象的模块",
      "没有任何导出的模块"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy 接受一个返回 Promise 的函数，该 Promise 解析为带默认导出的模块。导出的值必须是 React 组件。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "哪个 API 在 React Server Component 中不可用？",
    "options": [
      "async await",
      "fetch",
      "useState",
      "JSX 组合"
    ],
    "correctIndex": 2,
    "explanation": "Server Components 仅在服务器上运行，无法使用 useState 与 useEffect 等交互 state 或副作用。它们可以是 async，并可直接获取数据。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "哪个 React DOM 服务器函数为初始渲染产生 HTML 字符串？",
    "options": [
      "hydrateRoot",
      "createRoot",
      "flushSync",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString 在服务器上将 React 树渲染为 HTML 字符串。副作用在服务器渲染期间不运行，因此渲染时不得使用仅浏览器 API。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
    {
    "id": 138,
    "type": "theoretical",
    "question": "你向 hydrateRoot 传入 onRecoverableError 回调。对于服务端渲染的标记，它何时会被调用？",
    "options": [
      "仅当组件在初始服务端渲染期间抛出错误时",
      "每次成功注水（hydration）时，用于报告耗时",
      "当 React 遇到可恢复的注水错误时，例如标记与服务端 HTML 不匹配",
      "当用户离开页面时"
    ],
    "correctIndex": 2,
    "explanation": "onRecoverableError 接收 React 在注水期间可以恢复的错误，例如文本或标记与服务端 HTML 不一致。随后 React 对受影响的内容回退到客户端渲染，并通过回调报告该错误。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Vite 为 React 开发提供了什么功能？",
    "options": [
      "自动错误边界",
      "虚拟 DOM 替代品",
      "内置 GraphQL 服务器",
      "带热模块替换与快速刷新的快速开发服务器"
    ],
    "correctIndex": 3,
    "explanation": "Vite 在开发期间原生提供模块服务，并集成 React Fast Refresh，使组件编辑无需整页重新加载即可出现。生产构建使用 Rollup 打包。",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
    {
    "id": 140,
    "type": "theoretical",
    "question": "你在 React DevTools Profiler 中录制一次交互，某个组件在 flame graph 中显示为长条。Profiler 能告诉你这次提交的什么信息？",
    "options": [
      "提交耗时以及期间渲染了哪些组件，同时 Highlight updates 会闪烁刚更新的组件",
      "仅服务器发送的最终 HTML",
      "哪些 CSS 规则导致浏览器重绘",
      "交互期间运行了哪些数据库查询"
    ],
    "correctIndex": 0,
    "explanation": "Profiler 的 flame graph 显示每个组件在记录下来的提交中的渲染耗时，Highlight updates 则闪烁已渲染的组件。这有助于找出组件为何重新渲染以及成本是多少。",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "哪个工具函数确保在测试断言前刷新 React 更新？",
    "options": [
      "ErrorBoundary",
      "act",
      "Suspense",
      "React.memo"
    ],
    "correctIndex": 1,
    "explanation": "act 辅助函数包装渲染与交互代码，使 React 在测试继续前刷新 state 更新与副作用。它可避免关于 act 之外更新的警告。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "startTransition 与普通 state 更新有何不同？",
    "options": [
      "它将更新标记为非紧急，使 React 可中断它",
      "它在事件处理函数内同步运行该更新",
      "它将新 state 存储在 ref 而非 state 中",
      "它仅在类组件中工作"
    ],
    "correctIndex": 0,
    "explanation": "startTransition 包装一次更新并将其标记为非紧急，使 React 能保持界面响应。输入等紧急更新可中断进行中的过渡。",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "什么是回调 ref？",
    "options": [
      "用 useRef 创建、存储 DOM 节点的 ref",
      "取消待处理副作用的 Hook",
      "附加到 portal 的事件处理函数",
      "作为 ref 传递的函数，React 在挂载时以元素调用它、卸载时以 null 调用它"
    ],
    "correctIndex": 3,
    "explanation": "回调 ref 是 React 在附加时以 DOM 元素调用、在分离时以 null 调用的函数。它使代码可在节点挂载与卸载时直接运行。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "哪一对 props 使文本输入框成为受控组件？",
    "options": [
      "defaultValue 与 onBlur",
      "value 与 onChange",
      "ref 与 onFocus",
      "children 与 onClick"
    ],
    "correctIndex": 1,
    "explanation": "受控输入框通过 value prop 接收当前值，并通过 onChange 报告变化。React state 成为该字段的单一事实来源。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "当某位置的元素类型从 div 变为 span 时会发生什么？",
    "options": [
      "div 被样式化为 span 并保留 state",
      "元素自动移入 portal",
      "React 卸载旧子树，其 state 丢失",
      "React 抛出协调错误"
    ],
    "correctIndex": 2,
    "explanation": "不同的元素类型意味着旧 fiber 树无法复用，因此 React 拆除上一个子树并构建新树。内部保存的任何 state 都被丢弃。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "React 18 事件处理函数内两次 setState 调用导致多少次渲染？",
    "options": [
      "一次渲染，应用两个更新",
      "两次独立渲染",
      "在下次事件前零次渲染",
      "十次渲染"
    ],
    "correctIndex": 0,
    "explanation": "React 18 会批处理同一事件中发生的所有 state 更新，即使跨多个组件。它们在一次渲染过程中共同处理。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "渲染函数在开发环境中为何可能被调用两次？",
    "options": [
      "因为 StrictMode 故意检查不纯渲染",
      "因为 React 仅在生产环境缓存 props",
      "因为每个组件都被渲染两次以测量性能",
      "因为列表缺少 key"
    ],
    "correctIndex": 0,
    "explanation": "StrictMode 在开发环境中重新调用渲染函数，以暴露副作用与非确定性输出。这种双重调用不会发生在生产构建中。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "哪个 lint 插件在构建时强制执行 Hook 规则？",
    "options": [
      "eslint-plugin-react-hooks",
      "仅 eslint-plugin-jsx-a11y",
      "仅 TypeScript 编译器",
      "Vite plugin-react-snapshot"
    ],
    "correctIndex": 0,
    "explanation": "eslint-plugin-react-hooks 提供 rules-of-hooks 与 exhaustive-deps 检查。它在开发期间捕获条件 Hook 调用与缺失的副作用依赖。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "useMemo 是否保证缓存永不被丢弃？",
    "options": [
      "是，React 承诺该值恰好计算一次",
      "是，但仅在 StrictMode 内",
      "否，React 可丢弃缓存值并重新计算",
      "否，因为 useMemo 每次渲染都重新计算"
    ],
    "correctIndex": 2,
    "explanation": "React 文档将 useMemo 描述为性能优化，而非保证。React 可选择遗忘缓存值，例如内存压力或屏幕外工作之后。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "useCallback 何时最有用？",
    "options": [
      "当向比较 props 的记忆化子组件传递稳定回调时",
      "当从 DOM 读取值时",
      "当定义组件本地常量时",
      "当渲染 Server Components 时"
    ],
    "correctIndex": 0,
    "explanation": "useCallback 在各次渲染之间保留函数引用，使被 React.memo 包装的子组件可跳过重新渲染。若没有稳定标识，子组件每次都会看到新 prop。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\n从 0 开始，两次点击后显示什么文本？",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "每次点击都会读取当前的 n 并排队更新为 n + 1，因此显示的值从 0 变为 1，然后变为 2。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "```\nfunction r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\n```\n\n点击一次后显示什么数字？",
    "options": [
      "5",
      "6",
      "1",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "reducer 接收状态 5 和 action inc，返回 6。React 使用新的状态重新渲染。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "```\nfunction App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\n```\n\n如果 a 保持为 3 不变，而 label 变化两次，那么在三次渲染中 memo 工厂函数会运行多少次？",
    "options": [
      "一次",
      "两次",
      "三次",
      "零次"
    ],
    "correctIndex": 0,
    "explanation": "依赖列表中只有 a，因此改变 label 不会使缓存的值失效。工厂函数只在第一次渲染时运行。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\nn 从 0 变为 1 后，关于 cb 的哪项说法正确？",
    "options": [
      "cb 是同一个引用，并且仍返回 0",
      "cb 是同一个引用，并且返回 1",
      "cb 是新的引用，并且返回 1",
      "cb 变为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "由于 n 是依赖项，当 n 变化时回调会被重新创建。新的闭包捕获了更新后的值 1。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\n```\n\nChild 会渲染什么文本？",
    "options": [
      "light",
      "dark",
      "undefined",
      "C"
    ],
    "correctIndex": 1,
    "explanation": "useContext 会读取最近匹配的 Provider 的值，这里是 dark。只有在没有匹配的 Provider 时，才会使用 createContext 的默认值。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "```\nfunction useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\n```\n\n点击一次后会显示什么？",
    "options": [
      "0",
      "1",
      "2",
      "什么都不显示"
    ],
    "correctIndex": 1,
    "explanation": "这个自定义 Hook 拥有自己的状态槽。调用 inc 会将 n 从 0 增加到 1，因此按钮显示 1。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "```\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```\n\n当两个 Field 渲染时，关于这些 id 的哪项说法正确？",
    "options": [
      "两个 id 都是空字符串",
      "两个 id 相同，以节省 DOM 空间",
      "每个 Field 都获得一个唯一的 id，并且在客户端水合时保持不变",
      "id 在每次重新渲染时都会变化"
    ],
    "correctIndex": 2,
    "explanation": "useId 会为每个组件实例生成不同的 id，并保证服务器端和客户端上的 id 相同。它专门用于无障碍属性。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\n```\n\n过渡挂起期间，按钮可能会显示什么？",
    "options": [
      "旧的列表仍在显示时显示 busy",
      "立即显示新的长度，并且从不显示 busy",
      "报错，因为 start 不能包装 setList",
      "什么都不显示，因为过渡会隐藏所有 UI"
    ],
    "correctIndex": 0,
    "explanation": "在非紧急更新进行期间，isPending 会变为 true，因此按钮可能会显示 busy。在过渡完成之前，已提交的列表仍保留旧值。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "```\nfunction App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\n```\n\n当 ok 从 true 变为 false 时会发生什么？",
    "options": [
      "正常渲染出 none",
      "永远渲染出 0",
      "React 忽略了这个 prop 的变化",
      "React 报告 Hook 顺序错误，因为调用的 Hook 数量变少了"
    ],
    "correctIndex": 3,
    "explanation": "有条件地调用 Hook 会改变两次渲染之间的 Hook 调用顺序。React 检测到这种不一致，并抛出无效的 Hook 顺序错误。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\n```\n\n初始挂载时，控制台的输出顺序是什么？",
    "options": [
      "先输出 effect，再输出 render",
      "先输出 render，再输出 effect",
      "只输出 effect",
      "只输出 render"
    ],
    "correctIndex": 1,
    "explanation": "组件主体在渲染阶段运行并首先记录日志。被动 effect 在提交完成后运行，因此 effect 第二个被记录。",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "useEffect"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nsetItems([\"X\", \"A\", \"B\"]) 后，li DOM 节点会发生什么？\n```",
    "options": [
      "三个 li 节点全部重建",
      "没有任何 DOM 节点发生变化",
      "前两个 li 节点被复用并更新了文本，还新建了第三个节点",
      "React 抛出 key 错误"
    ],
    "correctIndex": 2,
    "explanation": "索引 key 0 和 1 仍然存在，因此 React 将其文本从 A 更新为 X、从 B 更新为 A。新的 key 2 会插入一个新的 li。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\n```\n\n在 React 18 中，一次点击会引起多少次渲染？",
    "options": [
      "一次",
      "两次",
      "三次",
      "零次"
    ],
    "correctIndex": 0,
    "explanation": "React 18 会将同一次事件中的两个更新合并为一次渲染。按钮最终显示 3。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\n在 React 18 中，超时回调会引起多少次渲染？",
    "options": [
      "零次",
      "一次",
      "两次",
      "四次"
    ],
    "correctIndex": 1,
    "explanation": "自动批处理同样适用于 setTimeout 回调。两次 set 调用的更新会在一次渲染中刷新，显示 3。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\n包裹在 StrictMode 中时，开发环境在初始挂载时会记录什么？",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode 在开发环境中模拟卸载和重新挂载，因此 effect 的 setup 会运行、cleanup 会运行，然后 setup 再次运行。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\n```\n\np 元素被放置在哪里，它的点击事件又会冒泡到哪里？",
    "options": [
      "放在根 div 内，并且仅沿 DOM 树冒泡",
      "放在 document.body 内，并且位于 React 树之外",
      "放在 document.body 内，但沿 React 组件树冒泡",
      "在创建 portal 根节点之前无处可放"
    ],
    "correctIndex": 2,
    "explanation": "DOM 节点被追加到 document.body，但事件传播遵循 React 组件层级，因此 Modal 的祖先组件仍能收到该点击。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "```\nclass B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\n```\n\n如果 B 的某个子组件在渲染期间抛出错误，会出现什么？",
    "options": [
      "仍然显示子组件的输出",
      "fallback",
      "出现未被捕获的错误且没有 UI",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError 在错误渲染期间设置状态，因此错误边界会渲染其 fallback UI，而不是出错的子树。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "```\nfunction App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\n```\n\ndiv 会包含什么？",
    "options": [
      "数字 0",
      "什么都不包含",
      "文本 hi",
      "一个空的 p 元素"
    ],
    "correctIndex": 0,
    "explanation": "&& 表达式的值为 0，因为 0 是假值，React 会将数值 0 作为文本渲染出来。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\n```\n\nReact 会发出哪条控制台消息？",
    "options": [
      "没有消息",
      "关于无效 HTML 的警告",
      "警告每个子元素都需要唯一的 key prop",
      "关于缺少状态的警告"
    ],
    "correctIndex": 2,
    "explanation": "映射生成的元素需要一个稳定的 key prop。React 在开发环境中警告，列表中的每个子元素都应该有唯一的 key。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "rendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <><td>A</td><td>B</td></>;\n}\n```\n\n这会渲染出什么额外的 DOM 元素？",
    "options": [
      "一个 div 包裹层",
      "一个 span 包裹层",
      "一个 fragment 元素",
      "无；只创建两个 td 元素"
    ],
    "correctIndex": 3,
    "explanation": "Fragment 让你在不创建宿主元素的情况下返回多个同级元素，因此 DOM 中只存在两个 td 节点。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\n用户输入 x 后，下列哪项正确？",
    "options": [
      "v 保持为空，因为 React 忽略了输入",
      "v 变为 x，且输入框显示 x",
      "输入框显示 x，但 v 保持为空",
      "React 抛出错误，因为 value 必须是数字"
    ],
    "correctIndex": 1,
    "explanation": "onChange 会把输入的值复制到状态中，下一次渲染再通过 value prop 把该值传回去，使输入框与状态保持同步。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\n提交后会发生什么？\n```",
    "options": [
      "页面跳转并记录 go",
      "页面重新加载且没有记录",
      "不发生默认跳转，并且记录 go",
      "按钮会被禁用"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault 会取消浏览器的表单默认提交，而处理函数仍会运行自身的代码并记录 go。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "```\nfunction Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\n```\n\n这会渲染什么，什么不会改变？",
    "options": [
      "渲染出 5，并将父组件传入的 prop 变异为 5",
      "渲染出 1，并抛出错误",
      "本次渲染显示 5，而父组件传入的 prop 仍保持为 1",
      "什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "给局部参数重新赋值会改变本次渲染的输出，但 props 是父组件传入的值，父组件的 prop 仍为 1。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\n点击一次后会显示什么数字？",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "两次调用都使用同一个捕获的 n = 0，因此每次都排队更新为 1。最终状态是 1，而不是 2。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\n点击一次后会显示什么数字？",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "函数式更新器会接收最新排队的状态，因此两次递增会组合为 2。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```\n\neffect 主体会何时运行？",
    "options": [
      "每次渲染之前",
      "仅在卸载时",
      "n 发生变化后的提交完成时",
      "从不，因为依赖是一个数字"
    ],
    "correctIndex": 2,
    "explanation": "effect 在第一次提交后运行，之后每当某次提交中 n 与上一次渲染不同时都会再次运行。它会把最新的 n 写入文档标题。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\n两次点击后，记录了什么，按钮又显示什么？",
    "options": [
      "先后记录 1 和 2，按钮仍显示 0",
      "先后记录 1 和 2，按钮显示 2",
      "什么都不记录，并显示 0",
      "抛出错误，因为 ref 不能被改变"
    ],
    "correctIndex": 0,
    "explanation": "改变 ref 不会触发渲染，因此日志会递增，而按钮仍显示上一次渲染时捕获的值。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\n```\n\n点击一次后，关于状态的哪项说法正确？",
    "options": [
      "同一个对象被就地修改，渲染被跳过",
      "状态变为 undefined",
      "存储了一个新对象，按钮显示 2",
      "React 抛出错误，因为对象不能作为状态"
    ],
    "correctIndex": 2,
    "explanation": "展开运算符创建了一个新对象，React 会把它视为新的状态值。组件重新渲染并显示 2。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\nconst C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\n```\n\n切换 flag 后，child 还会再次被记录吗？",
    "options": [
      "会，因为每次父组件渲染都会重新渲染子组件",
      "会，因为 memo 只适用于类组件",
      "不会，因为 fragment 会让子组件重新挂载",
      "不会，因为 n prop 浅比较相等"
    ],
    "correctIndex": 3,
    "explanation": "React.memo 会对新旧 props 进行浅比较。由于 n 仍为 1，子组件的渲染会被跳过，也不会出现日志。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\n状态更新后，C 的消费者会发生什么？",
    "options": [
      "它们从不重新渲染",
      "它们会重新渲染，因为 value 在每次渲染时都是新对象",
      "只有它们内部使用了 n 时才会重新渲染",
      "它们会抛出 context 错误"
    ],
    "correctIndex": 1,
    "explanation": "每次渲染都会创建一个新的对象字面量，因此 Provider 的值在 Object.is 比较下发生了变化。React 会重新渲染该 context 的所有消费者。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\n```\n\nPanel 模块仍在加载时，会显示什么？",
    "options": [
      "什么都不显示",
      "错误边界的 fallback",
      "load",
      "缓存的上一个 Panel"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy 会挂起，直到动态 import 解析完成，而最近的 Suspense 边界会显示其 fallback，也就是文本 load。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\n如果 Panel.js 只导出 export function Panel()，当 Lazy 渲染时会发生什么？\n```",
    "options": [
      "可以正常工作，因为 lazy 接受命名导出",
      "React 将其视为服务器组件",
      "React 会自动包装命名导出",
      "会出现错误，因为需要默认导出"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy 会解析该模块并读取其默认导出。只有命名导出的模块不满足这个约定。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\n如果服务器 HTML 与客户端标记在文本内容上不一致，开发环境下 React 的做法是什么？",
    "options": [
      "静默替换整个文档",
      "报告水合不一致警告，并可能会修复该文本",
      "在构建时抛出语法错误",
      "跳过所有事件处理函数"
    ],
    "correctIndex": 1,
    "explanation": "水合不一致会产生开发环境警告，React 可能会修补受影响的文本内容。标记保持一致即可避免该警告。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\n```\n\n关于这次调用的哪项说法正确？",
    "options": [
      "useEffect 回调会在 renderToString 之后运行",
      "结果是一个 HTML 字符串，且 effect 不会运行",
      "结果是一个 React 元素树",
      "结果以行内 JavaScript 的形式包含事件处理函数"
    ],
    "correctIndex": 1,
    "explanation": "renderToString 会在服务器上生成 HTML 字符串。effect 仅在客户端运行，在这次调用期间从不会运行。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "```\nasync function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\n```\n\n关于作为服务器组件的 Page，哪项说法正确？",
    "options": [
      "要使用 fetch，必须用 Suspense 包裹它",
      "它不能返回 JSX",
      "它必须调用 useState 才能读取数据",
      "它可以在服务器上 await 数据，但不能使用 useState"
    ],
    "correctIndex": 3,
    "explanation": "服务器组件可以是异步的，并直接在服务器上 await 数据，但不能使用 useState 这类交互式 Hook。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "```\nact(() => {\n  root.render(<App />);\n});\n```\n\n在测试中用 act 包裹渲染的主要目的是什么？",
    "options": [
      "禁用 StrictMode",
      "在断言之前刷新 React 的更新",
      "创建 portal 根节点",
      "对组件进行 memo 化"
    ],
    "correctIndex": 1,
    "explanation": "act 能确保所有待处理的 React 工作（包括 effect）在测试继续执行前被刷新。随后断言观察到的就是已提交的 UI。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nsetPage(2) 更新是如何处理的？\n```",
    "options": [
      "它会被丢弃",
      "它会在点击处理函数返回前同步运行",
      "它会被转换为 ref 写入",
      "它是非紧急的，可以被更新的输入打断"
    ],
    "correctIndex": 3,
    "explanation": "startTransition 会把状态更新标记为非紧急，因此当更紧急的更新到来时，React 可以打断它。",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\n```\n\n这段代码有什么问题？",
    "options": [
      "按钮不能有函数类型的 prop",
      "useFetch 在组件或自定义 Hook 的调用路径之外被调用，因此 React 报告无效的 Hook 调用",
      "setD 从未被使用，因此这是语法错误",
      "React 将 useFetch 视为服务器组件"
    ],
    "correctIndex": 1,
    "explanation": "事件处理函数不是组件或自定义 Hook 的渲染路径。在那里调用 useState 违反了 Hook 规则。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "```\nfunction App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\n这里有什么问题？\n```",
    "options": [
      "useId 总是返回同一个字符串",
      "React 拒绝 ul 内的 li 元素",
      "在循环中调用了 Hook，并且 useId 不应用于列表 key",
      "map 要求 key 是数字"
    ],
    "correctIndex": 2,
    "explanation": "Hook 不能在循环内调用，而且 useId 的设计用途是无障碍 id 而不是列表 key。key 应来自稳定的条目数据。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks-rules"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\n为什么不推荐这种输入模式？",
    "options": [
      "过渡根本不能调用 setState",
      "受控输入需要紧急更新，因此过渡会让输入感觉滞后",
      "useTransition 不能与字符串一起使用",
      "输入框会变为只读"
    ],
    "correctIndex": 1,
    "explanation": "打字时应紧急更新状态，以便输入框立即响应。把该更新包裹在过渡中会延迟显示的值。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "controlled-components"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\n点击后按钮会显示什么？",
    "options": [
      "1",
      "报错",
      "0，因为回调保留了初始的 n",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "空依赖数组会保留第一个回调，其闭包捕获了 n = 0。之后的渲染仍显示 0。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "```\nfunction App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\n```\n\n在多次重复渲染中，工厂函数运行的频率是多少？",
    "options": [
      "只运行一次",
      "从不运行",
      "隔一次渲染运行一次",
      "每次渲染都运行，因为依赖的对象每次都是新的"
    ],
    "correctIndex": 3,
    "explanation": "依赖数组中每次渲染都有一个新的对象字面量，它永远不会与上一个在 Object.is 比较下相等，因此 useMemo 会重新计算。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "immutable-updates"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\n```\n\n初始渲染的值是什么？",
    "options": [
      "0",
      "42",
      "null",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "useReducer 在挂载时会把第三个参数作为懒初始化器调用，因此初始状态是 42，而不是第二个参数 0。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n```\n\nChild 会渲染什么？",
    "options": [
      "x",
      "null",
      "undefined",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "没有匹配的 Provider 时，useContext 返回传给 createContext 的默认值，也就是 x。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "```\nfunction Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\n点击 go 后，parent 会被记录吗？",
    "options": [
      "不会，因为按钮的 DOM 节点在 div 之外",
      "不会，因为 portal 会阻止事件",
      "会，因为事件会沿 React 树冒泡",
      "仅在生产环境中会"
    ],
    "correctIndex": 2,
    "explanation": "portal 的子元素仍位于 div 之下的 React 树中，因此即使 DOM 节点位于 document.body，点击也会冒泡到 div 的处理函数。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\n```\n\n包裹在错误边界中时，点击会发生什么？",
    "options": [
      "边界渲染其 fallback",
      "React 记录警告并继续运行",
      "点击被忽略",
      "该错误不会被边界捕获"
    ],
    "correctIndex": 3,
    "explanation": "错误边界不会捕获事件处理函数中抛出的错误。这类错误必须用 try 和 catch 在本地处理。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\n```\n\n在开发环境的 StrictMode 下，挂载时 init 会被记录多少次？",
    "options": [
      "零次",
      "两次",
      "一次",
      "四次"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode 在开发期间会双重调用状态初始化器以发现不纯的逻辑，因此初始化器会记录两次，但只保留一个状态值。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useState"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\n在 React 18 中，Promise 回调会引起多少次渲染？",
    "options": [
      "一次",
      "两次",
      "三次",
      "零次"
    ],
    "correctIndex": 0,
    "explanation": "自动批处理同样覆盖 Promise 回调，因此两个更新会在一次渲染中应用，显示 3。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "```\nfunction App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\n```\n\n当 flag 从 true 变为 false 时，Counter 的状态会怎样？",
    "options": [
      "它会被保留在 span 中",
      "它会移动到 portal 中",
      "它会被丢弃，因为元素类型发生了变化",
      "它会变为 ref"
    ],
    "correctIndex": 2,
    "explanation": "从 Counter 切换到 span 会改变该位置的元素类型，因此 React 会卸载 Counter 子树并销毁其状态。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "```\nfunction Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\n```\n\n渲染阶段会记录什么？",
    "options": [
      "先 child 后 parent",
      "只记录 parent",
      "只记录 child",
      "先 parent 后 child"
    ],
    "correctIndex": 3,
    "explanation": "React 先渲染父组件，父组件再渲染其子组件，因此在提交前日志按 parent 然后 child 的顺序出现。",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <SlowList />;\n}\n```\n\n如果 SlowList 在 startTransition 中渲染，React 在该渲染期间可以做什么？",
    "options": [
      "永久取消所有未来的渲染",
      "在 fiber 上暂停和恢复工作，同时保持当前 UI 可见",
      "在渲染完成前修改 DOM",
      "完全跳过 SlowList 的渲染"
    ],
    "correctIndex": 1,
    "explanation": "并发渲染以 fiber 为单位工作，允许 React 暂停非紧急渲染并稍后恢复，而不会显示部分更新的界面。",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "子组件在初始渲染期间挂起时，Suspense 会渲染什么？",
    "options": [
      "错误边界的 fallback",
      "没有指示的先前已提交 UI",
      "fallback prop",
      "直到 promise 被拒绝前什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "初始渲染期间，某后代元素尚未就绪时，Suspense 会显示其 fallback。await 的资源解析完成后，React 改为渲染子组件内容。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "传给 React.lazy 的 promise 必须解析为哪种结果？",
    "options": [
      "带有名为 Component 的命名导出的模块",
      "带有默认导出且该导出为 React 组件的模块",
      "包含已渲染 HTML 的 JSON 对象",
      "没有任何导出的模块"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy 会调用加载器，并使用模块的默认导出作为组件。仅有命名导出不满足该约定。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "为什么用新的对象字面量作为 Provider 的值会导致额外的重新渲染？",
    "options": [
      "context 值总会被深比较和复制",
      "Provider 不能接受对象值",
      "对象值会被转换为 ref",
      "新对象的身份在 Object.is 下不同，因此消费者看到的值发生了变化"
    ],
    "correctIndex": 3,
    "explanation": "React 用 Object.is 比较 context 值。每次父组件渲染都有一个新的对象字面量，它是一个新值，因此即使字段完全相同，消费者也会重新渲染。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "当组件上方不存在匹配的 Provider 时，useContext 会返回什么？",
    "options": [
      "传给 createContext 的默认值",
      "在所有情况下都返回 null",
      "任意最近 Provider（来自任何 context）的值",
      "一个空对象"
    ],
    "correctIndex": 0,
    "explanation": "没有 Provider 匹配时，useContext 会回退到传给 createContext 的默认值。如果没有给出默认值，结果是 undefined。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "在 React 事件处理函数中给 ref.current 赋值时会发生什么？",
    "options": [
      "React 立即重新渲染该组件",
      "React 清除该组件的所有状态",
      "该值发生变化，但自身不会触发渲染",
      "React 抛出错误，因为 ref 是只读的"
    ],
    "correctIndex": 2,
    "explanation": "ref 是位于渲染数据流之外的可变容器。写入 ref.current 不会通知 React，因此需要单独的状态更新才能改变 UI。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "React 中的回调 ref 是什么？",
    "options": [
      "存储函数但从不附加到 DOM 的 ref",
      "作为 ref 传入的函数，React 在附加时以节点调用它、在分离时以 null 调用它",
      "通过 portal 附加的事件处理函数",
      "取消挂起 effect 的 Hook"
    ],
    "correctIndex": 1,
    "explanation": "回调 ref 让 React 在 DOM 节点附加和分离时调用一个函数。当代码必须在生命周期中的这些时刻直接运行时，它很有用。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "两个同级组件需要同一个值时，状态应放在哪里？",
    "options": [
      "分别放在每个同级组件内部",
      "放在 portal 容器中",
      "放在模块级变量中",
      "放在它们最近的共同父组件中"
    ],
    "correctIndex": 3,
    "explanation": "提升状态就是把共享状态存放在最近的共同祖先中。父组件把值和更新函数作为 props 向下传递，形成单一数据源。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "哪种组合能使文本输入成为受控输入？",
    "options": [
      "由状态驱动的 value prop 和更新它的 onChange 处理函数",
      "没有处理函数的 defaultValue prop",
      "在提交时读取输入的 ref",
      "readOnly 属性且没有状态"
    ],
    "correctIndex": 0,
    "explanation": "受控输入从 React 状态接收当前值，并通过 onChange 报告变化。React 因此在每次渲染中都拥有该字段的值。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "哪种数组状态更新遵循不可变更新的规则？",
    "options": [
      "items.push(next); setItems(items)",
      "items[0] = next; setItems(items)",
      "setItems([...items, next])",
      "delete items[0]; setItems(items)"
    ],
    "correctIndex": 2,
    "explanation": "不可变更新会创建新数组而不是改变现有数组。React 看到新的引用并安排重新渲染。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "React.memo 如何决定被包裹的组件可否跳过渲染？",
    "options": [
      "用深相等比较已渲染的 DOM",
      "默认用浅相等比较 props",
      "永久存储组件的输出",
      "只适用于没有 props 的组件"
    ],
    "correctIndex": 1,
    "explanation": "新 props 与旧 props 浅相等时，React.memo 会跳出渲染。可以把自定义比较函数作为第二个参数传入。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "useMemo 是否语义保证 React 永不丢弃缓存的值？",
    "options": [
      "是，React 保证每次挂载工厂函数只调用一次",
      "是，但仅当存在 StrictMode 时",
      "不是，因为它每次渲染都会重新计算",
      "不是，React 可能会丢弃缓存并重新计算该值"
    ],
    "correctIndex": 3,
    "explanation": "React 文档把 useMemo 定位为性能优化而非保证。React 可能会忘记缓存的值，因此代码在工厂函数再次运行时也必须正确。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "memoization",
      "useMemo"
    ]
  },
    {
    "id": 212,
    "type": "theoretical",
    "question": "Server Component 渲染 Client Component，并传入一个内联箭头函数作为 prop，例如 <ClientButton onClick={() => save()} />，其中 save 是普通本地函数。此边界上会发生什么？",
    "options": [
      "可以正常工作，因为函数会像字符串一样被序列化",
      "可以正常工作，因为 Client Component 先在服务器上运行",
      "会失败：从 Server Component 传到 Client Component 的 props 必须是可序列化的，只有标记了 'use server' 的函数（Server Action）才能跨越此边界",
      "函数会被静默丢弃，onClick 被忽略"
    ],
    "correctIndex": 2,
    "explanation": "从 Server Component 传到 Client Component 的值会被序列化，因此普通函数等不可序列化的值无法跨越边界。用 'use server' 定义的函数可以传递，因为 React 此时发送的是对 Server Action 的引用。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "关于服务器组件中的数据加载，哪项说法准确？",
    "options": [
      "它们必须在 useEffect 中加载数据",
      "它们不能从 async 函数返回 JSX",
      "它们可以在服务器上 await 数据后再返回 JSX",
      "它们必须把每个 fetch 都包裹在客户端组件中"
    ],
    "correctIndex": 2,
    "explanation": "服务器组件可以是 async 函数，并在服务器上 await 数据。生成的 JSX 会随服务器组件载荷发送到客户端。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "react-dom/server 的 renderToString 返回什么？",
    "options": [
      "一棵 React 元素树",
      "用于初始渲染的 HTML 字符串",
      "一个浏览器根对象",
      "必须手动管道处理的流"
    ],
    "correctIndex": 1,
    "explanation": "renderToString 会在服务器上把一棵树渲染为 HTML 字符串。服务器渲染期间 effect 不会运行。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "hydrateRoot 的目的是什么？",
    "options": [
      "删除所有服务器标记并从零重建 DOM",
      "把组件序列化为 HTML",
      "创建渲染到新的空容器中的 React 根",
      "把 React 附加到已有的服务器渲染 HTML 并使其可交互"
    ],
    "correctIndex": 3,
    "explanation": "hydrateRoot 告诉 React 接管已有标记，并附加事件处理函数和状态。客户端的输出应与服务器输出一致，以避免不一致。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "水合期间客户端标记与服务器 HTML 不一致时，通常会发生什么？",
    "options": [
      "React 在开发环境中报告水合不一致，并可能修复受影响的内容",
      "React 静默跳过所有后续渲染",
      "React 把该树转换为服务器组件",
      "浏览器在 React 运行前阻止了脚本"
    ],
    "correctIndex": 0,
    "explanation": "水合不一致会在开发环境中被报告。React 可能会修补某些差异，但标记一致是避免 UI 不一致的正确方法。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Vite 为 React 项目提供了哪种开发功能？",
    "options": [
      "内置图数据库",
      "为每个组件自动添加错误边界",
      "带热模块替换和 React Fast Refresh 的快速开发服务器",
      "替代 React reconciler 的组件"
    ],
    "correctIndex": 2,
    "explanation": "Vite 在开发期间快速提供模块，并通过 HMR 支持 React Fast Refresh。组件的编辑无需整页重新加载即可显示。",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
    {
    "id": 218,
    "type": "theoretical",
    "question": "某个深层嵌套的组件意外渲染，你在 React DevTools 的 Components 面板中打开它。除其 props、state 和 hooks 值外，还有什么能帮助追踪是哪些祖先渲染了它？",
    "options": [
      "Network 面板中的请求瀑布图",
      "仅 Profiler 的 flame graph，不提供树信息",
      "浏览器 Elements 面板中的 CSS 级联",
      "Components 面板中的组件树与 owner 层级：选中该组件并向上追溯渲染它的祖先"
    ],
    "correctIndex": 3,
    "explanation": "Components 面板显示已渲染的树及每个组件的 props、state 和 hooks，选中某个组件会高亮它在祖先中的位置。沿着 owner 层级向上追溯即可看出哪些组件渲染了该意外生成的树。",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "为什么在 React 测试中使用 act 工具函数？",
    "options": [
      "它会禁用该测试文件的 StrictMode",
      "它对树中的每个组件进行 memo 化",
      "它为断言创建 portal 根节点",
      "在断言运行前刷新 React 的更新和 effect"
    ],
    "correctIndex": 3,
    "explanation": "act 包裹渲染和交互代码，使 React 能在测试继续执行前刷新待处理的工作。这可以防止断言观察到只应用了一半的更新。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "startTransition 如何影响状态更新？",
    "options": [
      "它把更新标记为非紧急，以便 React 可以打断它",
      "它使更新变为同步且阻塞",
      "它把新状态存入 ref 而不是状态",
      "它仅适用于类组件"
    ],
    "correctIndex": 0,
    "explanation": "startTransition 把更新标记为非紧急，使 React 能保持输入的响应性。紧急更新可以打断进行中的过渡。",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "useTransition 返回的 isPending 值表示什么？",
    "options": [
      "错误边界是否已捕获错误",
      "组件当前是否已挂载",
      "过渡是否仍未完成",
      "ref 是否已附加到 DOM 节点"
    ],
    "correctIndex": 2,
    "explanation": "非紧急过渡尚未提交期间，isPending 为 true。界面常用它在保持先前 UI 可见的同时显示忙碌指示器。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "开发环境中 StrictMode 做什么来帮助发现不纯的组件？",
    "options": [
      "它永久禁用所有 effect",
      "它双重调用渲染、初始化器及 effect 的 setup 和 cleanup",
      "它把每个组件都转换为 memo 化组件",
      "它为每个映射元素添加 key"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode 会故意重新运行多项仅开发环境的检查，以暴露副作用和缺失的清理。这些额外调用不会出现在生产环境。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "哪些更新会被 React 18 自动批处理？",
    "options": [
      "仅 React 事件处理函数中的更新",
      "仅在提交阶段执行的更新",
      "仅使用函数式状态更新器的更新",
      "Promise、超时、原生处理函数及 React 事件中的更新"
    ],
    "correctIndex": 3,
    "explanation": "React 18 会批处理来自许多异步上下文（而不只是 React 事件）的更新。同一 tick 内的更新会在一次渲染中一起处理。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "当列表项可以重排时，为什么用数组索引作 key 有风险？",
    "options": [
      "因为 key 跟随位置，因此状态可能粘在错误的条目上",
      "因为 React 拒绝数字 key",
      "因为索引 key 只在服务器组件中有效",
      "因为 key 必须始终是字符串"
    ],
    "correctIndex": 0,
    "explanation": "key 在多次渲染之间标识条目。重排后，索引 key 会指向新条目，因此 React 可能会保留属于另一条目的状态。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "协调期间 React 何时保留组件状态？",
    "options": [
      "每当父组件重新渲染时",
      "仅当该组件没有 props 时",
      "当同一位置的元素类型和 key 都相同时",
      "仅当该元素使用 fragment 时"
    ],
    "correctIndex": 2,
    "explanation": "React 按位置、类型和 key 匹配子元素。匹配的元素会复用已有的 fiber 和状态，而类型或 key 变化会卸载旧子树。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "类错误边界可以捕获哪种错误？",
    "options": [
      "事件处理函数中抛出的错误",
      "渲染子组件时抛出的错误",
      "异步回调中抛出的错误",
      "边界本身抛出的错误"
    ],
    "correctIndex": 1,
    "explanation": "错误边界捕获后代元素的渲染、生命周期和构造函数中的错误。它们不会捕获事件处理函数或异步错误。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "点击处理函数内抛出的错误应如何处理？",
    "options": [
      "用 Suspense 包裹按钮",
      "给按钮添加 key",
      "把处理函数移到服务器组件中",
      "在本地用 try 和 catch，因为错误边界不会捕获事件处理函数的错误"
    ],
    "correctIndex": 3,
    "explanation": "React 错误边界不会捕获事件处理函数的错误。处理函数代码应就地用 try 和 catch 处理预期的失败。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Fragment 会创建什么额外的 DOM 元素？",
    "options": [
      "无；它在不创建宿主节点的情况下对子元素分组",
      "一个 div 包裹层",
      "一个 span 包裹层",
      "一个自定义 fragment 元素"
    ],
    "correctIndex": 0,
    "explanation": "Fragment 让组件返回多个同级元素而不添加 DOM 包裹层。key prop 是 Fragment 上唯一有意义的 prop。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "children prop 包含什么？",
    "options": [
      "组件使用的所有 Hook 的列表",
      "父 DOM 节点的引用",
      "嵌套在该组件开始标签与结束标签之间的 JSX",
      "DevTools 中显示的组件显示名称"
    ],
    "correctIndex": 2,
    "explanation": "children 是接收父组件传入的嵌套 JSX 的特殊 prop。它实现组合时无需显式命名每一块内容。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
    {
    "id": 230,
    "type": "theoretical",
    "question": "假设 const Foo = () => <p>component</p>; 在作用域中。JSX 对 <foo /> 的处理与 <Foo /> 有何不同？",
    "options": [
      "两者都将 Foo 函数作为组件调用",
      "两者都创建宿主元素，且从不调用 Foo",
      "<Foo /> 调用 Foo 组件，而 <foo /> 创建标签名为 'foo' 的宿主元素",
      "<Foo /> 创建宿主元素，而 <foo /> 调用 Foo 组件"
    ],
    "correctIndex": 2,
    "explanation": "JSX 会将小写标签编译为字符串类型，因此 <foo /> 成为名为 foo 的宿主元素，Foo 不会被调用。大写标签被编译为作用域中的 Foo 绑定，因此 <Foo /> 会调用该组件。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "为什么要使用 setCount(c => c + 1) 这类函数式更新器？",
    "options": [
      "每次 useState 调用都必须使用它",
      "它跳过所有重新渲染",
      "它会把状态转换为 ref",
      "它接收最新的排队状态，而不是过时的捕获值"
    ],
    "correctIndex": 3,
    "explanation": "函数式更新器接收最近排队的状态值。当同一次事件或异步回调中有多个更新被批处理时，它们很重要。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
    {
    "id": 232,
    "type": "theoretical",
    "question": "某组件有两个 effect，A 先声明、B 后声明，两者都依赖值 x。当 x 变化时，React 按什么顺序运行它们的 cleanup 和 setup？",
    "options": [
      "setup A、setup B、cleanup A、cleanup B",
      "cleanup A、cleanup B、setup A、setup B",
      "cleanup B、cleanup A、setup B、setup A",
      "cleanup A、setup A、cleanup B、setup B"
    ],
    "correctIndex": 1,
    "explanation": "当依赖变化时，React 先按声明顺序运行将要重新执行的 effect 的 cleanup，然后同样按声明顺序运行其 setup。卸载时它只按此顺序运行 cleanup。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "哪个 Hook 调用位置遵循 Hook 规则？",
    "options": [
      "在遍历 props 的循环内",
      "在事件处理函数内",
      "在函数组件或自定义 Hook 的顶层",
      "在嵌套的 if 代码块内"
    ],
    "correctIndex": 2,
    "explanation": "Hook 必须被无条件地调用在顶层，这样调用顺序才稳定。循环、条件和嵌套函数都可能改变该顺序。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "自定义 Hook 在多个组件之间共享什么？",
    "options": [
      "自动共享的状态，因为每次调用都读取同一值",
      "可复用的有状态逻辑，而每次调用获得隔离的状态",
      "通过单个共享 ref 共享的 DOM 节点",
      "整个组件树"
    ],
    "correctIndex": 1,
    "explanation": "自定义 Hook 是可以调用其他 Hook 来复用逻辑的函数。每个调用该 Hook 的组件实例都会获得自己独立的状态和 ref。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "useId 的预期用途是什么？",
    "options": [
      "为列表项生成稳定的 key",
      "创建在服务器和客户端之间一致的唯一无障碍 id",
      "跟踪 useReducer 中分发的 action",
      "替代 fragment 上的 key prop"
    ],
    "correctIndex": 1,
    "explanation": "useId 生成在水合期间保持稳定的 id，对于无障碍属性很有用。列表 key 应来自稳定的数据。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "portal 子元素的事件如何传播？",
    "options": [
      "沿 React 组件树传播，即使其 DOM 节点在别处",
      "仅沿包含 portal 节点的 DOM 树传播",
      "它们总会被 portal 阻止",
      "它们只传递到根文档"
    ],
    "correctIndex": 0,
    "explanation": "createPortal 改变了 DOM 目标，但仍把子元素保留在同一棵 React 树中。因此事件冒泡和 context 都遵循 React 的层级。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "哪项说法描述了 React 组件是输入的纯函数？",
    "options": [
      "它应在渲染期间直接写 DOM",
      "父组件给的值不对时，它应变异 props",
      "对于相同的 props 和状态，它应返回相同的元素描述",
      "它应在每次渲染时都创建一个新的根"
    ],
    "correctIndex": 2,
    "explanation": "React 组件相对于 props 和状态应是纯的。副作用应放在处理函数或 effect 中，而不是渲染主体中。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "哪种 JSX 子元素值不会产生可见输出？",
    "options": [
      "数字 0",
      "null",
      "非空字符串",
      "React 元素"
    ],
    "correctIndex": 1,
    "explanation": "React 会忽略作为子元素的 null、undefined 和布尔值。数字 0 会被渲染为文本，因此比较时常需要显式条件。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "React 表单提交处理函数中的 preventDefault 会做什么？",
    "options": [
      "阻止事件传递到父组件",
      "禁用表单中的所有输入",
      "卸载该表单",
      "阻止浏览器的默认提交或跳转"
    ],
    "correctIndex": 3,
    "explanation": "preventDefault 取消浏览器的默认行为，例如提交时的整页跳转。stopPropagation 才是停止 React 事件冒泡的 API。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "React 渲染内部中的 Fiber 是什么？",
    "options": [
      "代表组件实例、并链接相关 fiber 的工作单元",
      "由 createPortal 插入的 DOM 节点",
      "CSS 布局原语",
      "用于取消过渡的特殊 Hook"
    ],
    "correctIndex": 0,
    "explanation": "Fiber 是 React 用来表示工作和组件实例的节点。它们的链接让 React 可以暂停、恢复并协调树的各个部分。",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "rendering"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "传给 useReducer 的 reducer 必须满足哪种要求？",
    "options": [
      "它必须始终返回 promise",
      "为提高性能，它必须就地变异状态",
      "它必须是纯函数，并根据状态和 action 返回下一个状态",
      "它必须恰好调用一次 dispatch"
    ],
    "correctIndex": 2,
    "explanation": "reducer 是当前状态与分发 action 的纯函数。React 在渲染期间调用它来计算下一个状态。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "useCallback 在多次渲染之间缓存什么？",
    "options": [
      "组件渲染的 DOM",
      "依赖不变时的函数身份",
      "传给 reducer 的状态对象",
      "每次函数调用的结果"
    ],
    "correctIndex": 1,
    "explanation": "依赖不变时，useCallback 返回相同的函数引用。当稳定的回调 prop 能帮助已 memo 化的子组件跳过工作时，它很有用。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "context 的消费者通常何时重新渲染？",
    "options": [
      "每当应用中任意组件重新渲染时",
      "仅当 Provider 卸载时",
      "从不，因为 context 值是静态的",
      "当 Provider 的值按 Object.is 发生变化时"
    ],
    "correctIndex": 3,
    "explanation": "Provider 值在 Object.is 下改变身份时，React 会重新渲染消费者。稳定的值或 memo 化的对象有助于避免不必要的更新。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "哪项说法最能描述提升状态？",
    "options": [
      "把共享状态移到共同祖先，并作为 props 向下传递",
      "把所有状态移入单个全局 ref",
      "在每个组件中都用 context 替代状态",
      "渲染两份状态副本，并用 effect 同步它们"
    ],
    "correctIndex": 0,
    "explanation": "提升状态会在父组件中建立共享状态的单一权威副本。子组件通过 props 接收值和回调函数。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "哪个输入是非受控的？",
    "options": [
      "值来自状态并通过 onChange 变化的输入",
      "checked 值来自状态的输入",
      "带有 defaultValue、并在提交时从 ref 读取的输入",
      "带有 value prop 但没有 onChange 处理函数的输入"
    ],
    "correctIndex": 2,
    "explanation": "非受控输入把值存放在 DOM 中，可以用 ref 读取。defaultValue 提供初始 DOM 值，而不让 React 拥有每一次按键。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "哪种对象状态更新用不可变语法保留未改动的字段？",
    "options": [
      "state.user.name = next; setState(state)",
      "setState({ ...state, user: { ...state.user, name: next } })",
      "Object.assign(state.user, { name: next }); setState(state)",
      "setState(state.user)"
    ],
    "correctIndex": 1,
    "explanation": "每一层被改变的对象都应被复制。该更新创建新的顶层对象和新的嵌套 user 对象，其他字段保持不变。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "React.memo 的自定义比较函数接收哪些参数？",
    "options": [
      "先前和下一个 DOM 节点",
      "先前和下一个 context 值",
      "先前和下一个元素类型",
      "先前和下一个 props 对象"
    ],
    "correctIndex": 3,
    "explanation": "React.memo 比较器接收旧 props 和新 props，并在它们等价时返回 true。返回 true 会让 React 跳过该组件的渲染。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "为什么 renderToString 期间 effect 不运行？",
    "options": [
      "effect 仅在客户端运行，需要已提交的浏览器环境",
      "effect 会被转换为静态 HTML 注释",
      "effect 只在类组件中运行",
      "仅当组件没有 props 时 effect 才被跳过"
    ],
    "correctIndex": 0,
    "explanation": "服务器渲染生成标记而不提交到浏览器 DOM。effect 被刻意限定为仅客户端运行，因此服务器的输出不能依赖它。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "测试中哪种警告通常意味着某次 React 更新发生在 act 之外？",
    "options": [
      "关于缺少列表 key 的警告",
      "关于已弃用生命周期方法的警告",
      "未用 act 包裹更新的警告",
      "关于无效 CSS 属性的警告"
    ],
    "correctIndex": 2,
    "explanation": "在测试环境中，React 会在更新发生在 act 之外时发出警告。在断言前用 act 包裹渲染和交互，能让 React 刷新工作。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "关于 key 稳定性，哪项说法最准确？",
    "options": [
      "key 只对服务器组件重要",
      "key 应稳定、在同级中唯一，并源自数据身份",
      "key 必须在每次渲染时重新生成",
      "key 必须始终是随机字符串"
    ],
    "correctIndex": 1,
    "explanation": "key 告诉 React 在多次渲染之间哪个条目是哪个。基于稳定数据的、在同级中唯一的 id 能让 React 正确协调并保留状态。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\n模块挂起期间，会显示什么文本？",
    "options": [
      "什么都不显示",
      "错误边界的 fallback",
      "loading",
      "先前的 Panel 输出"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy 会挂起，直到动态 import 解析完成。最近的 Suspense 边界会显示它的 fallback，也就是文本 loading。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Widget\"));\n如果 Widget.js 只有 export function Widget() {}，当 Lazy 渲染时会发生什么？\n```",
    "options": [
      "可以正常工作，因为 lazy 接受命名导出",
      "React 会自动包装该命名导出",
      "React 将该模块视为服务器组件",
      "会出现错误，因为需要默认导出组件"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy 会从解析后的模块中读取默认导出。只有命名导出的模块不满足该要求。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\n点击按钮时，消费者会发生什么？",
    "options": [
      "它们从不重新渲染",
      "它们会重新渲染，因为 Provider 的值对象是新的",
      "只有它们直接使用 n 时才会重新渲染",
      "它们会抛出 context 错误"
    ],
    "correctIndex": 1,
    "explanation": "该对象字面量每次渲染都会创建新的 Provider 值。它的身份在 Object.is 下发生变化，因此 React 会重新渲染 C 的消费者。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n会渲染出什么文本？\n```",
    "options": [
      "guest",
      "null",
      "undefined",
      "C"
    ],
    "correctIndex": 0,
    "explanation": "这棵树中没有 Provider 匹配，因此 useContext 返回传给 createContext 的默认值。该默认值是 guest。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\n两次点击后，记录了什么，显示了什么？",
    "options": [
      "先后记录 1 然后 2，按钮仍显示 0",
      "先后记录 1 然后 2，按钮显示 2",
      "什么都不记录，按钮显示 0",
      "报错，因为 ref 不能改变"
    ],
    "correctIndex": 0,
    "explanation": "改变 ref 不会安排渲染。控制台能看到更新后的值，而按钮仍显示上次渲染捕获的值。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "```\nfunction App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\n```\n\n初始挂载会记录什么？",
    "options": [
      "什么都不记录",
      "attached",
      "detached",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "React 在 DOM 节点被附加时用该节点调用回调 ref。在节点被分离时，它用 null 调用该函数。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "```\nfunction Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\n```\n\n点击一次后，会显示什么？",
    "options": [
      "按钮显示 1，total 显示 1",
      "按钮显示 1，total 显示 2",
      "按钮显示 2，total 显示 2",
      "按钮显示 2，total 显示 1"
    ],
    "correctIndex": 2,
    "explanation": "状态存放在 Parent 中并作为 props 向下传递。点击更新了该共享状态，因此按钮标签和 total 标签都变为 2。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\n用户输入 z 后，下列哪项正确？",
    "options": [
      "v 保持为空，输入框保持为空",
      "v 变为 z，且输入框显示 z",
      "输入框显示 z，而 v 保持为空",
      "React 抛出错误，因为 value 必须是数字"
    ],
    "correctIndex": 1,
    "explanation": "onChange 把输入的文本写入状态。下一次渲染把该状态作为 value prop 传回去，使字段与状态保持同步。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\n```\n\n点击一次后，会出现什么文本？",
    "options": [
      "A",
      "什么都不出现",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "处理函数同时复制了顶层对象和嵌套的 user 对象。React 看到新的状态值，并渲染更新后的名称 B。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
    {
    "id": 260,
    "type": "practical",
    "question": "```\nconst C = React.memo(function C({ user }) { console.log(\"child\"); return <p>{user.name}</p>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><C user={{ name: \"Ada\" }} /><button onClick={() => setN(n + 1)}>{n}</button></>;\n}\n```\n\n点击按钮后，会再次输出 \"child\" 吗？",
    "options": [
      "不会，因为 name 字符串相等，所以 memo 跳过渲染",
      "会，因为内联对象在每次渲染时都是新引用，所以浅比较失败",
      "会，因为 memo 对对象 props 从不起作用",
      "不会，因为按钮在被 memo 的组件之外"
    ],
    "correctIndex": 1,
    "explanation": "React.memo 使用 Object.is 比较每个 prop，而内联对象 { name: \"Ada\" } 在每次渲染时都是新引用。因此即使内容相同，浅比较也会失败，子组件会再次输出日志。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
    {
    "id": 261,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [tick, setTick] = React.useState(0);\n  const a = React.useMemo(() => { console.log(\"a\"); return 1; }, [1]);\n  const b = React.useMemo(() => { console.log(\"b\"); return 2; }, [{ v: 1 }]);\n  return <button onClick={() => setTick(tick + 1)}>{tick + a + b}</button>;\n}\n```\n\n点击两次后，\"a\" 和 \"b\" 一共各输出了多少次？",
    "options": [
      "\"a\" 一次，\"b\" 三次（初始渲染加两次点击）",
      "\"a\" 三次，\"b\" 一次",
      "两者各一次",
      "两者各三次"
    ],
    "correctIndex": 0,
    "explanation": "useMemo 使用 Object.is 比较依赖。基本类型值 1 在每次渲染时都相等，因此 a 的工厂只运行一次；而内联对象 { v: 1 } 在每次渲染时都是新引用，因此 b 的工厂在每次渲染时都会重新运行。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\n```\n\n更新挂起期间，按钮可能显示什么？",
    "options": [
      "旧的已提交状态仍在显示时显示 wait",
      "立即显示新值且从不显示 wait",
      "报错，因为 start 不能包装 setN",
      "什么都不显示，因为过渡会隐藏所有 UI"
    ],
    "correctIndex": 0,
    "explanation": "过渡尚未提交期间，isPending 变为 true。先前已提交的 UI 仍可用的同时，按钮可能会显示 wait。",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\n为什么不推荐这种输入模式？",
    "options": [
      "过渡根本不能调用 setState",
      "打字应紧急更新，以免显示的值滞后",
      "useTransition 不能与字符串一起使用",
      "输入框会变为只读"
    ],
    "correctIndex": 1,
    "explanation": "字段的值应响应打字而紧急更新。把该更新包裹在过渡中会延迟显示的文本，并感觉滞后。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\n以下哪项正确？\n```",
    "options": [
      "effect 会在 renderToString 之后运行",
      "html 是一个 HTML 字符串，且 effect 从不运行",
      "html 是一棵 React 元素树",
      "事件处理函数以行内 JavaScript 的形式包含在内"
    ],
    "correctIndex": 1,
    "explanation": "renderToString 会在服务器上生成 HTML。effect 仅在客户端运行，在这次调用期间不会运行。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\n开发环境中可能发生什么？",
    "options": [
      "React 跳过所有客户端事件处理函数",
      "React 把该页面转换为服务器组件",
      "会报告水合不一致，因为客户端和服务器的文本不同",
      "React 保证静默匹配"
    ],
    "correctIndex": 2,
    "explanation": "Math.random 在服务器和客户端渲染期间会生成不同的值。该文本不一致会在开发环境的水合期间被报告。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "```\nasync function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\n```\n\n作为服务器组件时，关于 Page 哪项说法正确？",
    "options": [
      "它必须在 useEffect 中加载数据",
      "它不能在返回 JSX 前 await",
      "它必须在 fetch 前调用 useState",
      "它可以在服务器上 await 数据，但不能使用 useState"
    ],
    "correctIndex": 3,
    "explanation": "服务器组件可以是异步的，并直接 await 服务器数据。它们不能使用 useState 这类交互式 Hook。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "```\n'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n该指令启用了什么？\n```",
    "options": [
      "它把该模块标为客户端组件边界，可以使用状态和处理函数",
      "它强制该组件只在服务器上渲染",
      "它禁用该组件中的所有事件处理函数",
      "它把 useState 转换为 ref"
    ],
    "correctIndex": 0,
    "explanation": "'use client' 指令把该模块标记为进入客户端构建包。这允许在该组件内部使用交互式状态和事件处理函数。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "state"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "```\nimport { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\n```\n\n这个 API 提供了什么？",
    "options": [
      "会水合已有标记的客户端根",
      "流式服务器渲染，可以逐步发送 HTML",
      "memo 化的组件工厂",
      "通往服务器响应的 portal"
    ],
    "correctIndex": 1,
    "explanation": "renderToPipeableStream 会把服务器渲染的 HTML 流式发送到 Node 的响应中。它允许内容逐步刷新，而不是等待一个完整的字符串。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\n在 React DevTools Profiler 中，点击按钮后可以观察到什么？",
    "options": [
      "仅构建的源映射",
      "仅应用发出的网络请求",
      "记录了组件树渲染耗时的提交",
      "应用最终的构建包大小"
    ],
    "correctIndex": 2,
    "explanation": "Profiler 会记录提交和渲染耗时。点击后，可以检查由状态更新引起的这次提交。",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nact(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\n```\n\n断言前为什么要使用 act？",
    "options": [
      "为了禁用水合警告",
      "在断言前刷新 React 的渲染和 effect",
      "为了把 App 组件 memo 化",
      "为了创建 portal 根"
    ],
    "correctIndex": 1,
    "explanation": "act 会在测试继续前刷新待处理的 React 工作（包括 effect）。随后断言观察到的就是已提交的 UI。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\n```\n\n如果 Child 挂起，最近的 fallback 是哪个？",
    "options": [
      "outer",
      "inner",
      "同时显示两个",
      "直到发生错误前都不显示"
    ],
    "correctIndex": 1,
    "explanation": "Suspense 会使用挂起组件上方的最近边界。内部边界最近，因此显示 inner。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\n```\n\n上面的动态 import 由什么触发？",
    "options": [
      "Lazy 定义时的模块求值",
      "仅构建步骤",
      "React 启动前的服务器请求",
      "第一次需要 Lazy 的渲染"
    ],
    "correctIndex": 3,
    "explanation": "只有在懒组件首次被渲染时，React.lazy 才会调用加载器。import 从那时开始，组件在等待期间挂起。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "```\nfunction App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\n点击时发生什么？\n```",
    "options": [
      "什么都不发生，因为 ref 不能保存 DOM 节点",
      "输入框通过保存在 ref 中的 DOM 节点获得焦点",
      "组件被卸载",
      "React 抛出错误，因为 focus 不是 DOM 方法"
    ],
    "correctIndex": 1,
    "explanation": "React 在输入框挂载时把输入框的 DOM 节点赋给 inputRef.current。点击处理函数调用该节点的 focus 方法。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "```\nfunction App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\n```\n\n如果 show 从 true 变为 false，提交期间会记录什么？",
    "options": [
      "什么都不记录",
      "off",
      "on",
      "先 on 后 off"
    ],
    "correctIndex": 1,
    "explanation": "React 在挂载时用节点调用回调 ref，在元素被移除时用 null 调用它。分离时会记录 off。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\n```\n\n在输入框中输入 a 后，Mirror 会收到什么？",
    "options": [
      "一个空字符串",
      "a",
      "一个事件对象",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "父组件拥有 text 状态，并把它传给两个子组件。输入变化更新该状态，因此 Mirror 收到字符串 a。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```\n\n用户勾选该框后，以下哪项正确？",
    "options": [
      "on 保持 false，因为 checked 是固定不变的",
      "DOM 发生变化，但 React 状态不变",
      "on 变为 true，且复选框保持勾选状态",
      "React 抛出错误，因为复选框不能受控"
    ],
    "correctIndex": 2,
    "explanation": "change 处理函数把 e.target.checked 复制到状态中。下一次渲染通过 checked 传回 true，使该复选框保持受控。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\n```\n\n点击一次后，会出现什么文本？",
    "options": [
      "b",
      "a,b",
      "什么都不出现",
      "a"
    ],
    "correctIndex": 0,
    "explanation": "filter 返回一个不含被移除值的新数组。按钮用剩余的标签 b 重新渲染。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "```\nconst Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\n```\n\nn 变化后，row 还会再次被记录吗？",
    "options": [
      "会，因为 onClick 每次渲染都是新函数",
      "不会，因为 React.memo 会忽略函数 props",
      "不会，因为按钮文本没有变化",
      "会，仅在生产构建中会"
    ],
    "correctIndex": 0,
    "explanation": "每次父组件渲染都会创建一个新的内联箭头函数，因此已 memo 化的子组件看到的是变化了的 prop。它会再次渲染并记录 row。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "memoization",
      "useCallback"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\n```\n\n点击一次后，会显示什么，read 又发生了什么变化？",
    "options": [
      "显示 0，且 read 保持同一身份",
      "显示 0，且 read 变为 undefined",
      "显示 1，且 read 是捕获了 1 的新函数",
      "显示 1，且 read 保持第一次渲染的身份"
    ],
    "correctIndex": 2,
    "explanation": "由于 n 是依赖项，改变 n 会创建新的回调。新函数闭包捕获了更新后的值 1。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "```\nasync function Page() {\n  return <ClientButton label=\"save\" />;\n}\n```\n\n如果 ClientButton 是客户端组件，以下哪点为真？",
    "options": [
      "Page 也必须使用 useState",
      "ClientButton 模块必须被标记为客户端代码，并可以使用处理函数",
      "ClientButton 不能接收字符串 props",
      "Page 必须自己调用 hydrateRoot"
    ],
    "correctIndex": 1,
    "explanation": "使用客户端交互性的组件必须进入客户端图谱，通常用 use client 指令标记。它仍可从服务器组件接收可序列化的 props。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "components"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\n```\n\n这里 useId 有什么用？",
    "options": [
      "它让标签文本更短",
      "它替换了 htmlFor 属性",
      "它防止该字段水合",
      "它生成在水合时能与客户端匹配的 id"
    ],
    "correctIndex": 3,
    "explanation": "useId 在服务器和客户端渲染之间生成稳定的 id，用于无障碍属性。这能避免水合期间 htmlFor 值不一致。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "ssr"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\n```\n\nhydrateRoot 对已有标记做了什么？",
    "options": [
      "在不重建 DOM 的情况下添加 React 事件处理函数和组件状态",
      "创建一个全新的 HTML 文档",
      "创建通往服务器的 portal",
      "创建一个构建时的包"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot 把 React 附加到已有的服务器 HTML，使处理函数和状态生效。当标记匹配时，它不会替换整个 DOM。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "```\nawait act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\n```\n\n为什么使用异步 act？",
    "options": [
      "为了阻止任何状态更新发生",
      "为了在服务器上渲染 HTML",
      "为了在断言前等待由异步更新触发的 React 工作完成",
      "为了创建一个新的 React 根"
    ],
    "correctIndex": 2,
    "explanation": "异步 act 会等待由基于 Promise 的更新调度的 React 工作完成。随后断言在已提交的 UI 可用后运行。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "state"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\n```\n\n为什么把 setQ 放在过渡之外？",
    "options": [
      "处理函数内的状态更新会被忽略",
      "过渡只接受数字状态",
      "输入框必须是非受控的",
      "输入的值应紧急更新，而列表工作可被打断"
    ],
    "correctIndex": 3,
    "explanation": "打字需要紧急更新，以使输入框立即响应。昂贵的派生列表可以是非紧急的，并被更新的输入打断。",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\n```\n\n显示 busy 期间，哪一页的内容仍可能已提交？",
    "options": [
      "仅第 2 页",
      "旧的第 1 页 UI",
      "一页空白页面",
      "没有任何 UI"
    ],
    "correctIndex": 1,
    "explanation": "过渡在准备新状态期间保持先前已提交的 UI 可见。旧的第 1 页内容在第 2 页提交之前仍可保留。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "```\nfunction Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\n```\n\nReact DevTools 对 Card 可以显示什么？",
    "options": [
      "它的 props、当前状态和 Hook",
      "仅最终的 HTML 字符串",
      "仅应用的网络载荷",
      "仅 CSS 级联"
    ],
    "correctIndex": 0,
    "explanation": "React DevTools 列出各组件，并可检查 props、状态和 Hook 值。选择 Card 会显示 title 和当前的 open 状态。",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "state"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <h1>v1</h1>;\n}\n```\n\n当 Vite 开发服务器正在运行时，你把返回的文本编辑为 v2。\n通常会发生什么？",
    "options": [
      "必须手动重启浏览器",
      "整个操作系统会重新加载",
      "Fast Refresh 会在不整页重新加载的情况下更新该组件",
      "在生产构建之前，该编辑会被忽略"
    ],
    "correctIndex": 2,
    "explanation": "Vite HMR 与 React Fast Refresh 会在开发期间就地应用组件编辑。这类更新通常会保留组件状态。",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "rendering"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <p>hello</p>;\n}\n```\n\n当 Vite 为生产环境构建该应用时，会生成什么？",
    "options": [
      "仅组件的 JSON 描述",
      "单个服务器组件载荷",
      "一个新的浏览器实例",
      "可以部署的优化静态资源"
    ],
    "correctIndex": 3,
    "explanation": "Vite 生产构建会编译并把该应用打包为优化的静态资源。这些文件可由静态托管服务提供。",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\n点击 hi 后，parent 会被记录吗？",
    "options": [
      "不会，因为 p 的 DOM 节点在 div 之外",
      "不会，因为 portal 会阻止所有事件",
      "会，因为事件沿 React 树冒泡",
      "仅在整页重新加载后会"
    ],
    "correctIndex": 2,
    "explanation": "p 元素被放进 document.body，但 Modal 在 React 树中仍是 div 的子元素。点击事件沿该 React 层级冒泡。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
    {
    "id": 290,
    "type": "practical",
    "question": "```\nclass Boundary extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  reset = () => this.setState({ failed: false });\n  render() { return this.state.failed ? <button onClick={this.reset}>retry</button> : this.props.children; }\n}\nfunction Panel({ fail }) { if (fail) throw new Error(\"boom\"); return <p>ok</p>; }\nfunction App() {\n  const [fail, setFail] = React.useState(true);\n  return <><button onClick={() => setFail(false)}>fix</button><Boundary><Panel fail={fail} /></Boundary></>;\n}\n```\n\n点击 \"fix\" 然后点击 \"retry\" 后，界面会渲染什么？",
    "options": [
      "一直显示 fallback，直到页面重新加载",
      "重新渲染 Panel，因为重置边界 state 清除了错误，且 Panel 现在可以正常渲染",
      "再次显示 fallback，因为失败过一次的边界永远不能再渲染子元素",
      "什么都不渲染，因为改变 fail 会卸载边界"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError 会将边界切换到其 fallback。点击 retry 清除该 state 后，React 会再次渲染子元素；由于 fail 现在为 false，Panel 会渲染 \"ok\" 而不是抛出错误。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\nfunction Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\n```\n\n在 B 内渲染 Bad 时会显示什么？",
    "options": [
      "仍然会显示子组件的输出",
      "fallback",
      "出现未被捕获的错误且没有 UI",
      "什么都不显示"
    ],
    "correctIndex": 1,
    "explanation": "后代在渲染期间抛出错误后，getDerivedStateFromError 会更新边界的状态。随后边界渲染它的 fallback UI。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\n```\n\n包裹在 StrictMode 中时，开发环境初始挂载时 render 会被记录多少次？",
    "options": [
      "零次",
      "一次",
      "两次",
      "四次"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode 在开发环境中双重调用渲染函数，以暴露不纯的渲染。生产环境不会执行这额外的渲染。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\n开发环境 StrictMode 下，初始挂载时会记录什么？",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode 在开发环境中模拟卸载和重新挂载。effect 的 setup 运行、cleanup 运行，然后 setup 再次运行。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\n```\n\n在 React 18 中，超时会引起多少次渲染？",
    "options": [
      "一次",
      "两次",
      "三次",
      "零次"
    ],
    "correctIndex": 0,
    "explanation": "React 18 的自动批处理同样覆盖 setTimeout 回调。两个更新会一起处理，最终值为 2。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
    {
    "id": 295,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => setTimeout(() => { setN(x => x + 1); setN(x => x + 1); }, 0);\n  return <button onClick={click}>{n}</button>;\n}\n```\n\n在 React 18 或更高版本中，定时器运行后显示什么数字，两次更新会引起多少次渲染？",
    "options": [
      "1，因为第二次更新覆盖了第一次",
      "2，但组件渲染两次，每次更新一次",
      "2，一次批量渲染后，因为 React 18+ 在定时器中也会批量更新",
      "0，直到再次点击按钮"
    ],
    "correctIndex": 2,
    "explanation": "React 18 的自动批量处理适用于定时器、Promise 和原生处理函数，而不仅是 React 事件处理函数。两个函数式更新器组合为 2，并作为一次批量渲染刷新。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\n```\n\n初始挂载时，Profile 读取了一个挂起的 promise。会渲染什么？",
    "options": [
      "loading",
      "一个空的 Profile",
      "先前的个人资料 UI",
      "一条错误消息"
    ],
    "correctIndex": 0,
    "explanation": "初始挂载时没有先前的内容可保留，因此 Profile 挂起期间 Suspense 会显示它的 fallback。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\nimport 解析完成后，Suspense 会渲染什么？",
    "options": [
      "永远显示 loading",
      "导入的 Chart 组件",
      "一个新的错误边界",
      "直到有点击前什么都不显示"
    ],
    "correctIndex": 1,
    "explanation": "懒加载器解析为带有默认组件导出的模块。随后 React 渲染该组件并隐藏 fallback。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\n```\n\n会渲染出哪两个文本？",
    "options": [
      "light 和 dark",
      "dark 和 blue",
      "blue 和 blue",
      "light 和 blue"
    ],
    "correctIndex": 1,
    "explanation": "每次 useContext 调用都会读取其上方最近的匹配 Provider。第一个 Child 看到 dark，嵌套的 Child 看到 blue。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "```\nfunction Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\n```\n\n如果 ids 重排，每个 Item 的状态会怎样？",
    "options": [
      "所有状态都会丢失",
      "状态仅移动到第一个位置",
      "状态跟随数组索引",
      "由于 key 稳定，状态会留在同一个 id 上"
    ],
    "correctIndex": 3,
    "explanation": "稳定的 key 让 React 能在重排后识别同一个组件实例。每个 Item 的状态会跟随其 id 而不是位置。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\n```\n\n在测试中，应该用什么来包裹点击并让过渡完成？",
    "options": [
      "Suspense",
      "createPortal",
      "act",
      "React.memo"
    ],
    "correctIndex": 2,
    "explanation": "act 包裹交互，使 React 在断言前刷新由此产生的新状态更新和 effect。过渡异步完成时，应使用它的异步形式。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "concurrent-react"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "当函数组件返回 undefined，而不是 JSX、null 或 fragment 时，会发生什么？",
    "options": [
      "它会渲染出可见的单词 undefined",
      "React 会抛出错误，因为组件必须返回有效的 React 节点，例如元素、字符串、数组、fragment 或 null",
      "它会渲染一个空文本节点，并保留之前的 UI",
      "它会返回上一次成功渲染的输出"
    ],
    "correctIndex": 1,
    "explanation": "组件可以返回 null 来什么都不渲染，但 undefined 不是有效的返回值，因此 React 会抛出错误，而不是将其视为空。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "rendering"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "如何为 JSX 子元素编写注释？",
    "options": [
      "在 JSX 标记内部的该行前面加上 //",
      "直接在 JSX 标签之间使用 HTML 注释",
      "在标签属性内部添加 CSS 注释",
      "将其包裹在大括号中作为 JavaScript 表达式注释，例如 {/* note */}"
    ],
    "correctIndex": 3,
    "explanation": "JSX 子元素是标记，而不是普通 JavaScript，因此 JS 注释必须放在大括号的表达式容器内。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "哪一对属性名遵循 React 的驼峰命名约定，而不是 HTML 的拼写？",
    "options": [
      "class 和 for",
      "htmlFor 和 tabIndex",
      "onclick 和 onchange",
      "stroke-width 和 clip-path"
    ],
    "correctIndex": 1,
    "explanation": "React 会将 htmlFor 和 tabIndex 等驼峰命名的 JSX props 映射到其 DOM 属性。全小写的处理函数名称和带连字符的 SVG 名称必须改用 React prop 的拼写。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "在 function Panel({ title = '' }) { ... } 中，何时使用默认的 title？",
    "options": [
      "每当 title 是任何假值时，包括 null 和 ''",
      "每一次渲染时，并覆盖传入的 title",
      "仅当 title prop 为 undefined 时",
      "仅在第一次 state 更新之后"
    ],
    "correctIndex": 2,
    "explanation": "解构中的默认值在属性为 undefined 时生效。传入 null 或空字符串会保留所传入的那个值。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "子组件通过 props 接收一个 user 对象。如果子组件直接修改 user.name，哪项是正确的？",
    "options": [
      "子组件不应修改 props；父组件拥有数据，必须通过 state 更新创建新对象",
      "修改 props 是更新父组件的推荐方法",
      "因为对象变了，React 会自动重新渲染父组件",
      "这种修改无害，因为 React 会将 props 深层冻结"
    ],
    "correctIndex": 0,
    "explanation": "Props 是父组件传入的只读输入。修改它们会破坏数据流约定，而且不一定能触发重新渲染所需的父组件更新。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "immutable-updates"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "为什么事件处理函数在同一处理函数中调用 state setter 后，有时仍会记录旧值？",
    "options": [
      "Setter 按设计记录到过期的控制台",
      "处理函数闭包捕获了创建它的那次渲染的 state 快照",
      "事件处理函数在组件存在之前运行",
      "State setter 会同步更新局部变量"
    ],
    "correctIndex": 1,
    "explanation": "State 变量是某一次渲染的快照。调用 setter 会安排下一次渲染；当前的处理函数仍会看到它捕获的那个值。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "当 setter 接收的值与当前 state 在 Object.is 意义上相等时，React 可能做什么？",
    "options": [
      "它可能在判定 state 未变化后，跳过渲染后代",
      "它总是崩溃，因为相同的 state 是非法的",
      "它强制整页重新加载以应用该值",
      "它在比较之前将该值转换为字符串"
    ],
    "correctIndex": 0,
    "explanation": "React 使用 Object.is 比较 state，在未变化时可能跳过渲染，不过它仍可能先渲染组件本身一次再做判定。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "rendering"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "自 React 17 起，对于通过 createRoot 创建的树，合成事件的根级别监听器挂载在哪里？",
    "options": [
      "页面上每个 React 应用都挂在 document.body 上",
      "挂在该 React 树的根容器上",
      "在渲染时挂在每个独立的 DOM 节点内部",
      "仅挂在整页最外层的 HTML 元素上"
    ],
    "correctIndex": 1,
    "explanation": "React 将合成事件监听器挂在传给 createRoot 的根容器上，这也是 portal 值得注意的原因：它们的事件仍会沿 React 树传递。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "portals"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "在冒泡的处理函数层级中，event.target 和 event.currentTarget 分别描述什么？",
    "options": [
      "两者始终都描述拥有该处理函数的元素",
      "target 是处理函数拥有者；currentTarget 是最深的子元素",
      "currentTarget 仅在表单事件上可用",
      "target 是事件的起源节点；currentTarget 是处理函数正在运行的那个元素"
    ],
    "correctIndex": 3,
    "explanation": "Target 是事件的起源位置。在冒泡过程中，currentTarget 会随之变为当前正在执行其处理函数的每个元素。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "哪些 JSX 子元素值渲染的内容不可见？",
    "options": [
      "0 和空字符串",
      "NaN 和字符串 'false'",
      "包含 null 的数组",
      "null、undefined、true 和 false"
    ],
    "correctIndex": 3,
    "explanation": "React 会忽略 null、undefined 和布尔值，不将它们渲染为输出。数字和字符串，包括 0，则会渲染为文本。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "关于不同列表之间的 key 唯一性，哪项是正确的？",
    "options": [
      "Key 在整个应用范围内必须全局唯一",
      "每个 key 都必须是数字数据库 id",
      "Key 只需在同一列表中的同级元素之间唯一",
      "Key 必须与列表项文本一致"
    ],
    "correctIndex": 2,
    "explanation": "协调（reconciliation）比较的是同级元素，因此相同的 key 可以在不同的列表或子树中复用，不会冲突。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "为什么速记 fragment <> 不能在映射的列表中接收 key？",
    "options": [
      "速记形式不接受任何 props，因此带 key 的映射项需要 <Fragment key={...}>",
      "Fragment 从不能用在列表内部",
      "Key 只能放在 DOM 元素上，不能放在 fragment 上",
      "速记形式会自动生成 key"
    ],
    "correctIndex": 0,
    "explanation": "速记 fragment 不能接收属性。对于列表中带 key 的 fragment，请使用带 key prop 的显式 Fragment 组件。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "一个使用 defaultValue 的非受控输入框。如果父组件之后修改 defaultValue prop，会发生什么？",
    "options": [
      "每一次渲染时，输入框总是重置为新的默认值",
      "React 会抛出错误，因为 defaultValue 不可变",
      "该字段会自动变为受控",
      "挂载后显示的值不会更新，因为 DOM 拥有该字段"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue 只在非受控字段初次挂载时提供种子值。之后的变化会被忽略，从而保留用户编辑过的 DOM 值。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "React 的 textarea 和 select 元素与它们纯 HTML 的形式有何不同？",
    "options": [
      "Textarea 仍然要求标签之间有文本",
      "Select 使用 checked 属性标记选项",
      "React 对 textarea 使用带 onChange 的 value，而对 select 使用 value，而不是用 selected 标记的子 option",
      "两者都忽略 onChange，并会默认提交"
    ],
    "correctIndex": 2,
    "explanation": "React 将这些元素统一为围绕受控 value prop 的模式。Textarea 的初始文本来自 value，select 的选中项来自其 value prop。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "一个 Layout 组件渲染 <main>{children}</main>，使调用方可以提供任意页面内容。这属于哪种模式？",
    "options": [
      "通过基类的继承",
      "通过包含（containment）的组合",
      "将 state 提升到 Layout",
      "对页面内容进行记忆化（memoization）"
    ],
    "correctIndex": 1,
    "explanation": "包含即组合：Layout 不预先知道内容，并且提供了一个 children 插槽，供调用方填充。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "为什么表格行宜使用 fragment，而不用包裹的 <div>？",
    "options": [
      "Fragment 会在表格内部创建 shadow DOM",
      "React 总是会移除 div",
      "Fragment 会自动对表格行排序",
      "表格内部的 div 可能产生非法的 HTML 嵌套，而 fragment 不添加任何元素"
    ],
    "correctIndex": 3,
    "explanation": "React 会按字面渲染真实的 div，这可能破坏表格结构。Fragment 在不添加中间元素的情况下对单元格进行分组。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "为什么代码不应假设 props.children 始终是数组？",
    "options": [
      "JSX 总是会将 children 规范化为数组",
      "Children 只能包含组件元素",
      "Children 是不透明的：它可能是一个单独节点、字符串、数组或 fragment",
      "Children 是 DOM NodeList"
    ],
    "correctIndex": 2,
    "explanation": "React 传递 children 时不保证容器类型。需要迭代的代码应使用 React.Children 工具，而不是假设它是数组。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "哪句话正确地将 useState、useEffect、useContext、useRef、useMemo 和 useCallback 归类？",
    "options": [
      "useRef 和 useContext 是浏览器 API，不是 Hook",
      "只有 useState 和 useEffect 是真正的 Hook",
      "它们都由 JSX 运行时创建",
      "它们都是 React 提供的内置 Hook"
    ],
    "correctIndex": 3,
    "explanation": "这些都是 React 内置 Hook 之一。尽管各自用途不同，它们与自定义 Hook 一样遵守相同的 Hooks 规则。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "useState"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "在一次处理函数中运行了三个函数式更新：从 0 开始调用三次 setN(n => n + 1)。结果是什么？",
    "options": [
      "1，因为三者都读取相同的快照值 0",
      "3，因为每个更新函数都会接收上一个排队的结果",
      "错误，因为函数式更新不能排队",
      "0 与 3 之间的随机值"
    ],
    "correctIndex": 1,
    "explanation": "更新函数会被排队，并在下一次渲染时按顺序应用，每个更新函数接收最新排队的 state，而不是渲染快照。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "State 持有 { name: 'Ada', age: 30 }。调用 setUser({ name: 'Grace' }) 会将 state 替换为什么？",
    "options": [
      "{ name: 'Grace', age: 30 }，因为对象会被自动合并",
      "只有 { name: 'Grace' }；age 会被丢弃，因为 setter 是替换而非合并",
      "错误，因为不允许部分对象",
      "带有 name 就地修改的旧对象"
    ],
    "correctIndex": 1,
    "explanation": "useState 的 setter 会替换整个值。要保留未改动的字段，请将先前的对象展开到新对象中。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "immutable-updates"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "一个 effect 声明为 useEffect(() => { sync(); })，且没有依赖数组。它何时运行？",
    "options": [
      "仅在挂载时",
      "仅当 props 变化时",
      "在每次提交渲染之后",
      "在渲染期间、DOM 提交之前"
    ],
    "correctIndex": 2,
    "explanation": "没有依赖数组时，React 会在每次渲染提交后运行该 effect，并在下一次运行前执行任何清理。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "在 React 的心智模型中，useEffect 的主要工作是什么？",
    "options": [
      "在渲染期间计算派生的渲染输出",
      "与外部系统同步，例如订阅、定时器或 DOM API",
      "代替 props 充当全局存储",
      "仅在服务器渲染期间运行"
    ],
    "correctIndex": 1,
    "explanation": "Effect 将 React 与其渲染输出之外的系统连接起来，并且必须在依赖变化或组件卸载时清理它所建立的一切。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "custom-hooks"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "同一实例多次重新渲染时，useRef 返回的对象有何特点？",
    "options": [
      "每次渲染都会创建一个全新的 ref 对象",
      "React 为该实例返回相同的 ref 对象标识",
      "每当 props 变化时都会重建 ref",
      "Ref 对象会在不同实例之间共享"
    ],
    "correctIndex": 1,
    "explanation": "useRef 为每个组件实例创建一个稳定的可变盒子。尽管第一次渲染的参数在之后被忽略，其标识仍保持不变。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "在点击处理函数中写入 ref.current = 5 会改变存储的值，但它本身不会做什么？",
    "options": [
      "更新 ref 盒子以供后续读取",
      "运行依赖于该 ref 的 effect",
      "将值持久化到全局存储中",
      "安排一次重新渲染来显示新值"
    ],
    "correctIndex": 3,
    "explanation": "Ref 是可变的逃生通道，而不是响应式 state。在渲染期间读取 ref.current 会显示最后写入的内容，但写入它不会触发渲染。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "useMemo(factory, [user]) 在之后的渲染中重新运行了 factory，尽管 user 看起来相等。最可能发生了什么？",
    "options": [
      "user 依赖是一个新的对象标识，因此 Object.is 比较失败",
      "React 对对象会忽略依赖数组",
      "useMemo 会自动对普通对象进行深比较",
      "只要存在 state，factory 就总是会重新运行"
    ],
    "correctIndex": 0,
    "explanation": "依赖按项用 Object.is 比较。新创建的对象永远不会与先前的对象在 Object.is 意义上相等，因此缓存值会被重新计算。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "useMemo 的 factory 会在组件的第一次渲染时运行吗？",
    "options": [
      "不会。它只在依赖首次变化后运行",
      "会。它计算该次渲染的值，并可能将其缓存以供后续渲染使用",
      "仅在开发环境的 Strict Mode 中运行",
      "仅当组件重新渲染时运行"
    ],
    "correctIndex": 1,
    "explanation": "useMemo 在第一次渲染时会像任何其他 Hook 逻辑一样进行计算。缓存只对后续依赖未变化的渲染有帮助。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "rendering"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "父组件将 useCallback 的结果传给一个依赖未变化的被记忆化子组件。子组件要跳过渲染，还需要什么额外条件？",
    "options": [
      "子组件必须被 React.memo 包裹（或以其他方式跳出），且其其他 props 必须保持相等",
      "仅 useCallback 就能阻止所有后代渲染",
      "父组件也必须被记忆化",
      "该回调不能接收任何参数"
    ],
    "correctIndex": 0,
    "explanation": "useCallback 只稳定函数标识。未被记忆化的子组件仍会随父组件重新渲染，白白浪费了稳定的 prop。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "const read = useCallback(() => count, []) 在 count 为 10 时创建。count 变为 20 后，read() 返回什么？",
    "options": [
      "10，因为空依赖的回调永远捕获第一次渲染的 count",
      "20，因为闭包总是能看到最新 state",
      "错误，因为空依赖是无效的",
      "来自父组件的当前 prop 值"
    ],
    "correctIndex": 0,
    "explanation": "空依赖数组意味着该回调只创建一次，并保留第一次渲染捕获的变量；如果它读取变化的 state，就会产生过期闭包。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "useState"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "关于 useReducer 返回的 dispatch 函数，哪项是正确的？",
    "options": [
      "在该 Hook 实例的多次重新渲染之间，其标识是稳定的",
      "每当 action 类型变化时，其标识都会变化",
      "会为每个 action 载荷创建新的 dispatch",
      "它仅在类组件中稳定"
    ],
    "correctIndex": 0,
    "explanation": "React 保证 dispatch 的标识稳定，因此可以从依赖数组中省略它，并将其向下传递而不破坏记忆化。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "hooks"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "传给 useReducer 的 reducer 收到 action 时应该做什么？",
    "options": [
      "修改先前的 state 并返回它",
      "在归约期间发起网络请求",
      "纯粹地计算并返回下一步 state，不带副作用",
      "调用组件的 setter 来存储结果"
    ],
    "correctIndex": 2,
    "explanation": "Reducer 必须是纯函数：传入相同的 state 和 action，得到相同的下一步 state。获取数据或定时器等副作用属于 effect 或事件处理函数。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "createContext(value) 给出的默认值在何时被 useContext 使用？",
    "options": [
      "仅当消费者上方不存在匹配的 Provider 时",
      "每当最近的 Provider 传入 undefined 时",
      "即使在 Provider 内部，第一次渲染时也使用",
      "每当消费者重新渲染时"
    ],
    "correctIndex": 0,
    "explanation": "默认参数是缺少 Provider 时的后备值。在 Provider 内部，消费者接收的是 Provider 的值。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "两个组件各自调用 useCounter()。它们的计数器 state 之间有何关系？",
    "options": [
      "两个组件共享 Hook 中存储的一个计数器",
      "第二次调用会覆盖第一个组件的 state",
      "每次调用都拥有独立的 state；Hook 共享的是逻辑，而不是单个 state 实例",
      "只有两者使用相同的变量名时才共享 state"
    ],
    "correctIndex": 2,
    "explanation": "自定义 Hook 是按组件实例调用的函数。每次调用都会运行自己的 useState，因此共享的仅是可复用的逻辑。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "useId 返回类似 ':r0:' 的字符串。为什么该 id 用作原始 CSS 选择器时可能不便？",
    "options": [
      "HTML id 永远不能包含标点符号",
      "冒号在 HTML id 中合法，但在 CSS 选择器中必须转义",
      "React 禁止在任何选择器中使用该 id",
      "冒号会让该 id 每一次渲染都变化"
    ],
    "correctIndex": 1,
    "explanation": "生成的 id 是唯一且在水合（hydration）时稳定的，但 ':' 等字符在用于 querySelector 或样式表选择器时需要转义。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "useTransition 得到的 isPending === true 向 UI 传达了什么？",
    "options": [
      "该组件已卸载，必须显示错误",
      "一次过渡更新仍在处理中，因此先前的 UI 可能继续可见",
      "所有 state 更新都被永久阻塞",
      "应用正在服务器上渲染"
    ],
    "correctIndex": 1,
    "explanation": "Pending 标志表示一次非紧急的过渡尚未提交。界面常在保留当前内容的同时显示微妙的忙碌指示。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "哪种 Hook 调用位置遵循 Hooks 规则？",
    "options": [
      "在组件内早期返回之后",
      "在事件处理函数和回调内部",
      "在循环或条件块内部",
      "无条件地位于组件或自定义 Hook 的顶层"
    ],
    "correctIndex": 3,
    "explanation": "Hook 必须在每次渲染时以相同顺序运行。早期返回、条件、循环和嵌套函数都可能改变这一顺序。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "React 对渲染函数有何纯度要求？",
    "options": [
      "它可以随意修改 props 和现有 state",
      "它应在渲染期间发起网络请求",
      "给定相同的 props 和 state，它不带副作用、不修改现有数据地返回相同的元素",
      "它必须直接返回 DOM 节点"
    ],
    "correctIndex": 2,
    "explanation": "渲染应是 UI 的纯计算。React 可能会渲染、丢弃或重复某些工作，因此渲染期间的副作用和修改会引发 bug。",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "某个位置上的 div 被替换为带有相同子元素和 key 的 span。后代 state 会发生什么？",
    "options": [
      "旧子树会卸载且 state 会丢失，因为元素类型改变了",
      "因为位置未变，后代 state 会被保留",
      "React 会自动合并 div 与 span 的 state",
      "只有 DOM 标签会就地改变"
    ],
    "correctIndex": 0,
    "explanation": "协调按位置和类型匹配。改变类型会丢弃旧的 fiber 子树（包括其 state），并挂载一棵全新的子树。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "React 的 Fiber 架构在大型渲染期间有何作用？",
    "options": [
      "渲染总是阻塞主线程直至完成",
      "Fiber 将数据存储在数据库中",
      "只有类组件使用 Fiber",
      "工作可以被暂停、让出、恢复，或被更高优先级的更新放弃"
    ],
    "correctIndex": 3,
    "explanation": "Fiber 将渲染拆分为可中断的带优先级工作单元，使 React 在渲染大型树时仍能保持输入的响应速度。",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "react-dom 的 flushSync 在事件处理函数内部被调用时会做什么？",
    "options": [
      "它会禁用 state 更新直至下一个 tick",
      "它将该组件转换为 Server Component",
      "它会对处理函数进行记忆化，使其只运行一次",
      "它强制 React 在返回前同步刷新待处理的工作"
    ],
    "correctIndex": 3,
    "explanation": "flushSync 是同步提交更新的逃生通道。它适用于更新后测量 DOM 等场景，但滥用会损害性能。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Strict Mode 仅限开发环境的 effect 模拟如何暴露缺少的清理？",
    "options": [
      "它会以每秒一次运行 effect 且永不停",
      "它在开发环境中禁用所有 effect",
      "它会挂载、卸载并重新挂载 effect，使缺少清理产生可见的重复行为",
      "它将函数组件转换为类组件"
    ],
    "correctIndex": 2,
    "explanation": "Strict Mode 在开发环境中双重调用 effect，以暴露设置缺少匹配清理的 bug，例如泄漏的订阅或重复的定时器。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "通过 createPortal 渲染在带有 onClick 的 div 内部的按钮：点击它会运行哪些处理函数？",
    "options": [
      "只有 document 的处理函数运行，因为 portal 离开了该树",
      "portal 的 React 祖先的处理函数会运行，因为事件沿 React 树冒泡",
      "portal 子元素没有任何处理函数运行",
      "改为运行 DOM 容器的同级元素的处理函数"
    ],
    "correctIndex": 1,
    "explanation": "Portal 在 DOM 的其他地方渲染，但仍留在 React 组件树中，合成事件会沿该 React 层级传播。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "除了渲染后备 UI 之外，错误边界中的 componentDidCatch 通常还用于什么？",
    "options": [
      "获取导致错误的数据",
      "将错误和组件栈记录下来以便遥测",
      "自动重试失败的渲染",
      "在渲染期间设置 state"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError 切换到后备 UI，而 componentDidCatch 是向监控系统报告错误及其栈的位置。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "在面板加载期间要保持页面外壳可见，Suspense 边界应放在哪里？",
    "options": [
      "所有情况下都围绕整个应用根部",
      "放置在发生挂起的组件内部本身",
      "仅围绕发生挂起的面板，使周围布局保持已提交状态",
      "仅放在类错误边界中"
    ],
    "correctIndex": 2,
    "explanation": "粒度细的边界使未受影响的 UI 部分保持可交互，而最近的边界为被挂起的子树显示其后备内容。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "React.lazy 组件的独立代码块通常何时下载？",
    "options": [
      "当 lazy 组件首次渲染时（或其 import 以其他方式被触发时），不一定在初始包加载时",
      "总是在初始 HTML 请求期间",
      "当用户悬停页面上的任何链接时",
      "仅在整页重新加载之后"
    ],
    "correctIndex": 0,
    "explanation": "lazy 包裹动态 import，使打包工具将该组件拆分为自己的代码块，在 Suspense 之后的首次渲染需要它时获取。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "为什么要将经常变化的值与很少变化的值拆分到不同的 context 中？",
    "options": [
      "使 React 可以完全跳过 Provider 的渲染",
      "使很少变化的值的消费者不会在频繁变化的值改变时重新渲染",
      "因为一个 context 只能持有单个值",
      "因为 context 值存储在 localStorage 中"
    ],
    "correctIndex": 1,
    "explanation": "Provider 变化会使其消费者重新渲染。拆分 context 缩小了每类更新所影响的消费者范围。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "在 React 19 中，回调 ref 可以返回什么来在卸载时定义清理？",
    "options": [
      "仅一个布尔标志",
      "一个新的 DOM 元素",
      "一个清理函数，React 会在拆除时调用它，而不是以 null 调用该回调",
      "一个在卸载时解析的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "React 19 的回调 ref 可以返回清理函数。当元素卸载或回调变化时，React 会运行该函数，作为以 null 调用这一约定的替代。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "State 提升到父组件时，子组件如何更新它？",
    "options": [
      "子组件通过 ref 给父组件 state 赋值",
      "子组件默认派发 DOM CustomEvent",
      "父组件传入一个回调 prop，子组件以新值调用它",
      "子组件导入并修改父组件的变量"
    ],
    "correctIndex": 2,
    "explanation": "提升 state 意味着共同所有者持有值和 setter 逻辑，向下传递值，并传一个回调供子组件请求变更。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "为什么 React 对没有 onChange 或 readOnly 的 <input value={x} /> 发出警告？",
    "options": [
      "因为 value 必须始终是数字",
      "该字段是受控的但没有任何改变它的办法，因此表现得像只读",
      "因为受控输入不能有初始值",
      "因为 React 要求改用 defaultValue"
    ],
    "correctIndex": 1,
    "explanation": "将 value 与 onChange 配对可使字段可编辑。没有任何变更处理函数时 React 会警告，因为用户输入无法更新受控值。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "哪个更新以不可变方式重命名数组 state 中的第二项？",
    "options": [
      "items[1].name = 'New'; setItems(items)",
      "setItems(items.push({ name: 'New' }))",
      "setItems(items.map((it, i) => i === 1 ? { ...it, name: 'New' } : it))",
      "Object.assign(items[1], { name: 'New' })"
    ],
    "correctIndex": 2,
    "explanation": "map 会创建新数组，并仅为变更的项创建新对象，其他引用保持不变，有利于 React 的变更检测。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "在 memo(Component, arePropsEqual) 中，arePropsEqual 何时返回 true？",
    "options": [
      "True 表示 props 不同，因此 React 必须重新渲染",
      "True 会强制该组件卸载",
      "True 表示 props 被视为相等，因此 React 可以跳过重新渲染",
      "返回值会被用作新的 props"
    ],
    "correctIndex": 2,
    "explanation": "自定义比较回答的是“它们是否相等？”返回 true 告诉 React 可以复用先前的输出；false 则触发重新渲染。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "渲染出的按钮的 title 属性是什么？\n\n```\nfunction F() {\n  const base = { title: 'Save', disabled: true };\n  return <button {...base} title=\"Send\">Go</button>;\n}\n```",
    "options": [
      "Save，因为展开的 props 总是胜出",
      "错误，因为重复的 props 是非法的",
      "Send，因为展开之后的显式 title prop 覆盖了展开的值",
      "undefined，因为 disabled 移除了 title"
    ],
    "correctIndex": 2,
    "explanation": "后面的 prop 对同一属性的胜过早先展开的值，因此 title=\"Send\" 替换了展开的 title。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "span 包含什么？\n\n```\nfunction Tag({ label = 'New' }) {\n  return <span>{label}</span>;\n}\n<Tag label={null} />\n```",
    "options": [
      "New，因为 null 会触发默认值",
      "文本 null",
      "什么都看不到，因为 null 会渲染为空",
      "因为传入 null 而报错"
    ],
    "correctIndex": 2,
    "explanation": "解构默认值只对 undefined 生效。null 会被原样传递，并渲染为空。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "conditional-rendering"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "这个段落收到什么行内样式？\n\n```\n<p style={{ backgroundColor: 'navy', fontWeight: 700 }}>Hi</p>\n```",
    "options": [
      "一个名为 backgroundColor 的 CSS 类",
      "错误，因为样式中的数字无效",
      "将 backgroundColor 设为字面自定义属性",
      "background-color 为 navy 且字体加粗"
    ],
    "correctIndex": 3,
    "explanation": "React 将驼峰样式键转换为 CSS 属性，并在数值需要单位时追加 px；fontWeight 会被判定为无单位属性。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "div 内部出现什么文本？\n\n```\nfunction F() {\n  const count = 3;\n  return <div>{count && <b>Ready</b>}</div>;\n}\n```",
    "options": [
      "仅 Ready，因为 && 会丢弃左值",
      "什么都没有，因为 count 不是布尔值",
      "3Ready，因为 3 是真值，所以元素在数字 3 之后渲染",
      "错误，因为数字不能是 JSX 子元素"
    ],
    "correctIndex": 2,
    "explanation": "&& 表达式只有在左值为真时才求值为右值，而这里左值 3 本身也会作为子元素渲染。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "当 videos = [] 时渲染哪些列表？\n\n```\nfunction Feed({ videos }) {\n  return videos.length ? <ul>{videos.map(v => <li key={v.id}>{v.title}</li>)}</ul> : <p>Empty</p>;\n}\n```",
    "options": [
      "一个没有后备内容的空 <ul>",
      "<p>Empty</p>，因为三元表达式采取了后备分支",
      "对空数组调用 map 时报错",
      "数字 0"
    ],
    "correctIndex": 1,
    "explanation": "对空数组而言长度检查为假值，因此三元表达式渲染 Empty 段落，而不是列表。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "该列表渲染出什么文本？\n\n```\nfunction Names() {\n  return <ul>{['Ana','Bo','Cy'].filter(n => n.length > 2).map(n => <li key={n}>{n}</li>)}</ul>;\n}\n```",
    "options": [
      "Ana 和 Cy",
      "Ana、Bo 和 Cy",
      "仅 Bo",
      "仅 Cy"
    ],
    "correctIndex": 0,
    "explanation": "filter 保留长度大于两个字符的名称，剩下 Ana 和 Cy，map 再将它们渲染为列表项。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "该表单在没有 preventDefault 的情况下提交时会发生什么？\n\n```\nfunction F() {\n  return <form onSubmit={() => console.log('saved')}><button>Save</button></form>;\n}\n```",
    "options": [
      "仅运行日志；React 总是会阻止默认行为",
      "表单无效，React 会阻止提交",
      "处理函数记录 saved，浏览器的默认提交/导航也会发生",
      "什么都不发生，因为 button 没有 type"
    ],
    "correctIndex": 2,
    "explanation": "React 不会替你调用 preventDefault。没有它时，浏览器会执行默认表单提交，可能导致页面重载。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "用户勾选了最初未勾选的框后，checked 变为什么？\n\n```\nfunction Box() {\n  const [on, setOn] = useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```",
    "options": [
      "复选框给出的字符串 'on'",
      "false，因为 checked props 永不改变",
      "true，从 e.target.checked 读取",
      "提交之前为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "复选框的变更事件中，target.checked 给出新的布尔值，它会更新受控的 checked prop。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "对于这些子元素，Children.toArray 返回多少项？\n\n```\nimport { Children } from 'react';\nfunction Count(props) {\n  return <div>{Children.toArray(props.children).length}</div>;\n}\n<Count>{null}<i key=\"a\" />{false}</Count>\n```",
    "options": [
      "3，计入每个位置",
      "2，计入 null 但不计入 false",
      "1，因为 toArray 会省略 null 和布尔子元素",
      "0，因为 Children 工具会拒绝 null"
    ],
    "correctIndex": 2,
    "explanation": "Children.toArray 会将子元素规范化为数组，同时丢弃 null 和 false 等空值。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "<Panel start={7} />，随后父组件以 start={9} 重新渲染。state 中保留哪个值？\n\n```\nfunction Panel({ start }) {\n  const [value] = useState(start);\n  return <span>{value}</span>;\n}\n```",
    "options": [
      "9，因为 state 跟踪最新的 prop",
      "7，因为 useState 只在初次挂载时使用其参数",
      "错误，因为 props 不能为 state 提供种子值",
      "0，因为 useState 忽略参数"
    ],
    "correctIndex": 1,
    "explanation": "初始值参数只在组件实例挂载时使用。之后的 prop 变化不会重新为已有 state 提供种子值。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "props"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "从 n = 5 开始，定时器触发后 n 是什么？\n\n```\nfunction C() {\n  const [n, setN] = useState(5);\n  const later = () => setTimeout(() => { setN(n + 1); setN(n + 1); }, 10);\n  return <button onClick={later}>{n}</button>;\n}\n```",
    "options": [
      "6，因为两次调用都使用捕获的 n = 5",
      "7，因为排队的更新会累加",
      "5，因为定时器不能设置 state",
      "错误，因为定时器中无法使用 setState"
    ],
    "correctIndex": 0,
    "explanation": "定时器回调捕获了已渲染的 n，因此两次直接值更新都会排队 6。需要函数式更新才能累加两次。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "挂载时以及点击一次之后，记录的日志是什么？\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    console.log('run ' + n);\n    return () => console.log('clean ' + n);\n  }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "run 0, run 1, clean 1",
      "clean 0, run 0, run 1",
      "run 0, clean 0, run 1",
      "仅 run 0，直到卸载"
    ],
    "correctIndex": 2,
    "explanation": "当 n 变化时，React 会先运行先前的清理（闭包捕获 n = 0），再以 n = 1 再次运行 effect。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "在非 StrictMode 应用中，前两次已提交渲染期间，该 effect 记录日志的次数是多少？\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => console.log('commit'));\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "两次，每次提交后一次",
      "一次，仅在挂载时",
      "开发环境中为零次",
      "每个 state 变量一次"
    ],
    "correctIndex": 0,
    "explanation": "没有依赖数组时，effect 在每次已提交的渲染后运行，因此挂载和点击更新都会产生一条日志。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "一个按钮把 r.current = setInterval(tick, 1000) 存入 ref，并在卸载时由清理清除 r.current 的那个 interval。卸载后会发生什么？",
    "options": [
      "因为 ref 能在卸载后存活，tick 会继续",
      "React 会自动清除曾经创建的每个 interval",
      "不会再运行 tick，因为清理清除了保存的 interval id",
      "该组件会重新渲染以停止定时器"
    ],
    "correctIndex": 2,
    "explanation": "把 id 保存在 ref 中，使 effect 的清理在组件卸载时能精确清除那个 interval。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "父组件 state tick 变化两次，而 a 保持 4。compute 运行多少次？\n\n```\nfunction C({ a }) {\n  const [tick, setTick] = useState(0);\n  const v = useMemo(() => compute(a), [a]);\n  return <button onClick={() => setTick(t => t + 1)}>{v}:{tick}</button>;\n}\n```",
    "options": [
      "三次，每次渲染一次",
      "零次，直到 a 改变",
      "两次，因为 tick 变了",
      "一次，在第一次渲染时"
    ],
    "correctIndex": 3,
    "explanation": "依赖 a 从不变化，因此在父组件触发的重新渲染中，useMemo 返回缓存值。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "state"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "被记忆化的 Row 每次渲染都收到内联创建的 onGo。父组件递增无关的 state 后，会发生什么？",
    "options": [
      "Row 会重新渲染，因为该内联函数每次都是一个新的 prop 标识",
      "Row 总会跳过，因为 memo 会比较函数体",
      "Row 会卸载，因为函数不能是 prop",
      "React 会警告并移除该 prop"
    ],
    "correctIndex": 0,
    "explanation": "记忆化用 Object.is 比较 prop 引用。新创建的箭头函数即使行为相同，也会使 memo 失效。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "从 20 开始派发 { type: 'add', amount: 5 } 后，渲染的数字是什么？\n\n```\nfunction r(s, a) { return a.type === 'add' ? s + a.amount : s; }\nfunction C() {\n  const [total, dispatch] = useReducer(r, 20);\n  return <button onClick={() => dispatch({ type: 'add', amount: 5 })}>{total}</button>;\n}\n```",
    "options": [
      "25",
      "仅 5",
      "20，因为载荷会被忽略",
      "错误，因为 action 必须是字符串"
    ],
    "correctIndex": 0,
    "explanation": "action 对象到达 reducer，reducer 将其 amount 载荷加到当前 state 上。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Reducer 对未知 action 返回相同的 state。派发该未知 action 后 UI 显示什么？",
    "options": [
      "0，因为未知 action 会重置 state",
      "与之前相同的值，因为 reducer 返回了未变化的 state",
      "action 类型的字符串",
      "reducer 抛出的错误"
    ],
    "correctIndex": 1,
    "explanation": "返回先前的 state 表示该 action 无变化，因此渲染值保持不变。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "位于 Provider value={n} 内部的计数器从 8 开始。provider 的按钮将 n 递增到 9 后，消费者显示什么？",
    "options": [
      "9，通过 useContext 从最近的 Provider 读取",
      "8，直到消费者重新挂载",
      "错误，因为 Provider 值是静态的",
      "改变它的 action 的文本"
    ],
    "correctIndex": 0,
    "explanation": "Provider 在重新渲染时发布新值，其下方的 useContext 消费者会读取最新值。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "useWindowWidth 在 Header 和 Sidebar 中都被调用。如果窗口调整大小，有多少个独立的 Hook 订阅会更新？",
    "options": [
      "存储在 Hook 内部的一个共享值",
      "零个，因为自定义 Hook 不能订阅",
      "两次单独调用各自维护自己的 state 和 effect 订阅",
      "只有第一个调用方的值会更新"
    ],
    "correctIndex": 2,
    "explanation": "自定义 Hook 共享的是代码，不是 state。每个调用该 Hook 的组件都有自己的 state，并运行自己的 effect。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "两个字段各自渲染 id = useId() 以及带有 aria-describedby={`${id}-hint`} 的输入框。这两个 describedby 值有何特点？",
    "options": [
      "它们是相同的空字符串",
      "它们都等于 'hint'",
      "它们不同，因为每次 useId 调用都会为该实例生成唯一 id",
      "React 会抛错，因为 id 不能套模板"
    ],
    "correctIndex": 2,
    "explanation": "useId 按调用点和实例生成唯一且稳定的 id，因此给它加后缀后，组合值仍然互不相同。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "当 useTransition 对缓慢的列表更新报告 pending 时，该模式会保留哪部分内容以便展示？",
    "options": [
      "过渡完成前整屏空白",
      "先前的列表内容，用 pending 显示忙碌指示",
      "错误边界的后备内容",
      "仅 pending 布尔值的文本"
    ],
    "correctIndex": 1,
    "explanation": "过渡会让当前 UI 保持已提交状态，同时准备非紧急更新，因此 pending 通常显示为旧内容上的微妙指示。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "该组件先以 user = null 渲染，之后 user 变为对象。会发生什么？\n\n```\nfunction Profile({ user }) {\n  if (!user) return <p>Guest</p>;\n  const [tab, setTab] = useState('posts');\n  return <p>{tab}</p>;\n}\n```",
    "options": [
      "先渲染 Guest，然后干净地渲染 posts",
      "在 user 存在之前就渲染 tab",
      "什么都不发生，早期返回会禁用 Hook",
      "React 会报告 Hook 顺序问题，因为第一次渲染时跳过了 useState"
    ],
    "correctIndex": 3,
    "explanation": "早期返回意味着该 Hook 不会在每次渲染时都被调用，违反了 Hooks 规则，并会在分支翻转时破坏 Hook 顺序。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useState"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "key 为 'a' 的 Counter 已被点击到 2。父组件把 key 改为 'b'。重新挂载的 Counter 显示什么？",
    "options": [
      "2，因为 key 只影响样式",
      "错误，因为 key 不能变化",
      "先前的文本，直到下一次点击",
      "0，因为新 key 创建了带全新 state 的新组件实例"
    ],
    "correctIndex": 3,
    "explanation": "同一位置上改变 key 会告诉 React 这是一个不同实例，因此旧 state 会被丢弃，并使用初始 state。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "useState"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "State 是 { count: 1 }。处理函数把 state.count 修改为 9，并以相同引用调用 setState(state)。更新尝试后显示什么？",
    "options": [
      "9，因为修改会被自动检测",
      "仍显示上次已提交渲染的 1，因为 React 对相同引用跳出了渲染",
      "错误，因为对象不能是 state",
      "仅在强制整页重载后显示 9"
    ],
    "correctIndex": 1,
    "explanation": "React 用 Object.is 比较下一步 state。传入相同的（被修改的）引用看起来没有变化，因此 React 可能跳出渲染并继续显示先前的输出。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "immutable-updates"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "State 是 { user: 'Ada', visits: 4 }。执行 setS(s => ({ ...s, visits: s.visits + 1 })) 后，渲染的对象包含什么？",
    "options": [
      "{ user: 'Ada', visits: 4 }，因为展开会复制陈旧的值",
      "{ user: 'Ada', visits: 5 }，作为新对象",
      "仅 { visits: 5 }",
      "visits 被就地修改的相同对象引用"
    ],
    "correctIndex": 1,
    "explanation": "将先前 state 展开到新对象中会保留未改动的字段，同时替换 visits 字段。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "useState"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "父组件以相同的 n 重新渲染，但每次渲染都向 memo 子组件内联传入 style={{ color: 'red' }}。父组件 state 变化后，子组件会再次渲染吗？",
    "options": [
      "不会，因为 memo 会对 style 对象做深比较",
      "不会，因为 memo 会忽略 children props",
      "会，因为内联 style 对象每次渲染都是新的 prop 引用",
      "仅当 n 同时变化时才会"
    ],
    "correctIndex": 2,
    "explanation": "memo 使用浅层的 Object.is prop 比较。内容相同的新对象字面量 prop 也会使跳出渲染失效。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "memo 子组件收到父组件每次渲染重建的 <span>x</span> 作为 children。父组件重新渲染两次。该 memo 子组件会发生什么？",
    "options": [
      "它从不重新渲染，因为它被记忆化了",
      "当 children 标识变化时它会卸载",
      "React 会自动缓存 JSX 元素",
      "它会重新渲染，因为 children 每次都是新的元素对象"
    ],
    "correctIndex": 3,
    "explanation": "元素是普通对象，因此重建的 children 除非元素本身被记忆化或提升，否则无法通过浅相等检查。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "该内容在 DOM 中出现在哪里？\n\n```\nfunction Tip() {\n  return createPortal(<p>tip</p>, document.getElementById('tip-root'));\n}\n<div id=\"app\"><Tip /></div>\n```",
    "options": [
      "在 div#app 内部，作为其最后一个子元素",
      "无视目标直接位于 <body> 之下",
      "在 id 为 tip-root 的元素内部，位于 div#app 之外",
      "直到 portal 卸载时才出现"
    ],
    "correctIndex": 2,
    "explanation": "createPortal 将子元素挂载到所提供的 DOM 容器中，同时保持该组件在 React 树中的位置。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "rendering"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "子元素仅当 props.fail 为 true 时才抛错。其外围错误边界的 key={attempt}。当 fail 保持 true 而 attempt 从 1 变为 2 时，显示什么？",
    "options": [
      "再次显示后备内容，因为重新挂载的边界会渲染仍在抛错的子元素",
      "子元素内容，因为改变 key 能修复错误",
      "空白页",
      "先前成功的 UI"
    ],
    "correctIndex": 0,
    "explanation": "按 key 重置边界会使边界重新挂载，但如果子元素仍在抛错，边界会再次捕获并显示后备内容。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "外层 Suspense 的后备内容是 'outer'，内层的是 'panel'，而 Panel 挂起。显示哪个文本？",
    "options": [
      "outer，因为最高层边界胜出",
      "panel，来自 Panel 外围最近的 Suspense 边界",
      "两个文本堆叠在一起",
      "错误边界消息"
    ],
    "correctIndex": 1,
    "explanation": "发生挂起的子树会被最近的 Suspense 边界捕获，而外层内容（如布局）保持挂载。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Panel.js 只有命名导出。哪个 lazy 定义能正确加载它？\n\n```\nconst LazyPanel = lazy(() => import('./Panel').then(m => ({ default: m.Panel })));\n```",
    "options": [
      "仍然失败，因为 lazy 需要一个名为 default 的文件",
      "适配后的模块解析为默认导出，因此 LazyPanel 渲染 Panel",
      "它不报错地渲染 undefined",
      "它每渲染一次就加载两次 Panel"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy 期望所加载模块的默认导出就是该组件。将命名导出映射为 default 可满足这一约定。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "同一 context 的三个嵌套 Provider 的值分别为 'base'、'middle' 和 'leaf'。最深的消费者读取什么？",
    "options": [
      "base，来自最外层的 Provider",
      "leaf，来自最近的祖先 Provider",
      "middle，因为 Provider 会合并值",
      "undefined，因为嵌套是无效的"
    ],
    "correctIndex": 1,
    "explanation": "useContext 读取消费者上方最近的匹配 Provider，遮蔽具有相同 context 的外层 Provider。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "回调 ref 把其节点保存到变量中，按钮之后调用 savedNode.focus()。这何时有效？",
    "options": [
      "第一次渲染提交之前",
      "仅当输入框挂起时",
      "永不，回调 ref 不能存储节点",
      "挂载提交附上输入框并以 DOM 节点调用该回调之后"
    ],
    "correctIndex": 3,
    "explanation": "回调 ref 在提交期间以 DOM 节点运行，因此挂载后可通过命令式方式聚焦保存的节点。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "events"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "父组件持有文本 state，并向输入框传入 value 和 onChange；同级 Preview 接收相同的文本。输入 'hi' 后，Preview 显示什么？",
    "options": [
      "提交之前预览为空",
      "hi，因为两个子组件都读取父组件中提升的单个 state",
      "仅最后一个击键字符",
      "错误，因为同级组件不能共享 props"
    ],
    "correctIndex": 1,
    "explanation": "把文本提升到共同父组件，使输入框和预览共享单一事实来源，并通过回调 prop 更新。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "输入框的 defaultValue 为 'first'。用户输入 'typed'，随后父组件以 defaultValue 'second' 重新渲染。显示什么？",
    "options": [
      "second，被新默认值覆盖",
      "first，被 React 重置",
      "什么都不显示，因为受控与非受控冲突",
      "typed，因为非受控字段在挂载后保留 DOM 拥有的值"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue 只为初次挂载提供种子值。挂载后，非受控 DOM 字段会忽略之后的 defaultValue 变化。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "点击一次后出现什么文本？\n\n```\nfunction C() {\n  const [colors, setColors] = useState(['red','blue','green']);\n  return <button onClick={() => setColors(colors.filter(c => c !== 'red'))}>{colors.join(',')}</button>;\n}\n```",
    "options": [
      "red,blue,green",
      "red,green",
      "blue,green",
      "green,blue"
    ],
    "correctIndex": 2,
    "explanation": "filter 返回不含 red 的新数组，下一次渲染连接其余颜色。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const next = [...items]; next.push('z'); setItems(next); — 如果 items 起初是 ['a']，渲染什么文本？",
    "options": [
      "仅 a，因为 push 修改了副本但不可见",
      "仅 z，因为 push 会替换数组",
      "错误，因为不允许在副本上使用 push",
      "a,z，因为 next 是包含所推入值的新数组"
    ],
    "correctIndex": 3,
    "explanation": "先展开会创建一个新数组，因此向该副本中 push 并将其设为 state 是有效的不可变更新。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "一个 effect 设置每秒记录 'tick' 的 interval，并在卸载时清理它。该组件在 0.5 秒时卸载。之后记录什么？",
    "options": [
      "什么都不记录，因为清理在第一次 tick 前清除了 interval",
      "每秒永远记录 tick",
      "卸载期间记录一次最后的 tick",
      "清除定时器时报错"
    ],
    "correctIndex": 0,
    "explanation": "清理在卸载时运行并清除 interval，从而阻止之后的任何回调触发。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "useRef"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "该组件使用惰性初始化将函数存为 state。渲染什么文本？\n\n```\nfunction C() {\n  const [produce] = useState(() => () => 'made');\n  return <p>{produce()}</p>;\n}\n```",
    "options": [
      "made，通过调用存储的函数 produce 得到",
      "空段落，因为函数不可渲染",
      "该函数的源代码",
      "错误，因为 state 不能持有函数"
    ],
    "correctIndex": 0,
    "explanation": "外层箭头是惰性初始化器，因此 state 持有内层函数。在渲染期间调用它会产生 'made'。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "jsx"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "这个段落被隐藏了吗？\n\n```\n<p hidden={false}>Visible</p>\n```",
    "options": [
      "是的，因为任何 hidden prop 都会隐藏该元素",
      "错误，因为 hidden 必须是字符串",
      "仅在表单中才隐藏",
      "否。hidden 为 false，因此该段落可见"
    ],
    "correctIndex": 3,
    "explanation": "React 将该布尔值传给 hidden 属性。false 表示该属性不存在，因此内容会显示。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "这个 div 包含什么文本？\n\n```\nfunction C() {\n  return <div>{['A', 'B'].map(ch => ch)}</div>;\n}\n```",
    "options": [
      "带逗号的 A,B",
      "AB，两个字符串相邻渲染",
      "错误，因为数组作为文本需要 key",
      "仅 B，数组的最后一项"
    ],
    "correctIndex": 1,
    "explanation": "字符串数组是有效的子元素，会连接渲染，尽管元素数组通常在协调时需要 key。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "lists-and-keys"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "这些术语周围有多少个额外的 DOM 包裹元素？\n\n```\nfunction Terms() {\n  return <dl><><dt>Term</dt><dd>Definition</dd></></dl>;\n}\n```",
    "options": [
      "React 添加了一个 div 包裹",
      "两个包裹，每个子元素一个",
      "每个术语外一个 span",
      "零个。该 fragment 不在 dl 内部添加任何元素"
    ],
    "correctIndex": 3,
    "explanation": "Fragment 只渲染其子元素，因此 dt 和 dd 直接位于 dl 内，中间没有节点。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "项目 a 和 b 各自保留本地计数。b 被递增到 1，随后列表顺序在相同 key 下变为 [b, a]。哪个计数随 b 一起移动？",
    "options": [
      "1，因为带 key 的 b 实例在新位置保留其 state",
      "0，因为重新排序会重置所有 state",
      "1 留在第一个位置，并改为标记 a",
      "错误，因为 key 不能移动"
    ],
    "correctIndex": 0,
    "explanation": "稳定 key 使 React 在重新排序时按 key 匹配实例，因此 state 跟随项目标识，而不是其索引。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "输入通过 setQ 紧急更新 q，结果在 startTransition 中非紧急更新。结果 pending 期间，屏幕上已经更新了什么？",
    "options": [
      "文本和结果都没有更新，两者都在等待",
      "输入文本 q 已更新，而先前的结果列表保留",
      "仅结果已更新，文本在等它们",
      "页面显示后备边界"
    ],
    "correctIndex": 1,
    "explanation": "保持击键更新为紧急可使输入保持响应。昂贵的过滤被推迟为过渡，因此旧结果仍可见。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "forms"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "const deferred = useDeferredValue(q) 为输入框显示 q 的同时提供给一个缓慢的过滤器。用户已输入 'abc'，但 deferred 仍滞后在 'ab'。该列表按什么过滤？",
    "options": [
      "立即按 abc，因为延迟值会跳过滞后",
      "空字符串",
      "输入元素本身",
      "ab，即先前的延迟值，直到 React 追上为止"
    ],
    "correctIndex": 3,
    "explanation": "在带新值的重新渲染就绪之前，useDeferredValue 返回上次渲染的值，从而将昂贵更新平滑地排在紧急输入之后。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "一个 effect 用 AbortController 为 id 获取数据，并在清理中中止。id 快速变化时，第一个请求会怎样？",
    "options": [
      "两个请求竞速，较慢者悄无声息地胜出",
      "清理先中止它，然后新 id 的 effect 再发起全新请求",
      "React 完全取消该组件挂载",
      "第一个请求成为新 id 的 state"
    ],
    "correctIndex": 1,
    "explanation": "在清理中中止可防止依赖在飞行中变化时，陈旧响应覆盖更新的数据。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "ref.current 从 0 开始。点击处理函数执行 r.current += 1 并强制一次 tick state 更新。点击一次后，r.current 显示的数字是多少？",
    "options": [
      "永远为 0，因为 ref 永远不能显示",
      "1，因为强制重新渲染读取了被修改的 ref",
      "错误，因为 ref 不能在渲染中读取",
      "2，因为处理函数运行了两次"
    ],
    "correctIndex": 1,
    "explanation": "由其他 state 触发的重新渲染会读取当前 ref 值。仅修改 ref 本身不会安排该渲染。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "ListItems 接收函数作为 children，并以每个项目调用它。在直观的实现中，<ListItems items={['x','y']}>{n => <b>{n}</b>}</ListItems> 会渲染什么？",
    "options": [
      "<b>x</b> 和 <b>y</b>，每个项目一个元素",
      "函数的源代码作为文本",
      "仅 x，因为函数只接收一个参数",
      "错误，因为 children 必须是元素"
    ],
    "correctIndex": 0,
    "explanation": "函数即子元素（渲染 prop）模式将 children 视为父组件为每个项目调用的回调。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "一个 select 的 value=\"blue\"，选项为 red 和 blue，且 onChange 更新该 state。哪个选项显示为选中？",
    "options": [
      "red，第一个选项总是胜出",
      "两者都不选，React 会选两者",
      "blue，因为 select 的 value 控制哪个选项被选中",
      "错误，因为 select 需要在 option 上加上 selected"
    ],
    "correctIndex": 2,
    "explanation": "在 React 中，决定选中选项的是 select 元素的 value，而不是 option 元素上的 selected 属性。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "完全由 props 派生出的值在渲染期间通常应如何处理？",
    "options": [
      "把 props 复制到 state 中，并在 effect 里持续同步",
      "把派生值存入 ref，在渲染期间读取",
      "修改 props 对象以添加派生字段",
      "在渲染期间根据当前的 props/state 计算，而不是把它的副本塞进 state"
    ],
    "correctIndex": 3,
    "explanation": "派生值应每次渲染时从其输入计算；除非计算昂贵，这时可用 useMemo 缓存计算。把派生值复制到 state 会产生同步 bug。",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "函数即子元素（渲染 props）模式如何使用 children？",
    "options": [
      "该模式中 children 必须始终是 DOM 元素",
      "React 会自动以 state 调用函数子元素",
      "函数子元素被存为组件 state",
      "父组件把 children 当作函数渲染，传入数据由调用方转化为 UI"
    ],
    "correctIndex": 3,
    "explanation": "组件不是渲染固定标记，而是可以调用 props.children(data)，让调用方决定呈现方式。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "为什么 exhaustive-deps lint 规则要求 effect 列出它读取的每个响应式值？",
    "options": [
      "因为 React 会依据 lint 输出重新运行 effect",
      "因为 ESLint 会对依赖数组做深比较",
      "因为否则 effect 无法读取变量",
      "使 effect 在那些值变化时重新运行，而不是闭包捕获陈旧值"
    ],
    "correctIndex": 3,
    "explanation": "Effect 会捕获渲染时的值。列出响应式依赖可使 effect 与它真正使用的值保持同步。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks-rules"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "在 React 19 中，当父组件通过自定义 Input 转发 <input ref={myRef} /> 时，函数组件如何接收 ref？",
    "options": [
      "仅通过现在强制要求的 forwardRef",
      "以名为 ref 的普通 prop 传给函数组件",
      "作为 props.children",
      "作为 React 会剥离的 DOM 属性"
    ],
    "correctIndex": 1,
    "explanation": "React 19 的函数组件可以把 ref 当作普通 prop 接收，因此自定义组件无需旧的 forwardRef 包装即可将其转发到 DOM 元素。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "components"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "useImperativeHandle(ref, createHandle) 定制了什么？",
    "options": [
      "该组件的 props 对象",
      "context Provider 的值",
      "reducer 的 dispatch action",
      "通过 DOM 元素 ref 或转发 ref 对象暴露的值"
    ],
    "correctIndex": 3,
    "explanation": "它约束 ref 暴露哪些方法或属性，通常用于让父组件穿过组件边界调用 focus 或 scroll。",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "refs"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "每次渲染都在 Component A 的渲染函数体内定义 Component B 时，会发生什么？",
    "options": [
      "B 保留 state，因为它的名字不变",
      "B 正常更新，没有任何缺点",
      "React 每次渲染都会看到新的组件类型并重新挂载 B，使其丢失 state",
      "React 会自动对 B 进行记忆化"
    ],
    "correctIndex": 2,
    "explanation": "组件标识就是函数引用。每次渲染创建新函数会使协调卸载旧子树并挂载新子树。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "一个组件返回两个不带 key 的元素数组时，React 要求什么？",
    "options": [
      "数组作为组件返回值无效",
      "只有第一个元素需要 key",
      "动态数组中的每个元素都需要稳定 key，就像映射列表中一样",
      "key 只对 DOM 元素是必需的"
    ],
    "correctIndex": 2,
    "explanation": "返回的数组会被当作子元素列表，因此元素组成的静态数组需要 key，以便在不同渲染间稳定协调。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "lists-and-keys"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "如果 JSX 把普通对象渲染为子元素，例如 <div>{user}</div> 而 user 是对象，会发生什么？",
    "options": [
      "React 会抛错，因为对象不是有效的 React 子元素",
      "它会渲染文本 [object Object]",
      "它会将该对象 JSON 字符串化",
      "它会渲染该对象的键"
    ],
    "correctIndex": 0,
    "explanation": "只有字符串、数字、元素、数组和空值是有效的子元素。普通对象必须转换为 UI 明确渲染的数据。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "传给 state setter 的更新函数会收到什么值？",
    "options": [
      "来自第一次渲染的初始 state",
      "直到下一次提交才为 undefined",
      "触发更新的 DOM 事件",
      "该 Hook 最新的排队 state（在批次中更早的更新之后）"
    ],
    "correctIndex": 3,
    "explanation": "函数式更新在下一次渲染时按队列顺序运行，每个更新函数接收先前更新产生的结果。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "如何在单个函数组件中干净地建模多个独立的 state 值？",
    "options": [
      "每个组件只允许一次 useState 调用",
      "把一切都存入 ref",
      "使用多个 useState 调用，每个管理一个值",
      "使用 React 之外的一个全局变量"
    ],
    "correctIndex": 2,
    "explanation": "多个 useState Hook 是地道的写法；每次调用对应一个稳定的 Hook 槽位，与组件使用多少个其他 Hook 无关。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "在 React 中，文本输入框的 onChange 处理函数在每次击键时对应什么？",
    "options": [
      "原生 input 事件，随着值变化持续触发",
      "原生 change 事件，仅在失焦（blur）时触发",
      "整个表单的 submit 事件",
      "提交后的渲染事件"
    ],
    "correctIndex": 0,
    "explanation": "React 的 onChange 遵循现代 input 事件语义，而不是仅在失焦时触发的经典 change 事件，因此受控字段会随每次击键更新。",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "父组件为何不能把文件输入框的 value prop 设置为选定的本地路径？",
    "options": [
      "因为 React 完全禁止文件输入框",
      "因为 value 只接受数字",
      "文件输入框出于安全是未受控的；用户选定的文件无法被赋予编程式路径",
      "因为设置 value 会使其成为复选框"
    ],
    "correctIndex": 2,
    "explanation": "浏览器刻意阻止脚本设置文件输入框的值。React 将这些字段保持为未受控，并从 DOM 或事件中读取所选文件。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "非受控表单在 React 中通常如何读取提交的值？",
    "options": [
      "仅通过 useState，而 React 会自动创建",
      "通过 props.children 的值",
      "必须通过 document.getElementById",
      "通过挂在输入框上的 ref，在提交处理函数中读取"
    ],
    "correctIndex": 3,
    "explanation": "非受控字段把值保存在 DOM 中。ref 让提交处理函数无需在 state 中跟踪每次击键即可读取当前值。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "当 map 返回自定义行组件时，key 应放在哪里？",
    "options": [
      "仅放在行组件第一个元素内部",
      "仅放在父 ul 上",
      "哪里都不放，key 会从组件名推断",
      "放在 map 中创建的组件元素上，而不是该组件自身的根元素内部"
    ],
    "correctIndex": 3,
    "explanation": "Key 应位于列表中的创建位置，以便 React 匹配同级实例。子组件内部的 key 无法在同级中标识它。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "components"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "试图向速记 fragment <> 传 props 会引起什么错误或警告？",
    "options": [
      "它会悄悄把 props 附到每个子元素上",
      "速记语法不接受任何属性，因此多余 props 属于语法层面的错误",
      "React 会把它转换为带那些 props 的 div",
      "速记 fragment 只接受 key"
    ],
    "correctIndex": 1,
    "explanation": "只有显式的 <Fragment> 形式能接受 key 等 props。<> 速记纯粹是无包裹的分组语法。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "无需把 Server Component 导入客户端代码，Client Component 如何把它当作 children 接收？",
    "options": [
      "客户端组件导入并执行服务器代码",
      "Server Component 在服务器上渲染，并以已创建的子元素形式向下传递",
      "Server Component 的源代码被序列化为函数",
      "边界指令会自动转换它"
    ],
    "correctIndex": 1,
    "explanation": "跨越边界的组合会把已渲染元素作为 props 传递。客户端包装组件无需运行仅服务器代码即可接收完成后的 UI。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "composition"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "什么样的命名和位置约定能让 React 工具链和 Hooks 规则识别出可复用的 Hook？",
    "options": [
      "任何内部含 useState 的辅助函数都会自动算作 Hook",
      "它的名称以 'use' 开头，并被在组件或其他 Hook 的顶层调用",
      "它必须返回 JSX 才算 Hook",
      "它必须声明在类组件内部"
    ],
    "correctIndex": 1,
    "explanation": "use 前缀向 lint 和 Fast Refresh 工具链发出 Hook 信号。自定义 Hook 可以调用其他 Hook，但必须遵守相同的顶层规则。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "在提交后记住先前 prop 值以便比较的安全模式是什么？",
    "options": [
      "每次渲染都在渲染期间给 ref.current 赋值",
      "读取一个从未更新过的 ref",
      "把它存入在 useEffect 中更新的 ref，然后在下一次渲染时比较",
      "与在渲染期间更新的 state 进行比较"
    ],
    "correctIndex": 2,
    "explanation": "在 effect 中更新 ref 可保持渲染纯粹，同时记录上次已提交的 prop 以供之后比较。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "在布局提交之后，ref 使 effect 能进行什么 DOM 操作？",
    "options": [
      "在组件渲染前读取 props",
      "仅靠修改触发重新渲染",
      "用 getBoundingClientRect 测量元素，以便定位覆盖层",
      "序列化组件树"
    ],
    "correctIndex": 2,
    "explanation": "Ref 提供对已挂载 DOM 节点的命令式访问，因此 effect 可在 React 提交它们之后测量或聚焦它们。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useEffect"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "useMemo 可以在依赖未变化时仍丢弃其缓存并重新计算吗？",
    "options": [
      "可以。React 可以丢弃缓存值，例如为了释放不活跃树的内存",
      "不可以。缓存变成了永久保证",
      "仅在第一次渲染时可以",
      "仅当依赖是对象时可以"
    ],
    "correctIndex": 0,
    "explanation": "useMemo 是性能提示，而不是语义保证。如果 factory 比预期运行得更频繁，代码必须仍保持正确。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "useCallback 的依赖应如何选择？",
    "options": [
      "列出回调读取的响应式值，使其仅在行为会改变时重建",
      "为了性能总是使用空数组",
      "仅包含 props，从不包含 state",
      "复制被包装组件的 key"
    ],
    "correctIndex": 0,
    "explanation": "回调标识在所列依赖保持相等时稳定。省略某个读取值会使它捕获陈旧数据。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks-rules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "何时 useReducer 通常比多个 useState 调用更合适？",
    "options": [
      "当 state 转变复杂或相互依赖，且多个 action 更新相关字段时",
      "每当任何 state 有任何变化时",
      "仅用于服务器组件",
      "仅当不存在 effect 时"
    ],
    "correctIndex": 0,
    "explanation": "Reducer 集中管理相关 state 的转变逻辑，使 action 驱动的更新比散落的布尔 setter 更易于推理。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Provider 重新渲染但传入完全相同的 value 引用时，React 对使用 useContext 的被记忆化消费者能做什么？",
    "options": [
      "如果 context 未变且其其他 props 相等，它可以让该消费者跳出渲染",
      "它总是重新挂载每个消费者",
      "因为值必须变化，它会抛错",
      "它在比较前对值做深克隆"
    ],
    "correctIndex": 0,
    "explanation": "Context 传播按值标识检查。Context 未变时，React 可以跳过 props 也满足跳出条件的消费者。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "为什么相同服务器树和水合树中相同的 useId 调用必须一一对应？",
    "options": [
      "因为 id 存储在 localStorage 中",
      "因为 React 比较 id 来生成 key",
      "水合依赖稳定确定性的 id，使客户端标记与服务器 HTML 对齐",
      "因为 CSS 要求 id 对齐"
    ],
    "correctIndex": 2,
    "explanation": "useId 对给定树位置是确定性的，使服务器渲染的属性与水合渲染对齐。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "独立的 startTransition 函数与 Hook 形式 useTransition 有何不同？",
    "options": [
      "它仅适用于类组件",
      "它强制同步渲染",
      "它取代 Suspense 边界",
      "它启动过渡更新，但不暴露 isPending 标志"
    ],
    "correctIndex": 3,
    "explanation": "导入 startTransition 可使更新进入过渡，而 useTransition 还会报告是否有过渡仍处于 pending 状态。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "useDeferredValue 在第一次渲染时返回什么？",
    "options": [
      "传给它的初始值",
      "直到过渡完成才为 undefined",
      "先前屏幕的值",
      "新值的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "在任何更新之前没有需要滞后的东西，因此第一次渲染返回该值本身；滞后只在输入变化快于渲染时出现。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "为什么禁止在 useEffect 回调内部调用 useState？",
    "options": [
      "因为 effect 在服务器上运行",
      "因为挂载后 useState 不可用",
      "Hook 只能在组件或自定义 Hook 的顶层调用，不能在回调内部",
      "因为回调无法接收参数"
    ],
    "correctIndex": 2,
    "explanation": "Effect 回调在渲染之后执行，在那里调用 Hook 会违反稳定的调用顺序约定。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useEffect"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "在开发环境 Strict Mode 中，React 可能双重渲染组件并丢弃一个结果。为什么只有纯渲染这样是安全的？",
    "options": [
      "纯渲染被丢弃的输出没有副作用，因此重复它不会改变任何可观察的东西",
      "因为生产环境中也会提交两次 DOM",
      "因为被丢弃的渲染仍会运行 effect",
      "因为两次渲染之间 state 会重置"
    ],
    "correctIndex": 0,
    "explanation": "双重渲染是对不纯的开发检查。副作用应放在事件或 effect 中，这样不会因被丢弃的工作而重复。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "同一位置的组件保持其类型和 key，同时接收新 props。它的 state 会怎样？",
    "options": [
      "每当 props 变化时 state 就重置",
      "State 与 props 对象合并",
      "该组件会悄悄重新挂载",
      "State 会被保留，尽管 props 更新供下一次渲染使用"
    ],
    "correctIndex": 3,
    "explanation": "当类型和 key 匹配时，协调会保留该实例，因此只有新 props 变化；先前存储的 state 保持不变。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Fiber lanes 与并发优先级有何关系？",
    "options": [
      "所有更新在同一 lane 中按插入顺序共享",
      "紧急更新获得更高优先级的 lane，并可中断优先级较低的过渡工作",
      "并发模式下 lanes 为 CSS 分配 z-index",
      "优先级仅适用于服务器渲染"
    ],
    "correctIndex": 1,
    "explanation": "Lanes 编码更新优先级，使 React 能把重要的输入工作安排在可推迟的后台渲染之前。",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "React 18 在 setTimeout 回调内部两次 setState 调用只产生一次提交。是什么特性导致的？",
    "options": [
      "跨定时器、promise 和原生处理函数的自动批处理",
      "浏览器手动调用 flushSync",
      "Strict Mode 双重调用该定时器",
      "Suspense 推迟了定时器"
    ],
    "correctIndex": 0,
    "explanation": "React 18 默认在所有上下文中批处理更新，将已安排的更新分组为一次渲染，而不是逐个刷新。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "除双重 effect 之外，Strict Mode 还进行哪些开发检查？",
    "options": [
      "它会双重提交表单",
      "它运行两次生产构建",
      "它禁用 Fast Refresh",
      "它双重调用渲染、state 初始化器和更新函数，以暴露不纯"
    ],
    "correctIndex": 3,
    "explanation": "Strict Mode 在开发环境中故意重复纯函数阶段，以暴露修改、随机性等不安全模式。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "一个 portal 在 React 中渲染于 ThemeProvider 之下，却被附加到 document.body。portal 内部的 useContext 消费者会看到哪个主题？",
    "options": [
      "React 祖先的主题，因为 context 跟随组件树",
      "body 的父级 context",
      "没有主题，因为 portal 离开了该树",
      "新建的默认 context"
    ],
    "correctIndex": 0,
    "explanation": "Portal 改变的是 DOM 位置，而不是 React 层级，因此 context 和事件冒泡仍沿逻辑树进行。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "context"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "错误边界的 resetKeys 模式是什么？",
    "options": [
      "React 在错误之后自动生成的 key",
      "应用到后备 UI 的 CSS 类",
      "传入变化的 key（例如重试计数器），使边界重新挂载并清除其错误 state",
      "存储在错误对象上的 key"
    ],
    "correctIndex": 2,
    "explanation": "当 reset keys 变化时，React 会重新挂载边界子树，在底层问题修复后给予子元素一次全新尝试。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "为什么发生挂起的数据 promise 必须缓存，而不是在渲染期间每次新建？",
    "options": [
      "因为 promise 不能在组件中创建",
      "每次渲染都新建 promise 会无限挂起，而不是复用待定或已解决的资源",
      "因为 React 会将 promise 序列化为 HTML",
      "因为新建的 promise 总是会拒绝"
    ],
    "correctIndex": 1,
    "explanation": "Suspense 集成会把相同的待定 promise 交给 React，直至其完成。每次渲染重建它会无限重启等待。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "在 lazy 组件渲染之前预加载它有什么作用？",
    "options": [
      "它立即在服务器上执行该组件",
      "它永远免除了 Suspense 边界的需要",
      "它更早启动动态 import，使组件真正渲染时剩下的挂起时间更少",
      "它把代码块内联进主包"
    ],
    "correctIndex": 2,
    "explanation": "提前触发 import 可预热缓存；React.lazy 仍会挂起，直至模块被解析。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "createContext({ user: null, login: () => {} }) 上方没有 Provider，而消费者解构出不同的形状。可能的症状是什么？",
    "options": [
      "React 会自动合并这些形状",
      "消费者会把 login 函数渲染为文本",
      "在每种情况下都会编译错误",
      "字段为 undefined 或运行时错误，因为默认值不符合预期的 context 形状"
    ],
    "correctIndex": 3,
    "explanation": "默认值只是后备形状。如果其形状与消费者预期不同，缺失字段在运行时会表现为 undefined。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "内联回调 ref (node => save(node)) 每次渲染都会重建。当它的标识变化时，每次提交会发生什么？",
    "options": [
      "什么都不发生；回调 ref 只在挂载时运行",
      "DOM 节点每次都会被重建",
      "React 先运行上一个回调的清理（或以 null 调用），然后以节点调用新回调",
      "React 会警告并忽略 ref 回调"
    ],
    "correctIndex": 2,
    "explanation": "改变回调标识会告诉 React ref 绑定变了，因此它会分离旧回调并附上新回调。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "为什么 state 应就近放在使用它的组件附近，而不是总是提升到根部？",
    "options": [
      "因为根部 state 无法向下传递",
      "局部 state 重新渲染的组件更少，且所有权属于最近的共同祖先",
      "因为 React 将 state 限制为单个组件",
      "因为就近的 state 是全局共享的"
    ],
    "correctIndex": 1,
    "explanation": "State 应位于其消费者的最低共同所有者处。把一切都提升到根部会使无关子树一起重新渲染。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "什么使受控组件显示的值无法与它的 state 偏离？",
    "options": [
      "浏览器锁定了该字段",
      "React 每秒读取一次 DOM",
      "value 属性变为只读 HTML",
      "React 在每次提交时都从 state 重新渲染 value prop，覆盖 DOM 编辑"
    ],
    "correctIndex": 3,
    "explanation": "在受控字段中，DOM 值始终从 state 重新应用，因此任何变化都必须经由处理函数回流到 state。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "state"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "不可变 state 更新中的结构共享是什么？",
    "options": [
      "每次更新都对所有对象做深克隆",
      "State 以二进制树形式存储在磁盘上",
      "React 会自动合并新旧对象",
      "未变化的分支保留其引用，只有变更路径获得新对象"
    ],
    "correctIndex": 3,
    "explanation": "只沿变更路径展开可保留其他位置的引用，使浅比较可以跳过未动过的子树。",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "memoization"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "一个 memo 包装组件因为 children 被重建而持续重新渲染。父组件如何保留子元素标识？",
    "options": [
      "只创建一次该元素，例如放在渲染路径之外的变量里或用 useMemo",
      "改为把 children 作为字符串传递",
      "把 children 包在 Fragment 里",
      "给包装组件加一个 key"
    ],
    "correctIndex": 0,
    "explanation": "如果每次都传入完全相同的元素对象，浅 prop 比较会认为 children 未变化，memo 就可以跳出渲染。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "为什么在 Server Component 中定义的普通函数不能作为 prop 传给 Client Component？",
    "options": [
      "浏览器禁止函数",
      "Client Component 不能接收 props",
      "React.lazily 会序列化闭包",
      "只有可序列化的值能跨越边界；纯函数里闭包捕获的服务器 state 无法转移"
    ],
    "correctIndex": 3,
    "explanation": "服务器向客户端发送已渲染的 UI 和可序列化的 props。普通闭包无法在这种序列化中存活（Server Actions 是特殊例外）。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "props"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Server Component 对数据访问有何优势？",
    "options": [
      "它们可以直接查询数据库和后端服务，无需暴露凭据或额外的 API 层",
      "它们私密地运行在访客的浏览器中",
      "它们会自动把数据缓存在 localStorage 中",
      "它们消除了到处都需要加载状态的必要"
    ],
    "correctIndex": 0,
    "explanation": "Server Component 在秘密和数据源所在的位置执行，因此可以在源头获取数据，并仅把结果传给客户端。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "renderToPipeableStream 比 renderToString 多给了 SSR 服务器什么？",
    "options": [
      "它仅返回 JSON",
      "它在服务器上运行 effect",
      "它在各部分就绪时流式发送 HTML 代码块，先刷新 Suspense 后备内容",
      "它无需 JavaScript 就能让页面水合"
    ],
    "correctIndex": 2,
    "explanation": "流式输出使外壳和后备内容能尽早到达浏览器，而被挂起的部分在就绪时再流式送入。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "生产环境中水合遇到无法以开发式恢复方式协调的不匹配文本时，React 会做什么？",
    "options": [
      "保留服务器文本并忽略客户端 state",
      "提交表单以修复标记",
      "把该树转换为 portal",
      "丢弃不匹配的服务器渲染子树，并在客户端重新渲染该内容"
    ],
    "correctIndex": 3,
    "explanation": "水合期望服务器树与客户端树一致。无法恢复的不匹配会使 React 在客户端丢弃并重新渲染受影响的服务器内容。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "在元素上使用 suppressHydrationWarning 的狭窄合法用途是什么？",
    "options": [
      "修复整个子树中的所有不匹配",
      "静默某个节点上故意不同的文本或属性值（例如时间戳）所产生的警告",
      "全局禁用水合",
      "使不匹配的树变得匹配"
    ],
    "correctIndex": 1,
    "explanation": "警告抑制仅适用于该元素自身的文本或属性；它不会协调子元素，也不会隐藏结构性不匹配。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "rendering"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "在带有 React Fast Refresh 的 Vite 开发环境中，你编辑了持有计数器的组件中按钮标签。计数器通常会怎样？",
    "options": [
      "页面总是完全重载且 state 重置",
      "计数器重置为其初始化值",
      "编辑保持在组件渲染输出内时，标签更新而计数器 state 保留",
      "有状态组件禁用了热更新"
    ],
    "correctIndex": 2,
    "explanation": "Fast Refresh 就地替换更新后的组件代码，并保留兼容的 state，使迭代式 UI 编辑感觉即时生效。",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "React DevTools Profiler 的“为什么这次渲染”信息有助于回答什么问题？",
    "options": [
      "哪些 props、state、hooks 或 context 的变化导致组件重新渲染",
      "哪个服务器返回了 HTML",
      "有多少用户访问了页面",
      "CSS 是否有效"
    ],
    "correctIndex": 0,
    "explanation": "DevTools 能把渲染归因于已变化的输入，暴露由不稳定的 props 或 context 值造成的可避免重新渲染。",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "为什么在组件测试中偏好基于角色或标签的查询以及 user-event 交互？",
    "options": [
      "因为 React 中禁止 CSS 选择器",
      "因为 act 无法刷新基于角色的查询",
      "因为测试数据库要求 ARIA",
      "它们锻炼真实用户所依赖的可访问界面，而不是实现细节"
    ],
    "correctIndex": 3,
    "explanation": "按角色查询并触发真实的指针和键盘序列，能发现可访问性回归，并避免脆弱地依赖 DOM 结构。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Inner 的计数器达到 3 后 Outer 重新渲染。Inner 每次渲染都在 Outer 函数体内定义。Outer 无关更新后 Inner 显示什么？",
    "options": [
      "0，因为新的 Inner 函数标识使其以全新 state 重新挂载",
      "3，因为 Inner 按名称保留 state",
      "错误，因为嵌套组件是非法的",
      "仅初始 props，然后崩溃"
    ],
    "correctIndex": 0,
    "explanation": "在一个组件内部定义另一个组件会在每次渲染时创建新类型，因此 React 会丢弃旧实例及其 state。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "渲染时会发生什么？\n\n```\nfunction Shy({ on }) {\n  if (!on) return;\n  return <p>On</p>;\n}\n<Shy on={false} />\n```",
    "options": [
      "它渲染一个空段落",
      "React 抛出错误，因为 Shy 返回了 undefined",
      "它渲染单词 undefined",
      "它保留先前的 On 输出"
    ],
    "correctIndex": 1,
    "explanation": "要什么都不渲染需要显式返回 null。裸 return 产生 undefined，而 React 不接受它作为组件结果。",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "conditional-rendering"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "当 user 是普通对象时，渲染会发生什么？\n\n```\nfunction Card({ user }) {\n  return <div>{user}</div>;\n}\n```",
    "options": [
      "它显示 [object Object]",
      "React 抛出错误：对象不是有效的 React 子元素",
      "它显示 user.name 中的 Ada",
      "它自动把键值字符串化"
    ],
    "correctIndex": 1,
    "explanation": "对象必须解包为基本值或元素。React 无法把原始对象渲染为子元素。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "该 div 渲染时会发生什么？\n\n```\n<div>{() => 'text'}</div>\n```",
    "options": [
      "它会调用该函数并显示 text",
      "它会显示该函数的源代码",
      "React 会抛错，因为函数不是有效的 React 子元素",
      "它安全地什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "函数子元素只有在父组件调用它时才有意义。DOM 元素会拒绝函数子元素。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "children"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "从 0 开始，一次点击运行 setN(1)，然后 setN(x => x + 1)，再 setN(x => x + 1)。显示哪个数字？",
    "options": [
      "1，因为所有更新都读取快照 0",
      "3，因为直接更新设为 1，每个更新函数各加一",
      "2，因为第一次调用被忽略",
      "混用更新形式时出错"
    ],
    "correctIndex": 1,
    "explanation": "排队的更新按顺序应用：值 1 替换 0，然后两次函数式递增各自接收最新排队结果。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "一次点击安排 setTimeout(() => setN(n + 1)) 两次，但定时器版本改为用两次 setN(v => v + 1)。从 10 开始，定时器之后显示什么？",
    "options": [
      "12，因为每个函数式更新都会接收先前排队的值",
      "11，因为定时器只捕获陈旧 state",
      "10，因为定时器无法批处理",
      "错误，因为 setter 在定时器中会过期"
    ],
    "correctIndex": 0,
    "explanation": "函数式更新即使在异步回调中也能正确组合，不像从渲染快照捕获的直接值那样。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "id 从 1 变为 2，effect 以 cleanup unsubscribe(id) 订阅。变化前后的日志顺序是什么？",
    "options": [
      "subscribe 1, unsubscribe 1, subscribe 2",
      "subscribe 1, subscribe 2, unsubscribe 1",
      "unsubscribe 2, subscribe 2",
      "仅 subscribe 1，直到卸载"
    ],
    "correctIndex": 0,
    "explanation": "依赖变化时，React 会先运行旧清理，再以新依赖再次调用 effect。",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "prevRef 起初为 undefined，effect 在每次提交后把 value 复制进去。当 value 从 1 变为 2 时，在该次渲染中于渲染时读取 prevRef.current 显示什么？",
    "options": [
      "1，即先前 effect 已提交的值",
      "2，因为 effect 在渲染前被复制",
      "永远为 undefined",
      "读取 ref 时出错"
    ],
    "correctIndex": 0,
    "explanation": "渲染期间该 ref 仍持有先前已提交的值；effect 只会在本次提交之后将其更新为 2。",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Factory 返回 a * b。Props 从 a=2,b=3 变为 a=2,b=4（只有 b 变化），且依赖是 [a, b]。跨挂载加上该次更新，factory 运行多少次？",
    "options": [
      "两次，每组不同依赖各一次",
      "一次，因为 a 未变化",
      "三次，包括一次被丢弃的渲染",
      "挂载后零次"
    ],
    "correctIndex": 0,
    "explanation": "其中一个所列依赖变化了，因此 useMemo 会重新计算。它在挂载时运行一次，在依赖对变化时再运行一次。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "props"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "MemoChild 从 useCallback(save, [id]) 接收 onSave。与 id 无关的父组件 state 变化两次，随后 id 变化。MemoChild 何时因 onSave 标识而重新渲染？",
    "options": [
      "每次父组件渲染时",
      "从不，因为函数按函数体比较",
      "仅在 id 变化后，当 useCallback 返回新函数时",
      "仅在挂载时"
    ],
    "correctIndex": 2,
    "explanation": "id 未变时回调标识保持稳定，因此 memo 可以跳出渲染，直到该依赖发生变化。",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Switch reducer 处理 'next'（page + 1）和 'reset'（page = 1），从 page 3 开始。依次派发 next、next、reset 后 page 是多少？",
    "options": [
      "3，因为 reset 被忽略",
      "5，因为 reset 只清除错误",
      "1，在达到 5 后又被重置",
      "错误，因为字符串不能是 action"
    ],
    "correctIndex": 2,
    "explanation": "每个派发的 action 都按顺序运行 reducer，最后的 reset action 把 page 设回 1。",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "一个消费者被 memo 包裹，但它读取的 context 的 Provider 值每次父组件渲染都是新对象 { theme: 'dark' }。父组件以相同的 theme 文本重新渲染。该消费者会再次渲染吗？",
    "options": [
      "会，因为 context 按标识变化，且绕过了 memo",
      "不会，memo 会阻止 context 更新",
      "仅当该消费者同时有 props 时才会",
      "它会改为卸载"
    ],
    "correctIndex": 0,
    "explanation": "useContext 在 memo 之下订阅：新的 context 值引用会使消费者重新渲染，即使消费者组件已被记忆化。",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "memoization"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Header 和 Sidebar 各自调用 useOpen()。Header 的切换打开为 true。Sidebar 的 useOpen 值保持什么？",
    "options": [
      "true，通过 Hook 函数共享",
      "undefined，直到 Header 卸载",
      "false，因为每次 Hook 调用都拥有独立的 state",
      "与 Header 相同的对象引用"
    ],
    "correctIndex": 2,
    "explanation": "自定义 Hook 的 state 是按调用点隔离的。切换一个实例不会触及另一个实例的 useState。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "过渡正在过滤大列表期间，UI 显示 pending ? 'Filtering…' : oldResults。pending 为 true 时可见的是什么？",
    "options": [
      "没有先前结果的空白区域",
      "仅 Filtering 这个单词，列表不可能存在",
      "Filtering… 加上先前的结果，直到过渡提交为止",
      "错误边界后备内容"
    ],
    "correctIndex": 2,
    "explanation": "Pending 标志表示过渡工作未完成，因此界面通常在忙碌指示下保留旧结果。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "一个处理函数安排 setTimeout(() => { const [x] = useState(0); })。定时器触发时会发生什么？",
    "options": [
      "React 抛出 Hook 错误，因为 Hook 不能在回调内部运行",
      "它创建了嵌套组件 state",
      "它只记录一条无害警告",
      "React 会忽略该定时器"
    ],
    "correctIndex": 0,
    "explanation": "Hook 仅在组件或自定义 Hook 渲染期间有效。从定时器回调调用 Hook 违反了 Hooks 规则。",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "events"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "两个本地计数为 5（第一个）和 9（第二个）的 Counter 以 key={index} 列出。它们标签的顺序交换为 [second, first]。哪个计数留在第一行的位置？",
    "options": [
      "9 带着它的标签移到了第一个位置",
      "两者重新排序后都重置为 0",
      "错误，因为索引 key 被禁止",
      "5，因为索引 key 让 state 留在位置上，而不是跟随项目"
    ],
    "correctIndex": 3,
    "explanation": "索引 key 按位置标识实例。重新排序数据会把该位置的 state 与新标签一起呈现。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "同一位置从 <div> 切换为 <section>，内部子 Counter 的计数为 4。在相同 key 下切换之后，Counter 显示什么？",
    "options": [
      "4，因为位置和 key 都被保留",
      "错误，因为 section 不能包含 div",
      "仅当 section 有 key 时才是 4",
      "0，因为改变元素类型会重新挂载该子树"
    ],
    "correctIndex": 3,
    "explanation": "类型变化会丢弃旧的 fiber 子树，与 key 无关，因此后代 state 会以全新方式初始化。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "挂载期间，一个 map 返回不带 key 的速记 fragment：items.map(x => <><dt>{x.t}</dt></>)。React 会做什么？",
    "options": [
      "它在运行时抛出语法错误",
      "它悄悄自动分配索引 key",
      "它移除 dt 元素",
      "它渲染这些术语，并警告列表中的每个子元素都应有唯一的 key"
    ],
    "correctIndex": 3,
    "explanation": "运行时渲染会成功，但 React 会警告，因为未带 key 的元素列表需要显式 key 才能保持稳定标识。",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "一个 portal 按钮被点击，其 React 父 div 上的处理函数记录日志。该 portal 的目标是 document.body。会发生什么日志？",
    "options": [
      "父处理函数运行，因为事件沿 React 树冒泡",
      "没有父日志；body 处理函数将其替代",
      "只有 document 处理函数能运行",
      "portal 目标 div 的同级元素记录日志"
    ],
    "correctIndex": 0,
    "explanation": "Portal 子元素仍是逻辑后代，因此合成事件照常沿其 React 祖先向上冒泡。",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "<ChildBad /> 在渲染期间于一个类边界内部抛错，该边界的 getDerivedStateFromError 返回 { failed: true }。会出现什么？",
    "options": [
      "空白屏幕，错误继续传播",
      "边界的后备 UI，而非 ChildBad",
      "错误信息作为唯一的文本节点",
      "ChildBad 的部分输出"
    ],
    "correctIndex": 1,
    "explanation": "错误边界捕获后代的渲染错误，并以提交的后备 UI 取代崩溃的子树。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "LazyPanel 挂起，随后其 import 完成解析。Suspense 后备内容 'Loading panel' 曾显示。解析完成后屏幕上是什么？",
    "options": [
      "已加载的 Panel 内容取代后备内容",
      "永远显示 Loading panel",
      "错误边界消息",
      "后备内容和 Panel 都堆叠着"
    ],
    "correctIndex": 0,
    "explanation": "模块解析后，React 会重试被挂起的渲染，并以 Panel 取代后备内容提交。",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Widget.js 默认导出 Widget，但代码执行 lazy(() => import('./Widget').then(m => ({ default: m.Widget })))。加载后会发生什么？",
    "options": [
      "它无法渲染 Widget，因为 m.Widget 作为默认组件是 undefined",
      "它渲染 Widget，因为适配器会将其重命名",
      "它会自动回退到命名导出检测",
      "React 改为读取文件名"
    ],
    "correctIndex": 0,
    "explanation": "适配器把有效的默认导出覆盖为不存在的命名导出，因此 lazy 接收到无效组件。",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "jsx"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "代码运行 document.querySelector('#' + id)，其中 useId() 给出的 id 是 ':r1:'。最可能的结果是什么？",
    "options": [
      "它总是能选中带标签的输入框",
      "无匹配或无效选择器的 SyntaxError，因为 ':' 开头表示伪类，除非经过转义",
      "React 会安全地重写该选择器",
      "它按组件名选中"
    ],
    "correctIndex": 1,
    "explanation": "生成的 id 中的字符（例如冒号）在选择器中必须做 CSS 转义。未转义的冒号会被解析为伪类语法。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "一个 Field 用 useId 作 htmlFor，并用 renderToString 在服务器渲染，然后用相同树进行水合。服务器与客户端的 id 有何关系？",
    "options": [
      "它们两边各自独立随机",
      "客户端丢弃服务器的 id",
      "服务器 id 为空",
      "它们一致，因为 useId 对同一树位置是确定性的"
    ],
    "correctIndex": 3,
    "explanation": "确定性的 id 正是 useId 对 SSR 的意义：相同的树会生成相同的 id，避免水合不匹配。",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "服务器 HTML 显示来自 localStorage 保护代码的 'Welcome, guest'，但第一次客户端渲染产生 'Welcome, Ada'。开发环境水合会报告什么？",
    "options": [
      "因为文本相似而静默成功",
      "服务器语法错误",
      "自动合并两个字符串",
      "水合不匹配警告，并对该内容进行客户端恢复"
    ],
    "correctIndex": 3,
    "explanation": "服务器与客户端第一次渲染文本不同属于水合不匹配；React 会发出警告，并对不匹配的区域重新渲染客户端内容。",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "一个正在运行的 Vite 应用的 Counter 显示 4。你只编辑其按钮标签文本并保存。Fast Refresh 会更新什么？",
    "options": [
      "新标签出现，计数器保持 4",
      "计数器每次保存都重置为 0",
      "因为 state 变化，整个浏览器重载",
      "Fast Refresh 拒绝更新有状态的文件"
    ],
    "correctIndex": 0,
    "explanation": "Fast Refresh 在更换编辑过的渲染代码的同时保留兼容的组件 state。",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "在 DevTools Profiler 中点击一次按钮并检查该次提交。提交列表对这次点击揭示了什么？",
    "options": [
      "仅服务器响应时间",
      "localStorage 的内容",
      "该次提交中渲染了哪些组件以及提交耗时",
      "CSS 特异度计算"
    ],
    "correctIndex": 2,
    "explanation": "Profiler 记录已提交的渲染及其时长，让你看到一次交互的实际更新成本。",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "一个测试在触发加载后等待 screen.findByText('Ready')。为什么在该处用 findBy 而不是立即用 getBy？",
    "options": [
      "getBy 永远找不到异步文本",
      "findBy 会强制服务器渲染",
      "findBy 查询禁止使用 act",
      "findBy 会在元素出现或超时之前重试，能处理异步渲染"
    ],
    "correctIndex": 3,
    "explanation": "findBy* 查询会以 waitFor 的语义轮询，因此能容忍在触发之后到达的更新。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "hooks"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "输入直接设置 q，并在 startTransition 内过滤结果。一次击键之后，屏幕上什么是一致的？",
    "options": [
      "旧的 q 和新结果",
      "在所有情况下新 q 和过滤结果都瞬间同步",
      "输入框中的新 q 仍显示着先前的结果",
      "取代输入框的 Suspense 后备内容"
    ],
    "correctIndex": 2,
    "explanation": "紧急输入立即提交，而昂贵的过滤仍停留在未完成的过渡中。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "q 从 'pen' 变为 'pencil'，但在繁忙渲染期间 useDeferredValue(q) 仍返回 'pen'。延迟列表过滤包含什么？",
    "options": [
      "立即匹配 pencil 的项目",
      "匹配 pen 的项目，直到延迟值追上 pencil 为止",
      "完全没有项目",
      "整个未过滤的列表"
    ],
    "correctIndex": 1,
    "explanation": "已渲染的延迟值滞后于紧急的输入值，因此下游工作继续使用先前的搜索文本。",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "在 flushSync 内调用 setOpen(true) 后，代码读取 listRef.current.scrollHeight。测量的是哪个高度？",
    "options": [
      "打开更新已提交后的高度，包括新行",
      "React 重新渲染前的高度",
      "直到下一动画帧才为零",
      "服务器渲染的高度"
    ],
    "correctIndex": 0,
    "explanation": "flushSync 同步提交更新，因此后续的 DOM 读取会观察到已刷新的布局。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "refs"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "一个 Promise.then 回调把 count 设为 1、把 label 设为 'done'。React 18 显示的单个提交结果是什么？",
    "options": [
      "一次批处理渲染后，count 1 和 label done 一起出现",
      "count 更新，label 等待另一次提交",
      "在超时前两者都不更新",
      "在 promise 中更新时出错"
    ],
    "correctIndex": 0,
    "explanation": "自动批处理把同一 promise 回调中安排的更新分组为一次渲染。",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "events"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "一个纯 App 在函数体内记录 'render'。在开发环境包在 StrictMode 中时，初次挂载有多少次渲染日志？",
    "options": [
      "仅一次渲染过程",
      "一次提交前记录两次渲染过程",
      "零次，Strict Mode 会隐藏渲染日志",
      "生产环境中四次"
    ],
    "correctIndex": 1,
    "explanation": "Strict Mode 在开发环境中双重调用渲染函数以暴露不纯，并丢弃其中一个结果。",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "一个 React 19 回调 ref 返回 () => console.log('bye')。卸载时会记录什么？",
    "options": [
      "bye，来自返回的清理函数",
      "null，只有以 null 调用这一约定仍然适用",
      "什么都不记录，清理被吞掉了",
      "因返回函数而出错"
    ],
    "correctIndex": 0,
    "explanation": "React 19 在分离时运行回调 ref 返回的清理，而不是只依赖以 null 调用回调。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "一个内联 ref 回调对节点记录 'on'、对 null 记录 'off'，且不返回清理。该组件以新的回调标识重新渲染。该次重新渲染前后记录的序列是什么？",
    "options": [
      "仅在挂载时记录一次 on",
      "什么都不记录，标识变化被忽略",
      "仅记录 off 且不再重新附上",
      "先 off 后 on，因为 React 分离旧回调并附上新回调"
    ],
    "correctIndex": 3,
    "explanation": "当回调标识变化时，React 在提交期间以 null 调用先前的 ref，并以节点调用新的 ref。",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Wrap 以两个 span 子元素调用 Children.only(props.children)。渲染时会发生什么？",
    "options": [
      "它渲染第一个 span",
      "它连接两个 span",
      "React 抛错，因为 Children.only 期望恰好一个子元素",
      "它返回一个包含两项的数组"
    ],
    "correctIndex": 2,
    "explanation": "Children.only 断言只有一个子节点，在给定零个或多个子元素时会抛错。",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Handlers 对象是 { value: 'typed', onChange: save }。代码渲染 <input value=\"fixed\" {...handlers} />。什么控制该字段？",
    "options": [
      "较早的字面 prop 总是胜出",
      "后展开的 props 胜出，因此 value 是 'typed' 且 onChange 是 save",
      "React 对重复的 value 来源报错",
      "该字段变为非受控"
    ],
    "correctIndex": 1,
    "explanation": "展开顺序很重要：展开之后的的属性覆盖先前的，顺序颠倒时反之亦然。",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "forms"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "当 flag 为 true 时，<div>{flag}{false}{'A'}{true}{'B'}</div> 中出现什么文本？",
    "options": [
      "truefalseABtrue",
      "AB，因为布尔子元素渲染为空",
      "ABtrue",
      "混用布尔值时出错"
    ],
    "correctIndex": 1,
    "explanation": "true 和 false 子元素会被渲染器忽略，只剩下字符串子元素。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "items 为空且代码是 <section>{items.length && <List />}</section>。该 section 包含什么？",
    "options": [
      "什么都不包含，因为该表达式为假值",
      "仅后备词 empty",
      "&& 与数组混用时出错",
      "可见文本数字 0，因为 0 是可渲染子元素"
    ],
    "correctIndex": 3,
    "explanation": "当左操作数是 0 时，&& 的结果为 0，React 会渲染该数字而不是元素。",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "哪个样式对象产生不带 px 后缀的 opacity 0.5 和 z-index 10？\n\n```\n<div style={{ opacity: 0.5, zIndex: 10 }} />\n```",
    "options": [
      "两者都变成 0.5px 和 10px",
      "React 把 opacity 和 zIndex 视为无单位数值属性",
      "React 拒绝数值样式值",
      "它们会被转换为类名"
    ],
    "correctIndex": 1,
    "explanation": "已知的无单位 CSS 属性在 React 样式对象中接受裸数字，而有尺寸的属性会自动获得 px。",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "一个受控 textarea 有 value={bio} 且 onChange 更新 bio。用户输入 'a' 后再输入 'b'。绑定到 bio 的预览显示什么？",
    "options": [
      "仅 b，因为受控值会从 props 替换",
      "ba，因为事件顺序颠倒",
      "失焦前什么都不显示",
      "ab，通过两次 state 更新累积"
    ],
    "correctIndex": 3,
    "explanation": "每次击键都经由 onChange 流入 state，受控 textarea 以累积的字符串重新渲染。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "一个非受控的 name 输入框有 ref={nameRef}。提交时处理函数读取 nameRef.current.value。如果用户输入了 'Sam'，保存的是什么？",
    "options": [
      "总是初始 defaultValue ''",
      "React 自动创建的 state 值",
      "undefined，因为 ref 不能被读取",
      "Sam，在提交时直接从 DOM 节点读取"
    ],
    "correctIndex": 3,
    "explanation": "在事件处理函数中读取 ref.current 可得到实时的 DOM 值，无需在 state 中跟踪击键。",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "带 key 的 Fragment 行各自包含一个有自己计数的 Counter，并被重新排序。一个 Counter 达到 7 的行从第二位移到第一位。7 在哪里？",
    "options": [
      "移到排序后成为第二位的那一行",
      "仍在那一行的 Counter 内，现显示为第一位",
      "丢失了，因为 fragment 会重置 state",
      "被复制到另一个 Counter"
    ],
    "correctIndex": 1,
    "explanation": "带 key 的 fragment 标识该行实例，因此其后代 Counter 的 state 会随重新排序一起移动。",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "memo 读取 arePropsEqual(prev, next) { return prev.id === next.id; }，且 label 从 'old' 变为 'new'，id 相同。被跳过的渲染会保留显示哪个 label？",
    "options": [
      "new，因为比较无法跳过更新",
      "自定义比较时出错",
      "两个 label 交替出现",
      "old，被自定义比较有意抑制"
    ],
    "correctIndex": 3,
    "explanation": "返回 true 表示 props 相等，因此 React 复用先前输出，变化的 label 按该比较设计被忽略。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Provider 的值是 useMemo(() => ({ theme }), [theme])，一个 memo 消费者读取它。一个无关的 provider state 变化使 provider 重新渲染。该 memo 消费者会跳出渲染吗？",
    "options": [
      "不会，context 总会在 provider 渲染时强制消费者更新",
      "会，如果它自身的 props 也相等，因为 context 值引用未变化",
      "它会卸载并重新挂载",
      "仅在 Strict Mode 中会"
    ],
    "correctIndex": 1,
    "explanation": "对 Provider 值进行记忆化可跨无关渲染保持标识，使被记忆化的消费者得以跳过。",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "memoization"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "父组件存储 childElement = useMemo(() => <Badge />, []) 并将其传入 memo Wrapper。父组件 state 变化两次。Badge 渲染多少次？",
    "options": [
      "仅挂载时一次，因为 Wrapper 收到相同的元素并跳出渲染",
      "三次，每次父组件渲染一次",
      "仅因 Strict Mode 两次",
      "生产环境中挂载后从不渲染"
    ],
    "correctIndex": 0,
    "explanation": "保留元素对象使 Wrapper 的 children prop 保持 Object.is 相等，因此 memo 可以跳过该子树。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "async Page 等待数据库查询并返回 <p>{title}</p>，旁边是一个 ClientButton。在 RSC 框架中哪句话正确？",
    "options": [
      "Page 带着数据库凭据在浏览器中运行",
      "ClientButton 必须在服务器上导入才能水合",
      "Page 在服务器上运行并直接访问数据；ClientButton 在浏览器中处理交互",
      "两个组件都仅在服务器上执行"
    ],
    "correctIndex": 2,
    "explanation": "Server Component 在服务器上获取数据并渲染，而被标记的客户端叶子接收 props 并提供交互性。",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "renderToString(<App />) 渲染 App，其 effect 记录 'effect'。关于返回的 HTML 和日志，哪项正确？",
    "options": [
      "effect 在 HTML 产生之前记录",
      "HTML 在水合前为空",
      "effect 运行两次",
      "HTML 包含 App 标记，且 effect 不在服务器上运行"
    ],
    "correctIndex": 3,
    "explanation": "Effect 是客户端同步；服务器渲染产生标记时不会提交 effect。",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "一个测试以 act(() => { fireEvent.click(button); }) 包裹计数器点击，然后断言文本为 1。为什么该断言可靠地通过？",
    "options": [
      "fireEvent 在服务器上渲染",
      "断言会触发水合",
      "React 跨测试文件批处理",
      "act 在断言前已刷新点击的 state 更新"
    ],
    "correctIndex": 3,
    "explanation": "用 act 包裹交互可确保待处理更新和 effect 在断言检查 DOM 之前完成。",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "batching"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "一个非受控输入框使用 key={userId} 和 defaultValue=''。用户输入 'hello'，随后 userId 变化。重新挂载的输入框显示什么？",
    "options": [
      "空字段，因为新 key 挂载了全新 DOM 输入框",
      "hello 通过 defaultValue 变化保留",
      "改变 key 时出错",
      "hello，因为 key 会合并值"
    ],
    "correctIndex": 0,
    "explanation": "改变 key 会创建一个从 defaultValue 初始化的新输入框实例，并丢弃先前 DOM 拥有的文本。",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "forms"
    ]
  }
];
