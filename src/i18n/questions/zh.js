// React questions (zh), from the standalone question bank.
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
    "explanation": "React 组件是可复用的 UI 单元，它接受输入，并返回描述屏幕上应显示内容的的元素。",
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
    "question": "该组件渲染了什么元素？\nfunction Badge() {\n  return <strong className=\"tag\">Ready</strong>;\n}",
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
    "question": "该组件渲染什么？\nfunction Sum() {\n  return <p>{2 + 3}</p>;\n}",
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
    "question": "<Greeting name=\"Ada\" /> 与以下组件一起时显示什么？\nfunction Greeting(props) {\n  return <h1>Hello, {props.name}</h1>;\n}",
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
    "question": "该组件最初渲染的文本是什么？\nfunction Counter() {\n  const [count, setCount] = useState(10);\n  return <span>{count}</span>;\n}",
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
    "question": "点击按钮一次后显示什么？\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}",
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
    "question": "当 show 为 false 时渲染什么？\nfunction Note({ show }) {\n  return <div>{show && <p>Visible</p>}</div>;\n}",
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
    "question": "当 loggedIn 为 true 时产生什么输出？\nfunction Status({ loggedIn }) {\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\n}",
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
    "question": "列表中显示什么文本？\nfunction List() {\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\n}",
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
    "question": "用户向空输入框键入 \"Z\" 后，value 中存储了什么？\nfunction Field() {\n  const [value, setValue] = useState(\"\");\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\n}",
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
    "question": "<Panel><b>Hi</b></Panel> 在此 Panel 下渲染什么？\nfunction Panel({ children }) {\n  return <section>{children}</section>;\n}",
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
    "question": "该组件添加了多少个额外包装 DOM 元素？\nfunction Pair() {\n  return <><dt>A</dt><dd>1</dd></>;\n}",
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
    "question": "<Wrap><a /><b /></Wrap> 时该 Wrap 显示什么？\nimport { Children } from \"react\";\nfunction Wrap(props) {\n  return <div>{Children.count(props.children)}</div>;\n}",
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
    "question": "点击一次后显示的计数是多少？\nfunction C() {\n  const [n, setN] = useState(0);\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\n  return <button onClick={go}>{n}</button>;\n}",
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
    "question": "日志行何时输出？\nfunction App() {\n  useEffect(() => { console.log(\"effect\"); }, []);\n  return <p>App</p>;\n}",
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
    "question": "点击按钮时显示的计数会发生什么？\nfunction C() {\n  const r = useRef(0);\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\n}",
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
    "question": "跨重新渲染 compute 被调用的频率如何？\nfunction C({ a }) {\n  const v = useMemo(() => compute(a), [a]);\n  return <p>{v}</p>;\n}",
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
    "question": "当 x 未变化时，什么保持引用稳定？\nfunction C({ x }) {\n  const fn = useCallback(() => doThing(x), [x]);\n  return <button onClick={fn}>Go</button>;\n}",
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
    "question": "一次 dispatch 后 state 是什么？\nfunction reducer(s, a) {\n  return a === \"inc\" ? s + 1 : s;\n}\nfunction C() {\n  const [state, dispatch] = useReducer(reducer, 0);\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\n}",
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
    "question": "没有 Provider 时 Child 显示什么？\nconst Ctx = createContext(\"light\");\nfunction Child() {\n  const theme = useContext(Ctx);\n  return <p>{theme}</p>;\n}",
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
    "question": "该自定义 Hook 最初返回什么？\nfunction useToggle() {\n  const [on, setOn] = useState(false);\n  return [on, () => setOn(v => !v)];\n}",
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
    "question": "React 对该列表发出什么警告？\nitems.map((x) => <li key=\"same\">{x}</li>)",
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
    "question": "提交该表单后会发生什么？\nfunction F() {\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\n}",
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
    "question": "点击按钮一次时记录了什么？\nfunction C() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\n}",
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
    "question": "该更新后 user.name 是什么？\n// user starts as { name: \"Ada\", age: 30 }\nsetUser({ ...user, name: \"Grace\" });",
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
    "question": "渲染了多少个列表项？\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)",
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
    "question": "渲染输出是什么？\nfunction Inner() { return <em>inner</em>; }\nfunction Outer() { return <div><Inner /></div>; }",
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
    "question": "该 JSX 产生什么 DOM 属性？\n<div className=\"box\" />",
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
    "question": "应用了什么内联样式？\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>",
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
    "question": "按钮被禁用了吗？\n<button disabled={false}>Save</button>",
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
    "question": "DOM 中出现什么？\nfunction Nothing() {\n  return null;\n}",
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
    "question": "该列表项中 key 的目的是什么？\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)",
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
    "question": "首次渲染时初始化函数被调用多少次？\nconst [value, setValue] = useState(() => expensive());",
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
    "question": "返回的函数做什么？\nfunction C() {\n  useEffect(() => {\n    const id = setInterval(tick, 1000);\n    return () => clearInterval(id);\n  }, []);\n  return null;\n}",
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
    "question": "挂载后 inputRef.current 引用什么？\nfunction F() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}",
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
    "question": "父组件必须提供什么，子组件才能更新共享 state？\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}",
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
    "question": "该输入框会发生什么？\n<input value=\"fixed\" />",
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
    "question": "记忆化子组件何时跳过重新渲染？\nconst MemoChild = memo(Child);\n<MemoChild name=\"Ada\" />",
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
    "question": "模态内容被放置在哪里？\nfunction Modal() {\n  return createPortal(<div>Hi</div>, document.body);\n}",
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
    "question": "在开发环境 Strict Mode 中，该副作用在挂载时运行多少次？\n<StrictMode><App /></StrictMode>\n// App calls useEffect(() => { ping(); }, [])",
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
    "question": "该点击处理函数发生多少次重新渲染？\nfunction C() {\n  const [a, setA] = useState(0);\n  const [b, setB] = useState(0);\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\n}",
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
    "question": "以下哪项适用于 useId 返回的值？\nfunction F() {\n  const id = useId();\n  return <label htmlFor={id}>Name</label>;\n}",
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
    "question": "向输入框键入 \"x\" 后记录了什么？\n<input onChange={(e) => console.log(e.target.value)} />",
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
    "question": "顺序变化时哪一行保留其 DOM 节点？\nitems.map(item => <Row key={item.id} data={item} />)",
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
    "question": "当 user 为 null 时渲染什么？\nfunction Greet({ user }) {\n  return <div>{user ? user.name : null}</div>;\n}",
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
    "question": "该副作用运行的频率如何？\nfunction C() {\n  useEffect(() => {\n    console.log(\"mounted\");\n  }, []);\n  return null;\n}",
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
    "question": "为什么改变该 key 会重置组件 state？\n<Counter key={userId} />",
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
    "question": "该提交处理函数阻止了什么？\nfunction F() {\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\n}",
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
    "question": "渲染了什么元素？\nfunction F() {\n  const Tag = \"section\";\n  return <Tag className=\"box\">Hi</Tag>;\n}",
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
    "question": "按钮上 title prop 的值是什么？\nfunction F() {\n  const props = { title: \"Save\", disabled: true };\n  return <button {...props}>Go</button>;\n}",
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
    "question": "点击一次前后显示什么？\nfunction App() {\n  const [n, setN] = useState(1);\n  return (\n    <>\n      <p>{n * 2}</p>\n      <button onClick={() => setN(n + 1)}>Next</button>\n    </>\n  );\n}",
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
    "question": "两个兄弟组件需要同一共享值时，state 应该放在哪里？",
    "options": [
      "在每个兄弟组件中独立存放",
      "在它们最近的共同父组件中",
      "在 React 之外的模块级 ref 中",
      "在 portal 容器中"
    ],
    "correctIndex": 1,
    "explanation": "提升 state 会将共享 state 置于最近的共同祖先，它再将值与 updater 作为 props 向下传递。这保持了单一事实来源。",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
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
    "question": "hydrateRoot 的作用是什么？",
    "options": [
      "将 React 事件处理函数附加到服务器生成的标记",
      "删除所有服务器标记并从头重建 DOM",
      "将组件树序列化为 HTML 字符串",
      "在文档 head 中创建 portal"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot 告诉 React 接管已有的服务器 HTML 并附加事件处理函数与 state。客户端标记应与服务器标记匹配，以避免水合不匹配。",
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
    "question": "React 开发者工具可以检查哪些内容？",
    "options": [
      "仅应用于 DOM 节点的 CSS 样式",
      "组件树、props、state 与 Hook 值",
      "仅最终打包器输出",
      "仅应用发出的控制台消息"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools 显示组件层级，并允许你检查每个被选组件的 props、state 与 Hook。性能分析器还记录渲染时间。",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n从 0 开始，两次点击后显示什么文本？",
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
    "question": "function r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\n点击一次后显示什么数字？",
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
    "question": "function App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\n如果 a 保持为 3 不变，而 label 变化两次，那么在三次渲染中 memo 工厂函数会运行多少次？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\nn 从 0 变为 1 后，关于 cb 的哪项说法正确？",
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
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\nChild 会渲染什么文本？",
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
    "question": "function useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\n点击一次后会显示什么？",
    "options": [
      "0",
      "1",
      "2",
      "Nothing"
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
    "question": "function Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\n当两个 Field 渲染时，关于这些 id 的哪项说法正确？",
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
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\n过渡挂起期间，按钮可能会显示什么？",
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
    "question": "function App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\n当 ok 从 true 变为 false 时会发生什么？",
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
    "question": "function App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\n初始挂载时，控制台的输出顺序是什么？",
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
    "question": "function App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nsetItems([\"X\", \"A\", \"B\"]) 后，li DOM 节点会发生什么？",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\n在 React 18 中，一次点击会引起多少次渲染？",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\n在 React 18 中，超时回调会引起多少次渲染？",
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
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n包裹在 StrictMode 中时，开发环境在初始挂载时会记录什么？",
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
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\np 元素被放置在哪里，它的点击事件又会冒泡到哪里？",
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
    "question": "class B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\n如果 B 的某个子组件在渲染期间抛出错误，会出现什么？",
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
    "question": "function App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\ndiv 会包含什么？",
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
    "question": "function App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\nReact 会发出哪条控制台消息？",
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
    "question": "function App() {\n  return <><td>A</td><td>B</td></>;\n}\n这会渲染出什么额外的 DOM 元素？",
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
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n用户输入 x 后，下列哪项正确？",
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
    "question": "function App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\n提交后会发生什么？",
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
    "question": "function Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\n这会渲染什么，什么不会改变？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n点击一次后会显示什么数字？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n点击一次后会显示什么数字？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\neffect 主体会何时运行？",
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
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n两次点击后，记录了什么，按钮又显示什么？",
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
    "question": "function App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\n点击一次后，关于状态的哪项说法正确？",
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
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\n切换 flag 后，child 还会再次被记录吗？",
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
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n状态更新后，C 的消费者会发生什么？",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\nPanel 模块仍在加载时，会显示什么？",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\n如果 Panel.js 只导出 export function Panel()，当 Lazy 渲染时会发生什么？",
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
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\n如果服务器 HTML 与客户端标记在文本内容上不一致，开发环境下 React 的做法是什么？",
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
    "question": "import { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\n关于这次调用的哪项说法正确？",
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
    "question": "async function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\n关于作为服务器组件的 Page，哪项说法正确？",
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
    "question": "act(() => {\n  root.render(<App />);\n});\n在测试中用 act 包裹渲染的主要目的是什么？",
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
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nsetPage(2) 更新是如何处理的？",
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
    "question": "function App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\n这段代码有什么问题？",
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
    "question": "function App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\n这里有什么问题？",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n为什么不推荐这种输入模式？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n点击后按钮会显示什么？",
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
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\n在多次重复渲染中，工厂函数运行的频率是多少？",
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
    "question": "function App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\n初始渲染的值是什么？",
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
    "question": "const C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\nChild 会渲染什么？",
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
    "question": "function Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n点击 go 后，parent 会被记录吗？",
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
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\n包裹在错误边界中时，点击会发生什么？",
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
    "question": "function App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\n在开发环境的 StrictMode 下，挂载时 init 会被记录多少次？",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\n在 React 18 中，Promise 回调会引起多少次渲染？",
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
    "question": "function App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\n当 flag 从 true 变为 false 时，Counter 的状态会怎样？",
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
    "question": "function Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\n渲染阶段会记录什么？",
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
    "question": "function App() {\n  return <SlowList />;\n}\n如果 SlowList 在 startTransition 中渲染，React 在该渲染期间可以做什么？",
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
    "question": "哪种 API 在 React 服务器组件中不可用？",
    "options": [
      "useState",
      "async 和 await",
      "fetch",
      "JSX 组合"
    ],
    "correctIndex": 0,
    "explanation": "服务器组件只在服务器上运行，不能使用交互式状态或 effect。它们可以是异步的、直接获取数据，并组合 JSX。",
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
    "question": "React Developer Tools 可以检查什么？",
    "options": [
      "仅应用到 DOM 节点的 CSS 规则",
      "组件树、props、状态和 Hook 值",
      "仅最终的生产构建输出",
      "仅 React 发出的控制台消息"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools 显示组件层级，并可检查 props、状态和 Hook。它的性能分析器会记录渲染耗时以辅助性能工作。",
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
    "question": "为什么在 JSX 中自定义组件的名称必须以大写字母开头？",
    "options": [
      "Hook 要工作必须用大写名称",
      "小写标签被视为原生宿主元素",
      "JavaScript 禁止小写函数名",
      "React 只支持大写的 CSS 类名"
    ],
    "correctIndex": 1,
    "explanation": "JSX 把小写标签视为 div 这类宿主元素。大写开头的标签则在作用域中解析为组件绑定。",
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
    "question": "useEffect 的清理函数何时运行？",
    "options": [
      "在依赖变化导致 effect 再次运行之前，以及在卸载时",
      "在同一次提交中、effect 主体运行之后立即运行",
      "在渲染阶段、提交之前运行",
      "仅在浏览器标签页关闭时运行"
    ],
    "correctIndex": 0,
    "explanation": "清理在 React 用变化的依赖重新运行 effect 之前运行一次，并在卸载时运行一次。它能释放订阅、计时器和监听器。",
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
    "explanation": "自定义 Hook 可以调用其他 Hook 来复用逻辑的函数。调用该 Hook 的每个组件实例都会获得自己独立的状态和 ref。",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "useId 的设计用途是什么？",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n模块挂起期间，会显示什么文本？",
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
    "question": "const Lazy = React.lazy(() => import(\"./Widget\"));\n如果 Widget.js 只有 export function Widget() {}，当 Lazy 渲染时会发生什么？",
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
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n点击按钮时，消费者会发生什么？",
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
    "question": "const C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n会渲染出什么文本？",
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
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n两次点击后，记录了什么，显示了什么？",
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
    "question": "function App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\n初始挂载会记录什么？",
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
    "question": "function Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\n点击一次后，会显示什么？",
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
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n用户输入 z 后，下列哪项正确？",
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
    "question": "function App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\n点击一次后，会出现什么文本？",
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
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\n切换 flag 后，child 还会再次被记录吗？",
    "options": [
      "会，因为每次父组件渲染都会重新渲染子组件",
      "会，因为 memo 只适用于类组件",
      "不会，因为 fragment 会让子组件重新挂载",
      "不会，因为 n prop 浅比较相等"
    ],
    "correctIndex": 3,
    "explanation": "React.memo 把新 props 与旧 props 比较。由于 n 仍为 1，React 跳过子组件的渲染，也不会出现日志。",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\n在多次重复渲染中，工厂函数运行的频率是多少？",
    "options": [
      "只运行一次",
      "从不运行",
      "隔一次渲染运行一次",
      "每次渲染都运行，因为依赖的对象每次都是新的"
    ],
    "correctIndex": 3,
    "explanation": "依赖数组每次渲染都有一个新的对象字面量。它永远不会与上一个对象在 Object.is 下相等，因此 useMemo 会重新计算。",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\n更新挂起期间，按钮可能显示什么？",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n为什么不推荐这种输入模式？",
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
    "question": "import { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\n以下哪项正确？",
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
    "question": "function App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\n开发环境中可能发生什么？",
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
    "question": "async function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\n作为服务器组件时，关于 Page 哪项说法正确？",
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
    "question": "'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n该指令启用了什么？",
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
    "question": "import { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\n这个 API 提供了什么？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n在 React DevTools Profiler 中，点击按钮后可以观察到什么？",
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
    "question": "act(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\n断言前为什么要使用 act？",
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
    "question": "function App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\n如果 Child 挂起，最近的 fallback 是哪个？",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\n上面的动态 import 由什么触发？",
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
    "question": "function App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\n点击时发生什么？",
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
    "question": "function App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\n如果 show 从 true 变为 false，提交期间会记录什么？",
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
    "question": "function App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\n在输入框中输入 a 后，Mirror 会收到什么？",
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
    "question": "function App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n用户勾选该框后，以下哪项正确？",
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
    "question": "function App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\n点击一次后，会出现什么文本？",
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
    "question": "const Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\nn 变化后，row 还会再次被记录吗？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\n点击一次后，会显示什么，read 又发生了什么变化？",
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
    "question": "async function Page() {\n  return <ClientButton label=\"save\" />;\n}\n如果 ClientButton 是客户端组件，以下哪点为真？",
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
    "question": "import { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\n这里 useId 有什么用？",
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
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\nhydrateRoot 对已有标记做了什么？",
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
    "question": "await act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\n为什么使用异步 act？",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\n为什么把 setQ 放在过渡之外？",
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
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\n显示 busy 期间，哪一页的内容仍可能已提交？",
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
    "question": "function Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\nReact DevTools 对 Card 可以显示什么？",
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
    "question": "function App() {\n  return <h1>v1</h1>;\n}\n当 Vite 开发服务器正在运行时，你把返回的文本编辑为 v2。\n通常会发生什么？",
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
    "question": "function App() {\n  return <p>hello</p>;\n}\n当 Vite 为生产环境构建该应用时，会生成什么？",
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
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n点击 hi 后，parent 会被记录吗？",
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
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\n包裹在错误边界中时，点击会发生什么？",
    "options": [
      "边界会渲染它的 fallback",
      "React 记录警告并正常继续",
      "点击被忽略",
      "该错误不会被边界捕获"
    ],
    "correctIndex": 3,
    "explanation": "错误边界不会捕获事件处理函数中抛出的错误。该错误必须在本地用 try 和 catch 处理。",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "function Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\n在 B 内渲染 Bad 时会显示什么？",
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
    "question": "function App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\n包裹在 StrictMode 中时，开发环境初始挂载时 render 会被记录多少次？",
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
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n开发环境 StrictMode 下，初始挂载时会记录什么？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\n在 React 18 中，超时会引起多少次渲染？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n点击一次后会显示什么数字？",
    "options": [
      "0",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "函数式更新器接收最新的排队值。两次递增会组合起来，因此最终显示的数字是 2。",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "function App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\n初始挂载时，Profile 读取了一个挂起的 promise。会渲染什么？",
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
    "question": "const Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\nimport 解析完成后，Suspense 会渲染什么？",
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
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\n会渲染出哪两个文本？",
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
    "question": "function Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\n如果 ids 重排，每个 Item 的状态会怎样？",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\n在测试中，应该用什么来包裹点击并让过渡完成？",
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
  }
];
