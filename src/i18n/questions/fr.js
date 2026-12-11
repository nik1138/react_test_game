// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le mieux un composant React ?",
    "options": [
      "Une fonction ou une classe qui renvoie des éléments React décrivant une partie de l'interface utilisateur",
      "Une règle CSS appliquée à un nœud du DOM",
      "Un outil de build qui regroupe les fichiers JavaScript",
      "Une table de base de données qui stocke l'état de l'interface utilisateur"
    ],
    "correctIndex": 0,
    "explanation": "Un composant React est une unité d'interface utilisateur réutilisable qui accepte des entrées et renvoie des éléments décrivant ce qui doit apparaître à l'écran.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "En quoi le JSX est-il compilé dans un environnement React classique ?",
    "options": [
      "Des chaînes HTML brutes insérées dans le DOM",
      "Des objets de style CSS-in-JS",
      "Des appels à React.createElement ou au runtime automatique jsx",
      "Des objets JSON représentant des réponses du serveur"
    ],
    "correctIndex": 2,
    "explanation": "Le JSX est une syntaxe élégante transformée en appels de création d'éléments ou en le runtime moderne jsx, qui produit de simples objets JavaScript que React peut rendre.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Comment un composant parent transmet-il des données à un composant enfant ?",
    "options": [
      "En modifiant directement l'état de l'enfant",
      "En passant des attributs qui deviennent l'objet props",
      "En appelant useState dans l'enfant",
      "En exportant une variable globale"
    ],
    "correctIndex": 1,
    "explanation": "Les props circulent vers le bas de l'arbre : les attributs écrits sur un composant deviennent des propriétés de l'objet props reçu par l'enfant.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quelle est la différence essentielle entre l'état et les props ?",
    "options": [
      "Les props sont mutables ; l'état est en lecture seule",
      "Les props ne fonctionnent que dans les composants classes",
      "L'état ne peut contenir que des chaînes de caractères",
      "L'état est une mémoire locale du composant qui peut changer, tandis que les props sont des entrées provenant du parent"
    ],
    "correctIndex": 3,
    "explanation": "L'état est une donnée qu'un composant possède et met à jour au fil du temps, tandis que les props sont des valeurs fournies par le parent et ne doivent pas être modifiées.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quel attribut JSX permet d'attacher un gestionnaire de clic à un élément React ?",
    "options": [
      "onClick",
      "onclick",
      "click",
      "handleClick"
    ],
    "correctIndex": 0,
    "explanation": "React utilise des props d'événement en camelCase comme onClick et attend une fonction comme valeur du gestionnaire.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "jsx"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que rend {isVisible && <Panel />} lorsque isVisible vaut false ?",
    "options": [
      "Un <Panel /> vide",
      "La chaîne false",
      "Rien",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque l'opérande gauche vaut false, l'expression && vaut false et React ignore false comme enfant.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Pourquoi React a-t-il besoin d'une clé lors du rendu d'une liste ?",
    "options": [
      "Pour trier la liste automatiquement",
      "Pour donner à chaque élément une identité stable entre les rendus",
      "Pour styliser les éléments de la liste",
      "Pour rendre la liste accessible"
    ],
    "correctIndex": 1,
    "explanation": "Les clés indiquent à React quels éléments ont changé, ont été ajoutés ou retirés, ce qui lui permet de faire correspondre les éléments entre les rendus.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Qu'est-ce qui fait d'un champ de saisie un composant contrôlé dans React ?",
    "options": [
      "Il a une ref attachée",
      "Il se trouve à l'intérieur d'un élément form",
      "Il utilise defaultValue",
      "Sa valeur est pilotée par l'état et modifiée via onChange"
    ],
    "correctIndex": 3,
    "explanation": "Un champ contrôlé prend sa valeur depuis l'état React et met à jour cet état dans un gestionnaire onChange.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "state"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Quel modèle est le plus idiomatique pour un composant qui enveloppe un contenu arbitraire ?",
    "options": [
      "Utiliser props.children pour rendre le JSX imbriqué",
      "Copier le balisage enfant dans le fichier parent",
      "Cloner le DOM après le montage",
      "Passer du HTML sous forme de chaîne"
    ],
    "correctIndex": 0,
    "explanation": "Children permet à un composant enveloppe de rendre le JSX que le parent place entre ses balises ouvrante et fermante.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Qu'offrent <React.Fragment> ou <></> ?",
    "options": [
      "Un élément enveloppe réel dans le DOM",
      "Une nouvelle instance de composant",
      "Le regroupement de plusieurs enfants sans ajouter de nœud au DOM",
      "Une boîte de mise en page CSS"
    ],
    "correctIndex": 2,
    "explanation": "Les fragments regroupent plusieurs enfants en JSX sans ajouter d'élément supplémentaire à l'arbre DOM.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Dans <Card>Hello</Card>, comment Card accède-t-il au texte Hello ?",
    "options": [
      "Via props.text",
      "Via props.children",
      "Via this.innerHTML",
      "Via useRef"
    ],
    "correctIndex": 1,
    "explanation": "Le JSX imbriqué est transmis à un composant sous forme de la prop spéciale children, que le composant peut placer dans sa sortie.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "props"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Où un Hook React peut-il être appelé ?",
    "options": [
      "À l'intérieur de boucles",
      "À l'intérieur de fonctions imbriquées",
      "À l'intérieur de gestionnaires d'événements",
      "Au niveau supérieur d'un composant fonction ou d'un Hook personnalisé"
    ],
    "correctIndex": 3,
    "explanation": "Les Hooks doivent être appelés dans le même ordre à chaque rendu ; ils appartiennent donc au niveau supérieur des composants ou des Hooks personnalisés.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Que devient la valeur initiale passée à useState(initial) ?",
    "options": [
      "Elle n'est utilisée que pour le premier rendu",
      "Elle est appliquée à chaque rendu",
      "Elle est ignorée sauf si le composant est une classe",
      "Elle se réinitialise à chaque changement de props"
    ],
    "correctIndex": 0,
    "explanation": "L'argument initial est utilisé lorsque l'état est créé ; les rendus suivants lisent la valeur d'état courante.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Quand la fonction passée à useEffect s'exécute-t-elle par défaut ?",
    "options": [
      "Avant chaque rendu",
      "De façon synchrone pendant le rendu",
      "Après la validation du composant dans le DOM",
      "Uniquement au démontage"
    ],
    "correctIndex": 2,
    "explanation": "Les effets s'exécutent après que React a validé le rendu dans le DOM, ce qui les maintient hors de la phase de rendu.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque vous écrivez dans ref.current ?",
    "options": [
      "Le composant se rend immédiatement à nouveau",
      "La valeur change sans déclencher de nouveau rendu",
      "React lève une erreur",
      "La valeur est effacée au rendu suivant"
    ],
    "correctIndex": 1,
    "explanation": "Les refs sont des conteneurs mutables dont les mises à jour ne planifient pas de nouveau rendu, contrairement aux mises à jour d'état.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Que renvoie useMemo(fn, deps) ?",
    "options": [
      "Une fonction de rappel mémoïsée",
      "Un objet ref",
      "Un setter d'état",
      "Le résultat mis en cache de l'appel à fn lorsque les deps sont inchangées"
    ],
    "correctIndex": 3,
    "explanation": "useMemo met en cache la valeur calculée et ne la recalcule que lorsqu'une des dépendances change.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Que met en cache useCallback(fn, deps) ?",
    "options": [
      "L'identité de la fonction entre les rendus",
      "La valeur renvoyée par fn",
      "La sortie de rendu d'un composant",
      "Un nœud DOM"
    ],
    "correctIndex": 0,
    "explanation": "useCallback renvoie le même objet fonction entre les rendus tant que les dépendances restent égales.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quels arguments une fonction reducer reçoit-elle ?",
    "options": [
      "props et state",
      "action uniquement",
      "state et action",
      "dispatch et state"
    ],
    "correctIndex": 2,
    "explanation": "Un reducer a la signature (state, action) => newState et est appelé par useReducer pour chaque action envoyée.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Que renvoie useContext(MyContext) ?",
    "options": [
      "Une fonction de dispatcheur",
      "La valeur du Provider correspondant le plus proche",
      "L'objet contexte lui-même",
      "Une ref vers le DOM"
    ],
    "correctIndex": 1,
    "explanation": "useContext lit la valeur fournie par le Provider le plus proche au-dessus du composant appelant.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Quelle convention de nommage identifie un Hook personnalisé ?",
    "options": [
      "Commencer par get, comme getState",
      "Être une méthode de classe",
      "Être exporté par défaut",
      "Commencer par use et pouvoir appeler d'autres Hooks"
    ],
    "correctIndex": 3,
    "explanation": "Les Hooks personnalisés sont des fonctions dont les noms commencent par use, ce qui permet aussi aux règles de lint de vérifier l'ordre d'appel des Hooks.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Pourquoi useId est-il utile ?",
    "options": [
      "Il génère des ID stables correspondant entre le rendu serveur et le rendu client",
      "Il crée un nœud DOM unique",
      "Il remplace les clés dans les listes",
      "Il stocke l'état dans localStorage"
    ],
    "correctIndex": 0,
    "explanation": "useId produit des ID uniques dans l'arbre et cohérents pendant l'hydratation, évitant ainsi les problèmes d'accessibilité.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Que fait startTransition ?",
    "options": [
      "Il annule les requêtes réseau en attente",
      "Il retarde le rendu jusqu'au démontage",
      "Il marque les mises à jour d'état comme non urgentes afin qu'elles puissent être interrompues",
      "Il crée une nouvelle racine"
    ],
    "correctIndex": 2,
    "explanation": "Les mises à jour à l'intérieur de startTransition sont traitées comme de priorité inférieure afin que les interactions urgentes puissent être rendues en premier.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quel usage viole les règles des Hooks ?",
    "options": [
      "Appeler useState en haut d'un composant",
      "Appeler useState à l'intérieur d'une instruction if",
      "Appeler useEffect à l'intérieur d'un Hook personnalisé",
      "Appeler useRef deux fois dans un même composant"
    ],
    "correctIndex": 1,
    "explanation": "Les appels conditionnels modifient l'ordre des Hooks entre les rendus et brisent la correspondance positionnelle sur laquelle React s'appuie.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Qu'est-ce que la phase de validation (commit) dans React ?",
    "options": [
      "Le calcul de l'arbre d'éléments",
      "L'exécution de l'étape de build",
      "La sérialisation du HTML sur le serveur",
      "L'application des changements au DOM après le rendu"
    ],
    "correctIndex": 3,
    "explanation": "Le rendu calcule l'arbre souhaité, puis la phase commit applique les mutations DOM résultantes et exécute les effets de mise en page.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Pourquoi des clés stables sont-elles importantes pendant la réconciliation ?",
    "options": [
      "Elles permettent à React de réutiliser les instances de composants et de préserver l'état",
      "Elles accélèrent le rendu en sautant toutes les comparaisons",
      "Elles sont nécessaires pour les classes CSS",
      "Elles suppriment le besoin des props"
    ],
    "correctIndex": 0,
    "explanation": "Une clé stable permet à React de reconnaître le même élément logique entre les rendus, de sorte que son état de composant et son nœud DOM peuvent être préservés.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "À haut niveau, qu'est-ce qu'une Fiber dans React ?",
    "options": [
      "Une primitive d'animation CSS",
      "Une API navigateur pour l'écoute d'événements",
      "L'unité de travail interne utilisée pour le rendu incrémental",
      "Un utilitaire de test"
    ],
    "correctIndex": 2,
    "explanation": "React représente le travail sous forme de nœuds fiber afin que le rendu puisse être divisé, mis en pause et repris au lieu d'être exécuté comme un seul appel bloquant.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Que fait le batching automatique dans React 18 ?",
    "options": [
      "Il supprime le besoin des setters d'état",
      "Il combine plusieurs mises à jour d'état en un seul nouveau rendu",
      "Il exécute les effets avant le rendu",
      "Il désactive le Strict Mode"
    ],
    "correctIndex": 1,
    "explanation": "Le batching regroupe les mises à jour d'état provenant du même événement en une seule passe de rendu, évitant des vues intermédiaires incohérentes.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Que fait le Strict Mode en développement ?",
    "options": [
      "Il masque tous les avertissements de la console",
      "Il minifie le bundle de production",
      "Il désactive les gestionnaires d'événements",
      "Il invoque deux fois les rendus et les effets pour révéler les modèles dangereux"
    ],
    "correctIndex": 3,
    "explanation": "Le Strict Mode exécute intentionnellement des contrôles supplémentaires en développement pour exposer les rendus impurs et l'absence de nettoyage des effets.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Qu'est-ce qui est vrai au sujet d'un portail ?",
    "options": [
      "Il rend les enfants dans un autre nœud DOM tout en conservant l'arbre React",
      "Il modifie la hiérarchie de l'arbre React",
      "Il ne fonctionne que dans les composants classes",
      "Il ne peut pas recevoir d'événements"
    ],
    "correctIndex": 0,
    "explanation": "createPortal place les enfants DOM ailleurs, mais les événements React et le contexte suivent toujours l'arbre des composants.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Quels composants peuvent servir de frontières d'erreur (error boundaries) ?",
    "options": [
      "Tout composant fonction utilisant useState",
      "Uniquement les composants enveloppés par Suspense",
      "Les composants classes dotés de getDerivedStateFromError ou componentDidCatch",
      "Uniquement le composant racine"
    ],
    "correctIndex": 2,
    "explanation": "Les error boundaries sont des composants classes qui interceptent les erreurs de rendu dans leur sous-arbre et affichent une interface de repli.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Que permet Suspense à un composant de faire ?",
    "options": [
      "Intercepter toutes les erreurs d'exécution",
      "Afficher un repli pendant que les composants enfants attendent quelque chose",
      "Mémoïser des fonctions coûteuses",
      "Rendre dans un portail"
    ],
    "correctIndex": 1,
    "explanation": "Suspense affiche un contenu de repli pendant que les descendants sont en suspension lors d'une récupération de données ou d'un chargement paresseux.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quel duo est généralement utilisé pour découper un composant en code splitting ?",
    "options": [
      "memo et useMemo",
      "useRef et createPortal",
      "useState et useEffect",
      "React.lazy et Suspense"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy charge un composant dynamiquement, et Suspense fournit le repli pendant le chargement de ce module.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quel problème le contexte résout-il ?",
    "options": [
      "Passer des données profondément sans passer les props à chaque niveau",
      "Rendre l'état immuable",
      "Regrouper le CSS avec les composants",
      "Rendre les listes plus vite"
    ],
    "correctIndex": 0,
    "explanation": "Le contexte permet à un Provider de fournir des valeurs que des consommateurs profondément imbriqués peuvent lire sans prop drilling.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "props"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Quelle est une utilisation valide d'une ref ?",
    "options": [
      "Déclencher un rendu à chaque changement",
      "Remplacer l'état pour les valeurs de formulaire dans tous les cas",
      "Stocker une valeur précédente sans provoquer de nouveau rendu",
      "Créer un nouveau composant"
    ],
    "correctIndex": 2,
    "explanation": "Les refs peuvent contenir des valeurs mutables telles que des minuteurs ou des valeurs précédentes qui ne doivent pas provoquer de nouveau rendu.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Où l'état doit-il résider lorsque deux composants frères ont besoin de la même valeur ?",
    "options": [
      "Dans chaque frère indépendamment",
      "Dans leur parent commun le plus proche",
      "Dans une variable CSS globale",
      "Dans une ref attachée au document"
    ],
    "correctIndex": 1,
    "explanation": "Remonter l'état au parent commun le plus proche permet aux deux enfants de lire la valeur et de recevoir un setter via les props.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Pour un champ texte contrôlé, qu'est-ce qui doit changer lorsque l'utilisateur tape ?",
    "options": [
      "Le DOM uniquement, sans mise à jour de l'état",
      "L'attribut defaultValue",
      "La clé du champ",
      "L'état qui contient la valeur, via le gestionnaire onChange"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire onChange stocke le nouveau texte dans l'état, et cet état reflue ensuite dans la prop value.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Pourquoi les objets d'état doivent-ils être remplacés plutôt que modifiés ?",
    "options": [
      "React compare les références pour détecter les changements",
      "La mutation est plus lente dans tous les cas",
      "Les objets ne peuvent pas être stockés dans l'état",
      "React gèle tout l'état par défaut"
    ],
    "correctIndex": 0,
    "explanation": "React utilise la comparaison de références ; modifier un objet existant peut donc ne pas planifier de nouveau rendu. Créez plutôt un nouvel objet.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Que fait React.memo(Component) ?",
    "options": [
      "Il empêche le composant de se rendre à nouveau pour toujours",
      "Il le convertit en composant classe",
      "Il saute le nouveau rendu lorsque les props sont superficiellement égales",
      "Il met les effets en cache automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "React.memo compare les props entrantes et saute le rendu lorsqu'elles sont superficiellement égales au dernier rendu.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Quelle affirmation concernant les Server Components est exacte ?",
    "options": [
      "Ils ne s'exécutent que dans le navigateur",
      "Ils se rendent sur le serveur et peuvent garder leur code hors du bundle client",
      "Ils exigent un composant classe",
      "Ils ne peuvent pas utiliser les props"
    ],
    "correctIndex": 1,
    "explanation": "Les Server Components s'exécutent sur le serveur ; leur code et leurs dépendances n'ont donc pas besoin d'être envoyés au navigateur.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Quelle API de serveur React DOM rend un arbre de composants sous forme de chaîne ?",
    "options": [
      "createRoot",
      "hydrateRoot",
      "createPortal",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString produit du HTML à partir d'un arbre React sur le serveur pour la diffusion initiale de la page.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Que fait hydrateRoot ?",
    "options": [
      "Il attache React au HTML existant rendu par le serveur et active l'interactivité",
      "Il supprime le HTML du serveur et rend tout depuis zéro",
      "Il compile le JSX en JavaScript",
      "Il crée une feuille de style CSS"
    ],
    "correctIndex": 0,
    "explanation": "L'hydratation réutilise le HTML du serveur et y attache les gestionnaires d'événements et l'état dans le navigateur.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "À quoi Vite sert-il couramment dans les projets React ?",
    "options": [
      "À un conteneur d'état React",
      "À un préprocesseur CSS uniquement",
      "À un serveur de développement rapide avec remplacement à chaud des modules",
      "À un pilote de base de données"
    ],
    "correctIndex": 2,
    "explanation": "Vite fournit un serveur de développement rapide avec remplacement à chaud des modules et regroupe les builds de production.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Que peuvent inspecter les React Developer Tools ?",
    "options": [
      "Uniquement les requêtes réseau",
      "L'arbre des composants, les props, l'état et les valeurs des hooks",
      "Uniquement les styles CSS",
      "Uniquement la sortie du build"
    ],
    "correctIndex": 1,
    "explanation": "L'extension React DevTools affiche la hiérarchie des composants et permet d'inspecter les props, l'état et les valeurs des hooks.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Pourquoi utilise-t-on act() lors du test de composants React ?",
    "options": [
      "Pour créer une nouvelle racine React par test",
      "Pour désactiver les effets",
      "Pour rendre du HTML serveur",
      "Pour vider les mises à jour React en attente avant les assertions"
    ],
    "correctIndex": 3,
    "explanation": "act garantit que React a traité les mises à jour et les effets afin que les assertions observent l'interface validée.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Quelle capacité est associée au rendu concurrent ?",
    "options": [
      "Mettre en pause et reprendre le travail de rendu selon la priorité",
      "Rendre sans aucun état",
      "Supprimer le besoin des clés",
      "Uniquement des mises à jour DOM synchrones"
    ],
    "correctIndex": 0,
    "explanation": "React concurrent peut interrompre le travail de rendu, prioriser les mises à jour urgentes et reprendre plus tard sans bloquer la saisie.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "rendering"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Qu'attend-on d'une fonction de rendu de composant React ?",
    "options": [
      "Qu'elle modifie toujours des variables globales",
      "Qu'elle écrive directement dans le DOM",
      "Qu'elle soit pure : les mêmes props et le même état produisent la même sortie",
      "Qu'elle appelle setState sans condition"
    ],
    "correctIndex": 2,
    "explanation": "La pureté permet à React de rendre à nouveau les composants à tout moment en toute sécurité, sans modifier le comportement observable.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Quel attribut définit le nom de la classe CSS sur un élément React ?",
    "options": [
      "class",
      "className",
      "cssClass",
      "style"
    ],
    "correctIndex": 1,
    "explanation": "Le JSX utilise className, que React mappe vers l'attribut class dans le DOM.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Dans React 17 et versions ultérieures, le pooling des événements synthétiques est-il encore utilisé ?",
    "options": [
      "Oui, les événements sont toujours mis en pool",
      "Uniquement pour les événements clavier",
      "Uniquement dans les builds de production",
      "Non, le pooling des événements a été supprimé"
    ],
    "correctIndex": 3,
    "explanation": "Le pooling des événements a été supprimé dans React 17 ; les propriétés des événements ne sont donc plus annulées après le retour du gestionnaire.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Pourquoi utiliser la forme fonctionnelle setCount(c => c + 1) ?",
    "options": [
      "Elle calcule la valeur suivante à partir du dernier état, évitant les fermetures périmées",
      "Elle est requise pour toute mise à jour d'état",
      "Elle saute le nouveau rendu",
      "Elle réinitialise l'état à zéro"
    ],
    "correctIndex": 0,
    "explanation": "React transmet l'état en file d'attente le plus récent à la fonction de mise à jour, de sorte que plusieurs mises à jour se composent correctement.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "useState"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quel est le rôle d'une fonction de nettoyage renvoyée par useEffect ?",
    "options": [
      "S'exécuter avant chaque rendu",
      "Réinitialiser tout l'état du composant",
      "Annuler les abonnements ou les minuteurs lorsque les dépendances changent ou au démontage",
      "Empêcher l'effet de s'exécuter"
    ],
    "correctIndex": 2,
    "explanation": "Le nettoyage s'exécute avant la réexécution d'un effet et au démontage afin que les ressources telles que les abonnements et les minuteurs soient libérées.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Quel élément ce composant rend-il ?\n\n```\nfunction Badge() {\n  return <strong className=\"tag\">Ready</strong>;\n}\n```",
    "options": [
      "Un élément <strong> avec la classe \"tag\" contenant Ready",
      "Un <div> contenant la chaîne className",
      "Rien, car className est invalide",
      "Un élément <strong> avec un attribut style"
    ],
    "correctIndex": 0,
    "explanation": "React mappe className vers l'attribut class du DOM ; un élément strong avec la classe tag et le texte Ready est donc produit.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Que rend ce composant ?\n\n```\nfunction Sum() {\n  return <p>{2 + 3}</p>;\n}\n```",
    "options": [
      "<p>2 + 3</p>",
      "<p>23</p>",
      "<p>5</p>",
      "Une erreur, car les expressions ne sont pas autorisées en JSX"
    ],
    "correctIndex": 2,
    "explanation": "Les expressions à l'intérieur des accolades JSX sont évaluées comme du JavaScript ; 2 + 3 se rend donc sous forme de 5.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Qu'affiche <Greeting name=\"Ada\" /> avec ce composant ?\n\n```\nfunction Greeting(props) {\n  return <h1>Hello, {props.name}</h1>;\n}\n```",
    "options": [
      "Hello, props.name",
      "Hello, Ada",
      "Hello, undefined",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "L'attribut name devient props.name, qui est interpolé dans le titre sous forme d'Ada.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Quel est le texte initial rendu par ce composant ?\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(10);\n  return <span>{count}</span>;\n}\n```",
    "options": [
      "0",
      "undefined",
      "Une erreur car useState a besoin d'un objet",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "useState accepte toute valeur comme état initial ; le premier rendu affiche donc 10.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "state"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Après un clic sur le bouton, qu'affiche-t-il ?\n\n```\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
    "options": [
      "1",
      "0",
      "2",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire de clic met en file d'attente une mise à jour d'état de 0 à 1, et le rendu suivant affiche la nouvelle valeur.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "useState"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu lorsque show vaut false ?\n\n```\nfunction Note({ show }) {\n  return <div>{show && <p>Visible</p>}</div>;\n}\n```",
    "options": [
      "Un <p> avec Visible",
      "Le mot false",
      "Un <div> vide",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "La fausse expression && se résout en false, que React omet, laissant un div vide dans le DOM.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Quelle sortie est produite lorsque loggedIn vaut true ?\n\n```\nfunction Status({ loggedIn }) {\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\n}\n```",
    "options": [
      "<p>Out</p>",
      "<p>In</p>",
      "<p>true</p>",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "La condition ternaire est vraie ; la chaîne In de la première branche est donc rendue à l'intérieur du paragraphe.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Quel texte apparaît dans la liste ?\n\n```\nfunction List() {\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\n}\n```",
    "options": [
      "a uniquement",
      "Les chaînes a et b jointes sans éléments",
      "Une erreur car les clés doivent être des nombres",
      "a et b comme éléments de liste distincts"
    ],
    "correctIndex": 3,
    "explanation": "map renvoie deux éléments li avec des clés chaînes distinctes ; la liste affiche donc a et b comme éléments séparés.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Que contient value après que l'utilisateur a tapé \"Z\" dans le champ vide ?\n\n```\nfunction Field() {\n  const [value, setValue] = useState(\"\");\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\n}\n```",
    "options": [
      "\"Z\"",
      "\"\"",
      "undefined",
      "\"z\""
    ],
    "correctIndex": 0,
    "explanation": "onChange lit e.target.value et le stocke dans l'état ; le champ contrôlé contient donc exactement le caractère tapé Z.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Que rend <Panel><b>Hi</b></Panel> avec ce Panel ?\n\n```\nfunction Panel({ children }) {\n  return <section>{children}</section>;\n}\n```",
    "options": [
      "Le texte littéral <b>Hi</b> dans une section",
      "Uniquement Hi sans balisage",
      "<section><b>Hi</b></section>",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Le JSX imbriqué arrive sous forme de children et est inséré dans la section, préservant l'élément gras.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Combien d'éléments enveloppes DOM supplémentaires ce composant ajoute-t-il ?\n\n```\nfunction Pair() {\n  return <><dt>A</dt><dd>1</dd></>;\n}\n```",
    "options": [
      "Un div",
      "Aucun",
      "Un élément Fragment dans le DOM",
      "Deux"
    ],
    "correctIndex": 1,
    "explanation": "Les fragments permettent de renvoyer plusieurs enfants sans créer de nœud DOM supplémentaire.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Qu'affiche ce Wrap pour <Wrap><a /><b /></Wrap> ?\n\n```\nimport { Children } from \"react\";\nfunction Wrap(props) {\n  return <div>{Children.count(props.children)}</div>;\n}\n```",
    "options": [
      "1",
      "3",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Children.count compte les deux enfants JSX imbriqués passés à Wrap ; le div affiche donc 2.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Quel compteur est affiché après un clic ?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\n  return <button onClick={go}>{n}</button>;\n}\n```",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Les deux fonctions de mise à jour reçoivent la valeur en file d'attente la plus récente ; le compteur augmente donc deux fois jusqu'à 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Quand la ligne de journal est-elle émise ?\n\n```\nfunction App() {\n  useEffect(() => { console.log(\"effect\"); }, []);\n  return <p>App</p>;\n}\n```",
    "options": [
      "Pendant le rendu avant la validation du paragraphe",
      "Uniquement au démontage",
      "Après la validation du paragraphe dans le DOM",
      "Aucun journal ne se produit"
    ],
    "correctIndex": 2,
    "explanation": "useEffect s'exécute après la validation ; le paragraphe est donc déjà dans le DOM lorsque le message est journalisé.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Que devient le compteur affiché lorsque le bouton est cliqué ?\n\n```\nfunction C() {\n  const r = useRef(0);\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\n}\n```",
    "options": [
      "Il s'incrémente à chaque clic",
      "Il reste à 0 car aucun nouveau rendu n'est déclenché",
      "Il devient undefined",
      "Il lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "L'écriture dans ref.current ne planifie pas de rendu ; la valeur affichée reste donc 0 même si la ref a changé.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "À quelle fréquence compute est-il appelé entre les rendus ?\n\n```\nfunction C({ a }) {\n  const v = useMemo(() => compute(a), [a]);\n  return <p>{v}</p>;\n}\n```",
    "options": [
      "À chaque rendu",
      "Jamais",
      "À chaque événement",
      "Uniquement lorsque a change"
    ],
    "correctIndex": 3,
    "explanation": "useMemo réutilise le résultat mis en cache jusqu'à ce qu'une dépendance change ; compute ne s'exécute donc que lorsque a est différent.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Qu'est-ce qui reste référentiellement stable lorsque x est inchangé ?\n\n```\nfunction C({ x }) {\n  const fn = useCallback(() => doThing(x), [x]);\n  return <button onClick={fn}>Go</button>;\n}\n```",
    "options": [
      "L'objet fonction fn",
      "La valeur renvoyée par doThing",
      "La variable x",
      "Le composant entier"
    ],
    "correctIndex": 0,
    "explanation": "useCallback préserve le même objet fonction entre les rendus tant que ses dépendances restent égales.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Qu'est-ce que state après un dispatch ?\n\n```\nfunction reducer(s, a) {\n  return a === \"inc\" ? s + 1 : s;\n}\nfunction C() {\n  const [state, dispatch] = useReducer(reducer, 0);\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\n}\n```",
    "options": [
      "0",
      "\"inc\"",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Le reducer reçoit l'état courant et l'action, et renvoie 1 pour l'action inc.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Qu'affiche Child sans Provider ?\n\n```\nconst Ctx = createContext(\"light\");\nfunction Child() {\n  const theme = useContext(Ctx);\n  return <p>{theme}</p>;\n}\n```",
    "options": [
      "Ctx",
      "\"light\"",
      "undefined",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "useContext renvoie la valeur par défaut du contexte lorsqu'aucun Provider correspondant n'existe au-dessus du composant.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Que renvoie ce Hook personnalisé initialement ?\n\n```\nfunction useToggle() {\n  const [on, setOn] = useState(false);\n  return [on, () => setOn(v => !v)];\n}\n```",
    "options": [
      "true et une fonction de bascule",
      "undefined",
      "Un nœud DOM",
      "false et une fonction de bascule"
    ],
    "correctIndex": 3,
    "explanation": "L'état initial vaut false et le second élément du tableau est une fonction qui inverse le booléen.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Quel avertissement React émet-il pour cette liste ?\n\n```\nitems.map((x) => <li key=\"same\">{x}</li>)\n```",
    "options": [
      "Un avertissement de clé en double",
      "Aucun avertissement",
      "Un avertissement de clé manquante",
      "Un avertissement de type de prop"
    ],
    "correctIndex": 0,
    "explanation": "Chaque élément a la clé identique, et React avertit que les clés doivent être uniques parmi les frères.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Que se passe-t-il après l'envoi de ce formulaire ?\n\n```\nfunction F() {\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\n}\n```",
    "options": [
      "La page se recharge",
      "Une erreur est levée",
      "L'envoi par défaut est annulé et aucune navigation n'a lieu",
      "Le bouton est désactivé"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault arrête l'envoi de formulaire par défaut du navigateur ; la page ne se recharge donc pas.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé lorsque le bouton est cliqué une fois ?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\n}\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire ferme sur la valeur 0 du rendu courant, et la mise à jour d'état n'est visible qu'au rendu suivant.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Qu'est-ce que user.name après cette mise à jour ?\n\n```\n// user starts as { name: \"Ada\", age: 30 }\nsetUser({ ...user, name: \"Grace\" });\n```",
    "options": [
      "\"Ada\"",
      "undefined",
      "30",
      "\"Grace\""
    ],
    "correctIndex": 3,
    "explanation": "La propagation de l'ancien objet copie le champ age, et la propriété name ultérieure remplace Ada par Grace.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Combien d'éléments de liste sont rendus ?\n\n```\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)\n```",
    "options": [
      "2",
      "4",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "Le filtre conserve les nombres pairs 2 et 4 ; map produit donc deux éléments de liste.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Quelle est la sortie rendue ?\n\n```\nfunction Inner() { return <em>inner</em>; }\nfunction Outer() { return <div><Inner /></div>; }\n```",
    "options": [
      "<div>&lt;Inner /&gt;</div>",
      "Uniquement inner",
      "<div><em>inner</em></div>",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Un composant utilisé en JSX est invoqué et son élément renvoyé est placé à l'intérieur du div.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "jsx"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Quel attribut DOM ce JSX produit-il ?\n\n```\n<div className=\"box\" />\n```",
    "options": [
      "className=\"box\"",
      "class=\"box\"",
      "style=\"box\"",
      "Aucun attribut"
    ],
    "correctIndex": 1,
    "explanation": "React traduit la prop JSX className en attribut class standard du DOM.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Quel style en ligne est appliqué ?\n\n```\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>\n```",
    "options": [
      "color: red; font-size: 14",
      "color: red; fontSize: 14",
      "Une erreur",
      "color: red; font-size: 14px"
    ],
    "correctIndex": 3,
    "explanation": "Les clés de style sont en camelCase et les valeurs numériques sont traitées comme des pixels, produisant font-size: 14px.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Le bouton est-il désactivé ?\n\n```\n<button disabled={false}>Save</button>\n```",
    "options": [
      "Non",
      "Oui",
      "Il lève une erreur",
      "Cela dépend uniquement du navigateur"
    ],
    "correctIndex": 0,
    "explanation": "React omet les attributs booléens dont la valeur est false ; le bouton reste donc activé.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "events"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Qu'apparaît-il dans le DOM ?\n\n```\nfunction Nothing() {\n  return null;\n}\n```",
    "options": [
      "Un div vide",
      "Le mot null",
      "Rien",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer null indique à React de ne rendre aucune sortie visible pour ce composant.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Quel est le rôle de la clé dans cet élément de liste ?\n\n```\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)\n```",
    "options": [
      "Elle crée une enveloppe DOM",
      "Elle donne au groupe frère une identité stable",
      "Elle stylise la paire",
      "Elle trie la liste"
    ],
    "correctIndex": 1,
    "explanation": "Les fragments en syntaxe courte ne peuvent pas recevoir de clés ; la forme explicite Fragment fournit donc une identité pour chaque paire.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Combien de fois l'initialiseur est-il appelé au premier rendu ?\n\n```\nconst [value, setValue] = useState(() => expensive());\n```",
    "options": [
      "Deux fois",
      "À chaque rendu",
      "Jamais",
      "Une fois"
    ],
    "correctIndex": 3,
    "explanation": "React appelle un initialiseur paresseux uniquement lorsque l'état est créé, évitant ainsi un travail coûteux répété.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Que fait la fonction renvoyée ?\n\n```\nfunction C() {\n  useEffect(() => {\n    const id = setInterval(tick, 1000);\n    return () => clearInterval(id);\n  }, []);\n  return null;\n}\n```",
    "options": [
      "Elle efface l'intervalle au démontage",
      "Elle s'exécute avant chaque rendu",
      "Elle démarre un nouvel intervalle au démontage",
      "Elle lève une erreur"
    ],
    "correctIndex": 0,
    "explanation": "La fonction de nettoyage annule l'intervalle lorsque le composant est démonté, empêchant ainsi les minuteurs périmés.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "À quoi inputRef.current fait-il référence après le montage ?\n\n```\nfunction F() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}\n```",
    "options": [
      "À un simple objet sans accès au DOM",
      "À l'instance du composant",
      "À l'élément input du DOM",
      "À null pour toujours"
    ],
    "correctIndex": 2,
    "explanation": "Une ref passée comme prop ref est remplie avec l'élément DOM sous-jacent après le montage.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Que doit fournir le parent pour que l'enfant puisse mettre à jour l'état partagé ?\n\n```\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}\n```",
    "options": [
      "Uniquement la valeur",
      "Un setter de rappel sous forme de prop",
      "Une ref vers le DOM du parent",
      "Rien, les enfants peuvent modifier l'état directement"
    ],
    "correctIndex": 1,
    "explanation": "Passer le setter vers le bas sous forme de prop permet à l'enfant de demander une mise à jour tandis que le parent reste propriétaire de l'état.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Que se passe-t-il avec ce champ ?\n\n```\n<input value=\"fixed\" />\n```",
    "options": [
      "Il devient librement modifiable",
      "Il lève une erreur",
      "Il rend un champ vide",
      "Il est en lecture seule dans React et avertit de l'absence d'onChange"
    ],
    "correctIndex": 3,
    "explanation": "Une prop value sans onChange produit un champ en lecture seule et un avertissement React concernant l'absence d'un gestionnaire de changement.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Quand l'enfant mémoïsé saute-t-il le nouveau rendu ?\n\n```\nconst MemoChild = memo(Child);\n<MemoChild name=\"Ada\" />\n```",
    "options": [
      "Lorsque ses props sont superficiellement égales au rendu précédent",
      "Lorsque le parent se rend à nouveau avec de nouvelles props",
      "Lorsque l'état change à l'intérieur",
      "Jamais"
    ],
    "correctIndex": 0,
    "explanation": "React.memo compare les props superficiellement et réutilise le résultat du rendu précédent lorsqu'elles correspondent.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Où le contenu de la modale est-il placé ?\n\n```\nfunction Modal() {\n  return createPortal(<div>Hi</div>, document.body);\n}\n```",
    "options": [
      "À l'intérieur du nœud DOM de son parent React",
      "Nulle part jusqu'au clic",
      "Dans document.body dans le DOM",
      "Dans une nouvelle fenêtre"
    ],
    "correctIndex": 2,
    "explanation": "Le portail insère le JSX dans document.body tout en gardant les événements et le contexte liés à l'arbre React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "En développement avec le Strict Mode, combien de fois cet effet s'exécute-t-il au montage ?\n\n```\n<StrictMode><App /></StrictMode>\n// App calls useEffect(() => { ping(); }, [])\n```",
    "options": [
      "Une fois",
      "Deux fois",
      "Trois fois",
      "Zéro"
    ],
    "correctIndex": 1,
    "explanation": "Le Strict Mode remonte les composants une fois en développement ; l'installation et le nettoyage s'exécutent donc une fois de plus.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Combien de nouveaux rendus ce gestionnaire de clic provoque-t-il ?\n\n```\nfunction C() {\n  const [a, setA] = useState(0);\n  const [b, setB] = useState(0);\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\n}\n```",
    "options": [
      "Deux, un par setter",
      "Zéro",
      "Quatre",
      "Un, car les mises à jour sont regroupées"
    ],
    "correctIndex": 3,
    "explanation": "React 18 regroupe les deux mises à jour provenant de l'événement en une seule passe de rendu.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Quelle propriété s'applique à la valeur renvoyée par useId ?\n\n```\nfunction F() {\n  const id = useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```",
    "options": [
      "Ils sont stables et uniques entre le serveur et le client",
      "Ils sont aléatoires à chaque rendu",
      "Ce sont des indices numériques",
      "Ils sont identiques pour tous les composants"
    ],
    "correctIndex": 0,
    "explanation": "useId produit un identifiant unique déterministe qui correspond pendant l'hydratation et dans tout l'arbre.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après avoir tapé \"x\" dans le champ ?\n\n```\n<input onChange={(e) => console.log(e.target.value)} />\n```",
    "options": [
      "\"\"",
      "L'élément input",
      "\"x\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "La cible de l'événement de changement est l'élément input, et sa valeur à ce moment-là est le caractère tapé x.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Quelle ligne conserve son nœud DOM lorsque l'ordre change ?\n\n```\nitems.map(item => <Row key={item.id} data={item} />)\n```",
    "options": [
      "Celle avec le plus petit indice",
      "Celle dont la clé correspond au rendu précédent",
      "Toujours la dernière",
      "Aucune"
    ],
    "correctIndex": 1,
    "explanation": "React fait correspondre les éléments par clé ; une ligne avec la même clé réutilise donc son instance et son nœud DOM existants.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu lorsque user vaut null ?\n\n```\nfunction Greet({ user }) {\n  return <div>{user ? user.name : null}</div>;\n}\n```",
    "options": [
      "La chaîne null",
      "Le mot undefined",
      "Une erreur",
      "Un div vide"
    ],
    "correctIndex": 3,
    "explanation": "React ignore les enfants null ; le div est donc présent mais ne contient aucun texte.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "À quelle fréquence cet effet s'exécute-t-il ?\n\n```\nfunction C() {\n  useEffect(() => {\n    console.log(\"mounted\");\n  }, []);\n  return null;\n}\n```",
    "options": [
      "Une fois après le montage initial",
      "Après chaque rendu",
      "Uniquement au démontage",
      "Jamais en développement"
    ],
    "correctIndex": 0,
    "explanation": "Un tableau de dépendances vide fait exécuter l'effet une fois après le montage, avec un passage supplémentaire réservé au développement en Strict Mode lorsqu'il est activé.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Pourquoi changer cette clé réinitialise-t-elle l'état du composant ?\n\n```\n<Counter key={userId} />\n```",
    "options": [
      "Les clés sont passées comme props à Counter",
      "Cela ne réinitialise pas l'état",
      "React traite une nouvelle clé comme une nouvelle instance de composant",
      "Les clés effacent tout l'état globalement"
    ],
    "correctIndex": 2,
    "explanation": "Une clé modifiée pousse React à démonter l'ancienne instance et à en monter une nouvelle ; son état repart donc de zéro.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Que prévient ce gestionnaire d'envoi ?\n\n```\nfunction F() {\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\n}\n```",
    "options": [
      "L'appel à save()",
      "L'envoi de formulaire par défaut du navigateur et le rechargement de la page",
      "L'événement de clic entièrement",
      "Le rendu React"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault bloque la navigation par défaut du navigateur tandis que save s'exécute toujours dans le gestionnaire.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Quel élément est rendu ?\n\n```\nfunction F() {\n  const Tag = \"section\";\n  return <Tag className=\"box\">Hi</Tag>;\n}\n```",
    "options": [
      "Un élément <Tag>",
      "Une erreur, car Tag doit être en majuscules",
      "Rien",
      "Un <section class=\"box\"> contenant Hi"
    ],
    "correctIndex": 3,
    "explanation": "Une variable utilisée comme nom de balise JSX sélectionne le type d'élément ; un section avec la classe box est donc rendu.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Quelle est la valeur de la prop title sur le bouton ?\n\n```\nfunction F() {\n  const props = { title: \"Save\", disabled: true };\n  return <button {...props}>Go</button>;\n}\n```",
    "options": [
      "\"Save\"",
      "undefined",
      "\"Go\"",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "La syntaxe de propagation JSX transmet chaque propriété énumérable de l'objet comme prop ; title vaut donc Save et le bouton est désactivé.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché avant et après un clic ?\n\n```\nfunction App() {\n  const [n, setN] = useState(1);\n  return (\n    <>\n      <p>{n * 2}</p>\n      <button onClick={() => setN(n + 1)}>Next</button>\n    </>\n  );\n}\n```",
    "options": [
      "1 puis 2 après le clic",
      "4 puis 6 après le clic",
      "2 puis 4 après le clic",
      "Rien tant qu'une touche n'est pas pressée"
    ],
    "correctIndex": 2,
    "explanation": "Le paragraphe initial affiche 1 * 2 = 2, et un clic fait passer n à 1 + 1 = 2 ; le paragraphe affiche alors 4.",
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
    "question": "Lorsque le tableau de dépendances passé à useMemo reste inchangé entre deux rendus de la même instance de composant, que renvoie useMemo ?",
    "options": [
      "Une valeur fraîchement calculée par la fabrique à chaque rendu",
      "Un objet ref dont la propriété current contient la valeur mise en cache",
      "La valeur mise en cache lors du dernier rendu dont les dépendances ont changé",
      "undefined jusqu'au démontage du composant"
    ],
    "correctIndex": 2,
    "explanation": "useMemo réutilise le résultat stocké de la fabrique tant que chaque dépendance est égale selon Object.is au rendu précédent. React peut jeter le cache ; considérez-le donc comme une optimisation de performance plutôt qu'une garantie sémantique.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Que renvoie useCallback lorsque son tableau de dépendances reste inchangé entre les rendus ?",
    "options": [
      "La référence de fonction exacte du rendu précédent",
      "Une nouvelle fonction avec le même corps à chaque rendu",
      "Un booléen indiquant si le rappel a changé",
      "Une copie mémoïsée des props du composant"
    ],
    "correctIndex": 0,
    "explanation": "useCallback met en cache l'identité de la fonction elle-même, pas son résultat. Avec des dépendances inchangées, React renvoie la même référence, ce qui aide les enfants mémoïsés à sauter les nouveaux rendus.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Quelle affirmation concernant le reducer passé à useReducer est exacte ?",
    "options": [
      "Il est invoqué une fois au montage et jamais plus",
      "Il peut modifier l'objet d'état sur place pour améliorer les performances",
      "Il reçoit dispatch comme premier argument et state comme second",
      "Il reçoit l'état courant et l'action envoyée et renvoie l'état suivant"
    ],
    "correctIndex": 3,
    "explanation": "Un reducer est une fonction pure de (state, action) qui produit l'état suivant. React l'appelle pendant le rendu lorsqu'une action a été envoyée.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quelle valeur useContext renvoie-t-il pour un composant sans Provider correspondant au-dessus de lui ?",
    "options": [
      "null dans tous les cas",
      "La valeur par défaut fournie à createContext",
      "La valeur du Provider le plus proche quelle que soit l'identité du contexte",
      "Un objet vide"
    ],
    "correctIndex": 1,
    "explanation": "Lorsqu'aucun Provider ne correspond, useContext lit la valeur par défaut donnée à createContext. Si aucune valeur par défaut n'a été fournie, le résultat est undefined.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Quelle règle s'applique aux Hooks personnalisés ?",
    "options": [
      "Leurs noms doivent commencer par use et ils peuvent appeler d'autres Hooks sans condition",
      "Ils doivent être définis à l'intérieur d'une fonction de composant",
      "Ils ne peuvent être appelés que depuis des gestionnaires d'événements",
      "Ils partagent la même instance d'état pour chaque composant qui les appelle"
    ],
    "correctIndex": 0,
    "explanation": "Les Hooks personnalisés sont des fonctions dont les noms commencent par use et qui peuvent appeler d'autres Hooks. Chaque appel obtient son propre état isolé ; ils réutilisent la logique à état, pas l'état lui-même.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "À quoi useId est-il conçu ?",
    "options": [
      "À générer des clés stables pour les éléments de liste mappés",
      "À produire des ID DOM uniques correspondant entre le rendu serveur et le rendu client",
      "À créer un identifiant unique pour chaque appel à dispatch",
      "À remplacer la prop key sur les fragments"
    ],
    "correctIndex": 1,
    "explanation": "useId génère des ID stables pendant l'hydratation, évitant les problèmes d'attributs d'accessibilité. Il n'est pas destiné aux clés de liste, qui doivent provenir de vos données.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Comment useTransition modifie-t-il une mise à jour d'état ?",
    "options": [
      "Il retarde la mise à jour jusqu'au démontage du composant",
      "Il désactive tous les nouveaux rendus pour le reste de la session",
      "Il convertit la mise à jour en mutation de ref",
      "Il marque la mise à jour comme non urgente et expose un drapeau isPending"
    ],
    "correctIndex": 3,
    "explanation": "startTransition de useTransition marque les mises à jour comme non urgentes afin que React puisse les interrompre au profit de la saisie utilisateur. isPending indique que cette transition est encore en cours.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quel site d'appel respecte les règles des Hooks ?",
    "options": [
      "Appeler un Hook à l'intérieur d'une boucle qui itère sur les props",
      "Appeler un Hook au niveau supérieur d'un composant fonction",
      "Appeler un Hook à l'intérieur d'un bloc if imbriqué",
      "Appeler un Hook à l'intérieur de la méthode render d'un composant classe"
    ],
    "correctIndex": 1,
    "explanation": "Les Hooks doivent être appelés au niveau supérieur des composants fonctions ou des Hooks personnalisés, jamais à l'intérieur de conditions, de boucles ou de fonctions imbriquées. L'ordre d'appel stable permet à React d'associer l'état à un composant.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Que se passe-t-il pendant la phase de rendu comparée à la phase commit ?",
    "options": [
      "Le rendu écrit dans le DOM et le commit appelle les composants",
      "Le rendu appelle les composants pour construire un arbre d'éléments tandis que le commit applique les changements DOM et exécute les effets",
      "Le rendu n'exécute que les effets et le commit ne calcule que les styles",
      "Le rendu et le commit sont deux noms identiques pour la même étape synchrone"
    ],
    "correctIndex": 1,
    "explanation": "Le rendu appelle vos composants et React réconcilie les arbres d'éléments résultants sans toucher au DOM. La phase commit applique ensuite les mutations hôte et exécute les effets de mise en page et passifs.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "fiber"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Quand React préserve-t-il l'état d'un composant pendant la réconciliation ?",
    "options": [
      "Lorsque l'élément à la même position a le même type et la même clé",
      "Chaque fois que le corps de la fonction du composant est inchangé",
      "Uniquement lorsque le composant n'a aucune prop",
      "Lorsque le composant parent est un composant classe"
    ],
    "correctIndex": 0,
    "explanation": "React fait correspondre les enfants par position, type et clé. Les éléments correspondants réutilisent leur fiber et leur état existants ; changer le type ou la clé démonte le sous-arbre précédent.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une Fiber dans l'interne de React ?",
    "options": [
      "Un nœud DOM créé par createPortal",
      "Un Hook spécial utilisé pour annuler les transitions en attente",
      "L'API navigateur qui planifie les trames d'animation",
      "Une unité de travail représentant une instance de composant avec des liens vers les fibers enfant, frère et parent"
    ],
    "correctIndex": 3,
    "explanation": "Les fibers sont les nœuds de l'arbre de rendu incrémental de React, chacun contenant l'état du composant, les props en attente et des pointeurs vers les fibers liées. Cette structure permet à React de mettre en pause et de reprendre le travail de rendu.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "reconciliation"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quel modèle de mise à jour est automatiquement regroupé par React 18 ?",
    "options": [
      "Uniquement les mises à jour dans les gestionnaires d'événements React",
      "Les mises à jour dans les promesses, les minuteurs, les gestionnaires natifs et les événements React",
      "Uniquement les mises à jour effectuées pendant la phase commit",
      "Les mises à jour effectuées directement sur la propriété current d'une ref"
    ],
    "correctIndex": 1,
    "explanation": "Le batching automatique de React 18 couvre les mises à jour dans les promesses, setTimeout, les gestionnaires d'événements natifs et les événements React. Toutes les mises à jour dans le même tick sont vidées ensemble en un seul rendu.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Que fait StrictMode en développement ?",
    "options": [
      "Il supprime tous les effets du bundle de production",
      "Il convertit chaque composant en composant serveur",
      "Il invoque deux fois les rendus, les initialiseurs d'état ainsi que l'installation et le nettoyage des effets pour exposer le code impur",
      "Il ajoute automatiquement des clés aux éléments de liste"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode ne fonctionne qu'en développement et réexécute intentionnellement les cycles de vie de rendu et d'effets afin que les effets de bord pendant le rendu ou l'absence de nettoyage deviennent visibles. Il n'a aucun effet sur les builds de production.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quelle affirmation concernant les portails créés avec createPortal est correcte ?",
    "options": [
      "Les enfants sont insérés dans un autre nœud DOM mais les événements remontent via l'arbre React",
      "Les enfants sont rendus dans une racine React séparée avec un contexte isolé",
      "Les portails contournent entièrement la réconciliation React",
      "Le contenu des portails ne peut pas recevoir d'événements de clic"
    ],
    "correctIndex": 0,
    "explanation": "createPortal place les enfants dans un autre conteneur DOM tout en les maintenant dans le même arbre React. La remontée d'événements et le contexte suivent donc la hiérarchie React, et non la hiérarchie DOM.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Quelles erreurs une frontière d'erreur peut-elle intercepter ?",
    "options": [
      "Les erreurs levées dans les gestionnaires d'événements",
      "Les erreurs levées dans les rappels asynchrones",
      "Les erreurs levées par la frontière elle-même",
      "Les erreurs levées pendant le rendu de ses composants enfants"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières d'erreur basées sur les classes interceptent les erreurs dans le rendu, les cycles de vie et les constructeurs des descendants via getDerivedStateFromError et componentDidCatch. Elles n'interceptent pas les erreurs des gestionnaires d'événements ni les erreurs asynchrones.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quand la fonction passée à useState comme initialiseur paresseux est-elle exécutée ?",
    "options": [
      "À chaque rendu avant que React compare les dépendances",
      "Uniquement pendant le montage initial de cet état",
      "Chaque fois que le composant reçoit de nouvelles props",
      "Uniquement dans useEffect après le premier commit"
    ],
    "correctIndex": 1,
    "explanation": "React appelle un initialiseur paresseux une fois au montage et stocke son résultat comme état initial. Les rendus ultérieurs ignorent la fonction, ce qui rend l'initialisation coûteuse peu coûteuse.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Quand une fonction de nettoyage useEffect s'exécute-t-elle ?",
    "options": [
      "Immédiatement après le corps de l'effet lors du même commit",
      "Uniquement lorsque l'application est fermée",
      "Avant que l'effet ne se réexécute en raison de dépendances modifiées et au démontage",
      "Pendant la phase de rendu avant le commit"
    ],
    "correctIndex": 2,
    "explanation": "React exécute le nettoyage avant de réexécuter un effet dont les dépendances ont changé et une dernière fois lorsque le composant est démonté. Cela permet de libérer correctement les abonnements et les minuteurs.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Quel est l'effet d'une affectation à ref.current pendant le rendu ?",
    "options": [
      "Elle ne planifie pas de nouveau rendu à elle seule",
      "Elle déclenche toujours un nouveau rendu immédiat",
      "Elle réinitialise l'état du composant",
      "Elle lève une erreur car les refs sont immuables"
    ],
    "correctIndex": 0,
    "explanation": "Les refs sont des conteneurs mutables en dehors du flux de données du rendu. L'écriture dans ref.current ne notifie pas React ; l'interface ne se mettra donc pas à jour à moins qu'un changement d'état séparé ne provoque un rendu.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Pourquoi le nom d'un composant personnalisé doit-il commencer par une majuscule en JSX ?",
    "options": [
      "JavaScript interdit les noms de fonctions en minuscules",
      "Les balises en minuscules sont réservées aux éléments hôtes comme div",
      "Les noms en majuscules sont requis pour que les Hooks fonctionnent",
      "React ne prend en charge que les noms de classes CSS en majuscules"
    ],
    "correctIndex": 1,
    "explanation": "Le JSX traite les balises en minuscules comme des éléments hôtes intrinsèques et les balises capitalisées comme des liaisons de composants en portée. Écrire <myComponent /> chercherait un élément HTML nommé myComponent.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "En quoi les transformations JSX modernes compilent-elles le JSX ?",
    "options": [
      "Des chaînes HTML brutes insérées avec innerHTML",
      "Des appels aux fonctions runtime jsx ou jsxs produisant des éléments React",
      "Une description JSON stockée dans l'état du composant",
      "Des objets de style CSS-in-JS"
    ],
    "correctIndex": 1,
    "explanation": "Avec le runtime automatique, le JSX devient des appels à jsx ou jsxs depuis react/jsx-runtime. Le résultat est un simple objet d'élément React décrivant l'hôte ou le composant à rendre.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "rendering"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Quelle affirmation concernant les props est exacte ?",
    "options": [
      "Un enfant peut modifier ses props pour mettre à jour le parent",
      "Les props sont stockées dans une ref et persistent entre tous les rendus",
      "Les props sont des instantanés en lecture seule passés du parent à l'enfant",
      "Les props ne sont disponibles que dans les composants classes"
    ],
    "correctIndex": 2,
    "explanation": "Les props sont des entrées d'un composant et doivent être traitées comme immuables. Lorsqu'un parent doit les changer, il se rend à nouveau avec de nouvelles valeurs, et l'enfant reçoit l'instantané mis à jour.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Que fait l'appel à preventDefault sur un événement synthétique React ?",
    "options": [
      "Il arrête l'action par défaut du navigateur, telle que l'envoi de formulaire",
      "Il empêche l'événement d'atteindre les composants parents",
      "Il démonte le composant qui a géré l'événement",
      "Il annule toutes les mises à jour d'état mises en file d'attente dans ce gestionnaire"
    ],
    "correctIndex": 0,
    "explanation": "preventDefault supprime le comportement par défaut du navigateur, par exemple la navigation lors de l'envoi d'un formulaire. Pour arrêter la propagation dans l'arbre React, utilisez plutôt stopPropagation.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que rend {count && <p>ready</p>} lorsque count vaut 0 ?",
    "options": [
      "Rien, car 0 est faux",
      "Le texte ready",
      "La chaîne 0 uniquement en développement",
      "Le nombre 0"
    ],
    "correctIndex": 3,
    "explanation": "L'opérateur && renvoie l'opérande gauche faux lui-même, et React rend le nombre 0. Utilisez count > 0 && ... pour éviter de rendre accidentellement zéro.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Pourquoi un indice de tableau est-il une mauvaise clé lorsque les éléments de liste peuvent être réordonnés ?",
    "options": [
      "Les indices sont toujours des chaînes et React exige des nombres",
      "La clé reste attachée à la position, de sorte que React réutilise le mauvais état de composant",
      "React rejette les clés numériques à l'exécution",
      "Les indices ne sont autorisés que dans les composants serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les clés identifient les éléments entre les rendus. Lorsque l'ordre change, une clé d'indice pointe vers un autre élément ; React peut donc préserver un état appartenant à l'ancien élément ou remonter des nœuds inutilement.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Quel champ est un composant contrôlé ?",
    "options": [
      "Un champ avec un defaultValue et aucun gestionnaire onChange",
      "Un champ dont la valeur est lue depuis une ref à l'envoi",
      "Un champ dont la prop value est pilotée par l'état et mise à jour dans onChange",
      "Un champ rendu à l'intérieur d'un composant serveur"
    ],
    "correctIndex": 2,
    "explanation": "Un champ contrôlé prend sa valeur courante depuis l'état React et met à jour cet état via onChange. React est alors propriétaire de la valeur en tout temps.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Que fournit la prop children ?",
    "options": [
      "Le JSX imbriqué entre les balises ouvrante et fermante d'un composant",
      "Une liste de tous les Hooks utilisés par le composant",
      "Le nom d'affichage du composant dans DevTools",
      "Une référence vers le nœud DOM parent"
    ],
    "correctIndex": 0,
    "explanation": "children est une prop spéciale contenant le JSX imbriqué passé par le parent. Elle permet aux composants de se composer sans nommer explicitement chaque morceau de contenu.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Quel attribut est pris en charge sur un Fragment ?",
    "options": [
      "className",
      "style",
      "id",
      "key"
    ],
    "correctIndex": 3,
    "explanation": "Les fragments regroupent les enfants sans produire de nœud DOM ; seule la clé a donc du sens, par exemple lors du rendu d'une liste de fragments. Les attributs DOM doivent aller sur de vrais éléments à l'intérieur.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Que fait React.Children.toArray aux enfants renvoyés ?",
    "options": [
      "Il trie les enfants par ordre alphabétique selon leur contenu textuel",
      "Il aplatit et attribue des clés préfixées stables à chaque enfant",
      "Il convertit chaque enfant en simple chaîne",
      "Il supprime tous les enfants null et conserve les clés d'origine inchangées"
    ],
    "correctIndex": 1,
    "explanation": "Children.toArray aplatit les tableaux imbriqués et attribue des clés à chaque enfant de niveau supérieur afin qu'elles restent stables lorsque les enfants se déplacent. Il supprime aussi les entrées null et undefined.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Pourquoi les Hooks dépendent-ils de l'ordre d'appel ?",
    "options": [
      "Parce que React stocke l'état des hooks par le nom de fonction du hook",
      "Parce que React stocke l'état des hooks dans une liste chaînée indexée par position dans la fiber",
      "Parce que JavaScript n'autorise pas les fonctions imbriquées",
      "Parce que les Hooks ne sont valides que dans les méthodes render de classes"
    ],
    "correctIndex": 1,
    "explanation": "React suit l'état des hooks selon l'ordre dans lequel les Hooks sont appelés pendant un rendu. Modifier cet ordre fait lire à un Hook ultérieur l'emplacement d'état d'un autre Hook ; les sites d'appel doivent donc être inconditionnels.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Comment React.memo décide-t-il de sauter un nouveau rendu ?",
    "options": [
      "Il compare les props avec une égalité superficielle",
      "Il compare le DOM rendu avec une égalité profonde",
      "Il ne saute que les composants qui n'utilisent aucun état",
      "Il met la valeur de retour du composant en cache pour toujours"
    ],
    "correctIndex": 0,
    "explanation": "React.memo enveloppe un composant et se retire lorsque les nouvelles props sont superficiellement égales aux précédentes. Une fonction de comparaison personnalisée peut être fournie comme second argument.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quand les consommateurs useContext se rendent-ils à nouveau ?",
    "options": [
      "À chaque fois qu'un composant de l'application se rend à nouveau",
      "Uniquement lorsque le Provider est démonté",
      "Lorsque la valeur du Provider change selon la comparaison Object.is",
      "Jamais, car les valeurs de contexte sont statiques"
    ],
    "correctIndex": 2,
    "explanation": "React rend à nouveau les consommateurs lorsque la valeur du Provider change d'identité selon Object.is. Passer un objet fraîchement créé comme value les rendra donc à nouveau à chaque rendu du parent.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
    {
    "id": 132,
    "type": "theoretical",
    "question": "Un composant enfant initialise son état local à partir d'une prop userId, et lorsque userId change, l'ancien état doit être abandonné et réinitialisé. Quelle approche réinitialise l'état sans copier les props dans l'état via un effet ?",
    "options": [
      "Copier la prop dans l'état avec useEffect à chaque changement de userId",
      "Rendre l'enfant avec key={userId} pour que React monte une nouvelle instance pour le nouveau userId",
      "Muter la prop pendant le rendu pour stocker la nouvelle valeur",
      "Lire et incrémenter une ref pendant le rendu pour suivre le nouveau userId"
    ],
    "correctIndex": 1,
    "explanation": "Changer la clé démonte l'ancienne instance et en monte une nouvelle, donc les initialiseurs de useState s'exécutent à nouveau pour le nouveau userId. Cela évite un effet qui copie la prop et rend une fois avec un état obsolète.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "state",
      "rendering"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quelle mise à jour d'état est immuable ?",
    "options": [
      "state.items.push(newItem); setState(state)",
      "setState({ ...state, items: state.items })",
      "setState({ ...state, items: [...state.items, newItem] })",
      "state.count++"
    ],
    "correctIndex": 2,
    "explanation": "Une mise à jour immuable crée de nouvelles copies des objets ou tableaux modifiés. React s'appuie sur de nouvelles références pour détecter qu'une mise à jour d'état a eu lieu.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Qu'affiche Suspense pendant qu'un composant enfant est en suspension ?",
    "options": [
      "Une page blanche jusqu'à la résolution de la promesse",
      "Un repli de frontière d'erreur",
      "L'interface validée précédente sans indicateur",
      "La prop fallback jusqu'à ce que l'enfant puisse se rendre"
    ],
    "correctIndex": 3,
    "explanation": "Suspense affiche son repli pendant qu'un descendant lit un thenable qui n'est pas prêt. Une fois la ressource résolue, React rend le contenu de l'enfant et masque le repli.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Qu'exige React.lazy de son import dynamique ?",
    "options": [
      "Un module avec un export nommé Component",
      "Un module qui exporte un composant par défaut",
      "Un module qui exporte un objet JSON",
      "Un module sans aucun export"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy prend une fonction renvoyant une promesse qui se résout en un module avec un export par défaut. La valeur exportée doit être un composant React.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quelle API est indisponible dans un React Server Component ?",
    "options": [
      "async await",
      "fetch",
      "useState",
      "La composition JSX"
    ],
    "correctIndex": 2,
    "explanation": "Les Server Components ne s'exécutent que sur le serveur et ne peuvent pas utiliser d'état interactif ni d'effets tels que useState et useEffect. Ils peuvent être asynchrones et récupérer des données directement.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quelle fonction serveur React DOM produit une chaîne HTML pour le rendu initial ?",
    "options": [
      "hydrateRoot",
      "createRoot",
      "flushSync",
      "renderToString"
    ],
    "correctIndex": 3,
    "explanation": "renderToString rend un arbre React en chaîne HTML sur le serveur. Les effets ne s'exécutent pas pendant le rendu serveur ; les API réservées au navigateur ne doivent donc pas être utilisées pendant le rendu.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
    {
    "id": 138,
    "type": "theoretical",
    "question": "Vous passez un callback onRecoverableError à hydrateRoot. Quand ce callback est-il invoqué pour un balisage rendu côté serveur ?",
    "options": [
      "Uniquement lorsqu'un composant lève une erreur pendant le rendu initial côté serveur",
      "À chaque hydratation réussie, pour signaler le temps pris",
      "Lorsque React rencontre une erreur d'hydratation récupérable, par exemple un balisage qui ne correspond pas au HTML du serveur",
      "Lorsque l'utilisateur quitte la page"
    ],
    "correctIndex": 2,
    "explanation": "onRecoverableError reçoit les erreurs dont React peut se remettre pendant l'hydratation, par exemple un texte ou un balisage différent du HTML du serveur. React retombe alors sur un rendu côté client pour le contenu concerné et signale l'erreur via le callback.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Vite fournit-il pour le développement React ?",
    "options": [
      "Des frontières d'erreur automatiques",
      "Un remplacement du DOM virtuel",
      "Un serveur GraphQL intégré",
      "Un serveur de développement rapide avec Hot Module Replacement et Fast Refresh"
    ],
    "correctIndex": 3,
    "explanation": "Vite sert les modules nativement pendant le développement et intègre React Fast Refresh afin que les modifications de composant apparaissent sans rechargement complet. Les builds de production sont regroupés avec Rollup.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
    {
    "id": 140,
    "type": "theoretical",
    "question": "Vous enregistrez une interaction dans le Profiler de React DevTools et un composant apparaît comme une longue barre dans le flame graph. Que vous indique le Profiler sur ce commit ?",
    "options": [
      "Le temps pris par le commit et les composants rendus pendant celui-ci, tandis que Highlight updates fait clignoter les composants qui viennent d'être mis à jour",
      "Uniquement le HTML final envoyé par le serveur",
      "Quelles règles CSS ont causé un repaint du navigateur",
      "Quelles requêtes de base de données ont été exécutées pendant l'interaction"
    ],
    "correctIndex": 0,
    "explanation": "Le flame graph du Profiler affiche la durée de rendu par composant pour un commit enregistré, et Highlight updates fait clignoter les composants rendus. Cela aide à trouver pourquoi un composant a été rendu à nouveau et à quel coût.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel utilitaire garantit que les mises à jour React sont vidées avant les assertions de test ?",
    "options": [
      "ErrorBoundary",
      "act",
      "Suspense",
      "React.memo"
    ],
    "correctIndex": 1,
    "explanation": "L'assistant act enveloppe le code de rendu et d'interaction afin que React vide les mises à jour d'état et les effets avant que le test ne continue. Il évite les avertissements concernant les mises à jour hors act.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "En quoi startTransition diffère-t-il d'une mise à jour d'état normale ?",
    "options": [
      "Il marque la mise à jour comme non urgente afin que React puisse l'interrompre",
      "Il exécute la mise à jour de façon synchrone dans le gestionnaire d'événement",
      "Il stocke le nouvel état dans une ref plutôt que dans l'état",
      "Il ne fonctionne que dans les composants classes"
    ],
    "correctIndex": 0,
    "explanation": "startTransition enveloppe une mise à jour pour la marquer comme non urgente, permettant à React de garder l'interface réactive. Les mises à jour urgentes telles que la frappe peuvent interrompre une transition en cours.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une callback ref ?",
    "options": [
      "Une ref créée avec useRef qui stocke un nœud DOM",
      "Un Hook qui annule les effets en attente",
      "Un gestionnaire d'événement attaché à un portail",
      "Une fonction passée comme ref que React appelle avec l'élément au montage et null au démontage"
    ],
    "correctIndex": 3,
    "explanation": "Une callback ref est une fonction que React invoque avec l'élément DOM lorsqu'il est attaché et avec null lorsqu'il est détaché. Elle permet au code de s'exécuter directement au montage et au démontage du nœud.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quel duo de props rend un champ texte contrôlé ?",
    "options": [
      "defaultValue et onBlur",
      "value et onChange",
      "ref et onFocus",
      "children et onClick"
    ],
    "correctIndex": 1,
    "explanation": "Un champ contrôlé reçoit sa valeur courante via la prop value et signale les changements via onChange. L'état React devient alors la source de vérité unique du champ.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un élément à une position donnée change de type de div à span ?",
    "options": [
      "Le div est stylisé comme un span et l'état est conservé",
      "L'élément se déplace automatiquement dans un portail",
      "React démonte l'ancien sous-arbre et son état est perdu",
      "React lève une erreur de réconciliation"
    ],
    "correctIndex": 2,
    "explanation": "Un type d'élément différent signifie que l'ancien arbre de fibers ne peut pas être réutilisé ; React démonte donc le sous-arbre précédent et en construit un nouveau. Tout état qu'il contient est jeté.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Combien de rendus deux appels à setState dans un même gestionnaire d'événement React 18 provoquent-ils ?",
    "options": [
      "Un rendu avec les deux mises à jour appliquées",
      "Deux rendus distincts",
      "Zéro rendu jusqu'à l'événement suivant",
      "Dix rendus"
    ],
    "correctIndex": 0,
    "explanation": "React 18 regroupe toutes les mises à jour d'état qui se produisent dans le même événement, même entre plusieurs composants. Elles sont traitées ensemble en une seule passe de rendu.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Pourquoi une fonction de rendu peut-elle être appelée deux fois en développement ?",
    "options": [
      "Parce que StrictMode vérifie délibérément l'impureté du rendu",
      "Parce que React met les props en cache uniquement en production",
      "Parce que chaque composant est rendu deux fois pour mesurer les performances",
      "Parce que des clés manquent dans une liste"
    ],
    "correctIndex": 0,
    "explanation": "StrictMode réinvoque les fonctions de rendu en développement pour exposer les effets de bord et les sorties non déterministes. Cette double invocation n'a pas lieu dans les builds de production.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quel plugin de lint applique les règles des Hooks au moment du build ?",
    "options": [
      "eslint-plugin-react-hooks",
      "eslint-plugin-jsx-a11y seul",
      "Uniquement le compilateur TypeScript",
      "Le plugin Vite plugin-react-snapshot"
    ],
    "correctIndex": 0,
    "explanation": "eslint-plugin-react-hooks fournit les vérifications rules-of-hooks et exhaustive-deps. Il détecte les appels conditionnels de hooks et les dépendances d'effets manquantes pendant le développement.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "useMemo est-il une garantie sémantique que le cache ne sera jamais abandonné ?",
    "options": [
      "Oui, React promet que la valeur est calculée exactement une fois",
      "Oui, mais uniquement dans StrictMode",
      "Non, React peut jeter la valeur mise en cache et la recalculer",
      "Non, car useMemo recalcule toujours à chaque rendu"
    ],
    "correctIndex": 2,
    "explanation": "React documente useMemo comme une optimisation de performance, pas une garantie. React peut choisir d'oublier les valeurs mises en cache, par exemple sous pression mémoire ou après un travail hors écran.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quand useCallback est-il le plus utile ?",
    "options": [
      "Lorsqu'on passe un rappel stable à un enfant mémoïsé qui compare les props",
      "Lorsqu'on lit une valeur depuis le DOM",
      "Lorsqu'on définit une constante locale de composant",
      "Lorsqu'on rend des Server Components"
    ],
    "correctIndex": 0,
    "explanation": "useCallback préserve une référence de fonction entre les rendus afin qu'un enfant enveloppé dans React.memo puisse sauter le nouveau rendu. Sans cette identité stable, l'enfant verrait une nouvelle prop à chaque fois.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\nÀ partir de 0, quel texte apparaît après deux clics ?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Chaque clic lit la valeur actuelle de n et met n + 1 en file d'attente, de sorte que la valeur affichée passe de 0 à 1, puis à 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "```\nfunction r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\n```\n\nQuel nombre est affiché après un clic ?",
    "options": [
      "5",
      "6",
      "1",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Le réducteur reçoit l'état 5 et l'action inc, et renvoie 6. React se re-rend avec ce nouvel état.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "```\nfunction App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\n```\n\nSi a reste à 3 pendant que label change deux fois, combien de fois la fabrique du mémo s'exécute-t-elle sur les trois rendus ?",
    "options": [
      "Une fois",
      "Deux fois",
      "Trois fois",
      "Zéro fois"
    ],
    "correctIndex": 0,
    "explanation": "Seul a figure dans la liste des dépendances, donc changer label n'invalide pas la valeur mise en cache. La fabrique s'exécute une fois lors du premier rendu.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\nAprès le passage de n de 0 à 1, quelle affirmation sur cb est vraie ?",
    "options": [
      "cb est la même référence et renvoie toujours 0",
      "cb est la même référence et renvoie 1",
      "cb est une nouvelle référence et renvoie 1",
      "cb devient undefined"
    ],
    "correctIndex": 2,
    "explanation": "Comme n est une dépendance, le callback est recréé lorsque n change. La nouvelle fermeture capture la valeur mise à jour 1.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\n```\n\nQuel texte Child rend-il ?",
    "options": [
      "light",
      "dark",
      "undefined",
      "C"
    ],
    "correctIndex": 1,
    "explanation": "useContext lit la valeur du Provider correspondant le plus proche, qui vaut ici dark. La valeur par défaut de createContext n'est utilisée que lorsqu'aucun Provider ne correspond.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "```\nfunction useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\n```\n\nQu'est-ce qui est affiché après un clic ?",
    "options": [
      "0",
      "1",
      "2",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Le Hook personnalisé possède son propre emplacement d'état. Appeler inc incrémente n de 0 à 1, donc le bouton affiche 1.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "```\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\n```\n\nLorsque deux Field se rendent, quelle affirmation sur les ids est vraie ?",
    "options": [
      "Les deux ids sont des chaînes vides",
      "Les deux ids sont identiques pour économiser de l'espace dans le DOM",
      "Chaque Field reçoit un id unique qui reste le même lors de l'hydratation côté client",
      "Les ids changent à chaque re-rendu"
    ],
    "correctIndex": 2,
    "explanation": "useId produit un id distinct par instance de composant et garantit le même id sur le serveur et le client. Il est conçu pour les attributs d'accessibilité.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\n```\n\nPendant que la transition est en attente, qu'est-ce que le bouton peut afficher ?",
    "options": [
      "busy pendant que l'ancienne liste reste affichée",
      "La nouvelle longueur immédiatement et jamais busy",
      "Une erreur parce que start ne peut pas envelopper setList",
      "Rien, car les transitions masquent toute l'interface"
    ],
    "correctIndex": 0,
    "explanation": "isPending devient true pendant que la mise à jour non urgente est en cours, donc le bouton peut afficher busy. La liste validée conserve encore l'ancienne valeur jusqu'à la fin de la transition.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "```\nfunction App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\n```\n\nQue se passe-t-il lorsque ok passe de true à false ?",
    "options": [
      "Il rend none normalement",
      "Il rend 0 indéfiniment",
      "React ignore le changement de prop",
      "React signale une erreur d'ordre des hooks car moins de hooks sont appelés"
    ],
    "correctIndex": 3,
    "explanation": "Appeler un Hook de manière conditionnelle modifie l'ordre des appels de hooks entre les rendus. React détecte l'incohérence et lève une erreur d'ordre de hooks invalide.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\n```\n\nQuel est l'ordre dans la console lors du montage initial ?",
    "options": [
      "effect puis render",
      "render puis effect",
      "Seulement effect",
      "Seulement render"
    ],
    "correctIndex": 1,
    "explanation": "Le corps du composant s'exécute pendant la phase de rendu et journalise en premier. Les effets passifs s'exécutent après le commit, donc effect est journalisé en second.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "useEffect"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nAprès setItems([\"X\", \"A\", \"B\"]), que deviennent les nœuds DOM li ?\n```",
    "options": [
      "Les trois nœuds li sont recréés",
      "Aucun nœud DOM ne change du tout",
      "Les deux premiers nœuds li sont réutilisés avec un nouveau texte et un troisième est créé",
      "React lève une erreur de clé"
    ],
    "correctIndex": 2,
    "explanation": "Les clés d'indice 0 et 1 existent toujours, donc React met à jour leur texte de A vers X et de B vers A. Un nouveau li est inséré pour la nouvelle clé 2.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\n```\n\nCombien de rendus un clic provoque-t-il dans React 18 ?",
    "options": [
      "Un",
      "Deux",
      "Trois",
      "Zéro"
    ],
    "correctIndex": 0,
    "explanation": "React 18 regroupe les deux mises à jour provenant du même événement en un seul rendu. Le bouton finit par afficher 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\nCombien de rendus le timeout provoque-t-il dans React 18 ?",
    "options": [
      "Zéro",
      "Un",
      "Deux",
      "Quatre"
    ],
    "correctIndex": 1,
    "explanation": "Le regroupement automatique s'applique aussi à l'intérieur des callbacks setTimeout. Les deux appels set sont vidés en un seul rendu, affichant 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\nEnveloppé dans StrictMode, qu'est-ce qui est journalisé en développement lors du montage initial ?",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode simule un démontage et un remontage en développement, donc la configuration de l'effet s'exécute, puis le nettoyage, puis à nouveau la configuration.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\n```\n\nOù l'élément p est-il placé et par où ses événements de clic remontent-ils ?",
    "options": [
      "À l'intérieur du div racine et uniquement dans l'arbre DOM",
      "À l'intérieur de document.body et en dehors de l'arbre React",
      "À l'intérieur de document.body mais dans l'arbre de composants React",
      "Nulle part tant qu'une racine de portail n'a pas été créée"
    ],
    "correctIndex": 2,
    "explanation": "Le nœud DOM est ajouté à document.body, mais la propagation des événements suit la hiérarchie des composants React, donc les ancêtres de Modal reçoivent toujours le clic.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "```\nclass B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\n```\n\nSi un enfant de B lève une erreur pendant le rendu, qu'est-ce qui apparaît ?",
    "options": [
      "La sortie de l'enfant de toute façon",
      "fallback",
      "Une erreur non interceptée sans interface",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError définit l'état pendant le rendu d'erreur, donc la frontière de capture rend son interface de repli au lieu du sous-arbre enfant défaillant.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "```\nfunction App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\n```\n\nQue contient le div ?",
    "options": [
      "Le nombre 0",
      "Rien",
      "Le texte hi",
      "Un élément p vide"
    ],
    "correctIndex": 0,
    "explanation": "L'expression && s'évalue à 0 car 0 est falsy, et React rend la valeur numérique 0 sous forme de texte.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\n```\n\nQuel message de console React émet-il ?",
    "options": [
      "Aucun message",
      "Un avertissement concernant du HTML invalide",
      "Un avertissement indiquant que chaque enfant a besoin d'une prop key unique",
      "Un avertissement concernant un état manquant"
    ],
    "correctIndex": 2,
    "explanation": "Les éléments mappés ont besoin d'une prop key stable. React avertit en développement que chaque enfant d'une liste devrait avoir une clé unique.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "rendering"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <><td>A</td><td>B</td></>;\n}\n```\n\nQuel élément DOM supplémentaire ce rendu crée-t-il ?",
    "options": [
      "Un wrapper div",
      "Un wrapper span",
      "Un élément fragment",
      "Aucun ; seuls les deux éléments td sont créés"
    ],
    "correctIndex": 3,
    "explanation": "Les fragments permettent de renvoyer plusieurs frères sans créer d'élément hôte, donc seuls les deux nœuds td existent dans le DOM.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\nAprès que l'utilisateur tape x, qu'est-ce qui est vrai ?",
    "options": [
      "v reste vide car React ignore la frappe",
      "v devient x et l'input affiche x",
      "L'input affiche x mais v reste vide",
      "React lève une erreur car value doit être un nombre"
    ],
    "correctIndex": 1,
    "explanation": "onChange copie la valeur tapée dans l'état, et le rendu suivant renvoie cette valeur via la prop value, gardant l'input et l'état synchronisés.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\n```\n\nQue se passe-t-il lors de l'envoi ?",
    "options": [
      "La page navigue et journalise go",
      "La page se recharge sans journaliser",
      "Aucune navigation par défaut ne se produit et go est journalisé",
      "Le bouton est désactivé"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault annule l'envoi par défaut du formulaire par le navigateur, et le handler exécute toujours son propre code, journalisant go.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "```\nfunction Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\n```\n\nQu'est-ce que cela rend-il et qu'est-ce qui ne change pas ?",
    "options": [
      "Rend 5 et mute la prop du parent à 5",
      "Rend 1 et lève une erreur",
      "Rend 5 dans ce rendu pendant que la prop du parent reste à 1",
      "Ne rend rien"
    ],
    "correctIndex": 2,
    "explanation": "Réassigner le paramètre local modifie ce que ce rendu produit, mais les props sont des valeurs passées par le parent et la prop du parent reste à 1.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nQuel nombre apparaît après un clic ?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Les deux appels utilisent la même valeur capturée n = 0, donc chacun met 1 en file d'attente. L'état final est 1, pas 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nQuel nombre apparaît après un clic ?",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Les updaters fonctionnels reçoivent l'état mis en file d'attente le plus récent, donc les deux incréments se composent en 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```\n\nQuand le corps de l'effet s'exécute-t-il ?",
    "options": [
      "Avant chaque rendu",
      "Uniquement au démontage",
      "Après le commit lorsque n a changé",
      "Jamais car la dépendance est un nombre"
    ],
    "correctIndex": 2,
    "explanation": "L'effet s'exécute après le premier commit et à nouveau après tout commit où n diffère du rendu précédent. Il écrit le n le plus récent dans le titre du document.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\nAprès deux clics, qu'est-ce qui est journalisé et affiché ?",
    "options": [
      "Journalise 1 puis 2 et le bouton affiche toujours 0",
      "Journalise 1 puis 2 et le bouton affiche 2",
      "Ne journalise rien et affiche 0",
      "Lève une erreur car les refs ne peuvent pas être modifiées"
    ],
    "correctIndex": 0,
    "explanation": "Les mutations de ref ne planifient pas de rendu, donc les journaux avancent pendant que le bouton continue d'afficher la valeur capturée au dernier rendu.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\n```\n\nAprès un clic, qu'est-ce qui est vrai de l'état ?",
    "options": [
      "Le même objet a été muté et les rendus sont ignorés",
      "L'état devient undefined",
      "Un nouvel objet est stocké et le bouton affiche 2",
      "React lève une erreur car les objets ne peuvent pas être un état"
    ],
    "correctIndex": 2,
    "explanation": "La décomposition crée un objet frais, que React voit comme une nouvelle valeur d'état. Le composant se re-rend et affiche 2.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\nconst C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\n```\n\nAprès bascule de flag, child est-il journalisé à nouveau ?",
    "options": [
      "Oui, car chaque rendu du parent re-rend les enfants",
      "Oui, car memo ne fonctionne que dans les composants de classe",
      "Non, car le fragment remonte l'enfant",
      "Non, car la prop n est égale superficiellement"
    ],
    "correctIndex": 3,
    "explanation": "React.memo compare superficiellement les nouvelles props aux anciennes. Comme n vaut toujours 1, le rendu de l'enfant est ignoré et aucun journal n'apparaît.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\nQue se passe-t-il pour les consommateurs de C lors de la mise à jour d'état ?",
    "options": [
      "Ils ne se re-rendent jamais",
      "Ils se re-rendent car value est un nouvel objet à chaque rendu",
      "Ils se re-rendent uniquement si n est utilisé en eux",
      "Ils lèvent une erreur de contexte"
    ],
    "correctIndex": 1,
    "explanation": "Un nouveau littéral d'objet est créé à chaque rendu, donc la valeur du Provider change selon Object.is. React re-rend tous les consommateurs de ce contexte.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\n```\n\nPendant que le module Panel charge encore, qu'est-ce qui est affiché ?",
    "options": [
      "Rien",
      "Un repli de frontière d'erreur",
      "load",
      "Le Panel précédemment mis en cache"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy suspend jusqu'à ce que l'import dynamique se résolve, et la frontière Suspense la plus proche affiche son repli, qui est le texte load.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nSi Panel.js n'exporte que export function Panel(), que se passe-t-il lorsque Lazy se rend ?\n```",
    "options": [
      "Cela fonctionne car lazy accepte les exports nommés",
      "React le traite comme un composant serveur",
      "React enveloppe automatiquement les exports nommés",
      "Une erreur se produit car un export par défaut est requis"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy résout le module et lit son export par défaut. Un module n'ayant qu'un export nommé ne satisfait pas ce contrat.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\nSi le HTML serveur et le balisage client diffèrent dans le contenu textuel, que fait React en développement ?",
    "options": [
      "Il remplace silencieusement tout le document",
      "Il signale un avertissement de discordance d'hydratation et peut réparer le texte",
      "Il lève une erreur de syntaxe au moment du build",
      "Il ignore tous les gestionnaires d'événements"
    ],
    "correctIndex": 1,
    "explanation": "Une discordance d'hydratation produit un avertissement en développement et React peut corriger le contenu textuel concerné. Un balisage concordant évite l'avertissement.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\n```\n\nQuelle affirmation sur cet appel est vraie ?",
    "options": [
      "Les callbacks useEffect s'exécutent après renderToString",
      "Le résultat est une chaîne HTML et les effets ne s'exécutent pas",
      "Le résultat est un arbre d'éléments React",
      "Le résultat inclut les gestionnaires d'événements sous forme de JavaScript inline"
    ],
    "correctIndex": 1,
    "explanation": "renderToString produit une chaîne HTML sur le serveur. Les effets sont réservés au client et ne s'exécutent jamais pendant cet appel.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "```\nasync function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\n```\n\nQuelle affirmation sur Page en tant que Server Component est vraie ?",
    "options": [
      "Il doit être enveloppé dans Suspense pour utiliser fetch",
      "Il ne peut pas renvoyer de JSX",
      "Il doit appeler useState pour lire les données",
      "Il peut attendre des données sur le serveur et ne peut pas utiliser useState"
    ],
    "correctIndex": 3,
    "explanation": "Les Server Components peuvent être async et attendre des données directement sur le serveur, mais ils ne peuvent pas utiliser de Hooks interactifs tels que useState.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "```\nact(() => {\n  root.render(<App />);\n});\n```\n\nQuel est l'objectif principal d'envelopper le rendu dans act dans les tests ?",
    "options": [
      "Désactiver StrictMode",
      "Vider les mises à jour React avant les assertions",
      "Créer une racine de portail",
      "Mémoïser le composant"
    ],
    "correctIndex": 1,
    "explanation": "act garantit que tout le travail React planifié, y compris les effets, est vidé avant que le test continue. Les assertions observent alors l'interface validée.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nComment la mise à jour setPage(2) est-elle traitée ?\n```",
    "options": [
      "Elle est écartée",
      "Elle s'exécute de manière synchrone avant le retour du handler de clic",
      "Elle est convertie en écriture de ref",
      "Elle est non urgente et peut être interrompue par une saisie plus récente"
    ],
    "correctIndex": 3,
    "explanation": "startTransition marque la mise à jour d'état comme non urgente, donc React peut l'interrompre si une mise à jour plus urgente arrive.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\n```\n\nQuel est le problème avec ce code ?",
    "options": [
      "Les boutons ne peuvent pas avoir de props fonction",
      "useFetch est appelé hors du chemin d'appel d'un composant ou d'un Hook personnalisé, donc React signale un appel de hook invalide",
      "setD n'est jamais utilisé donc c'est une erreur de syntaxe",
      "React traite useFetch comme un composant serveur"
    ],
    "correctIndex": 1,
    "explanation": "Un gestionnaire d'événement n'est pas un chemin de rendu pour un composant ou un Hook personnalisé. Appeler useState depuis là viole les Règles des Hooks.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "```\nfunction App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\n```\n\nQu'est-ce qui ne va pas ici ?",
    "options": [
      "useId renvoie toujours la même chaîne",
      "React rejette les éléments li dans ul",
      "Un Hook est appelé dans une boucle et useId n'est pas destiné aux clés de liste",
      "map exige une clé numérique"
    ],
    "correctIndex": 2,
    "explanation": "Les Hooks ne peuvent pas être appelés dans une boucle, et useId est destiné aux ids d'accessibilité plutôt qu'aux clés de liste. Les clés devraient provenir de données d'élément stables.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks-rules"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\nPourquoi ce motif d'input est-il déconseillé ?",
    "options": [
      "Les transitions ne peuvent jamais appeler setState",
      "Les inputs contrôlés ont besoin de mises à jour urgentes, donc une transition peut rendre la frappe saccadée",
      "useTransition ne peut pas être utilisé avec des chaînes",
      "L'input sera en lecture seule"
    ],
    "correctIndex": 1,
    "explanation": "La frappe devrait mettre à jour l'état de manière urgente pour que le champ réponde immédiatement. Envelopper cette mise à jour dans une transition peut retarder la valeur affichée.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "controlled-components"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\n```\n\nQu'affiche le bouton après le clic ?",
    "options": [
      "1",
      "Une erreur",
      "0 car le callback conserve le n initial",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Un tableau de dépendances vide conserve le premier callback, dont la fermeture a capturé n = 0. Les rendus suivants affichent toujours 0.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "```\nfunction App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\n```\n\nÀ quelle fréquence la fabrique s'exécute-t-elle sur des rendus répétés ?",
    "options": [
      "Une fois seulement",
      "Jamais",
      "Tous les deux rendus",
      "À chaque rendu car l'objet de dépendance est nouveau à chaque fois"
    ],
    "correctIndex": 3,
    "explanation": "Le tableau de dépendances contient un littéral d'objet frais à chaque rendu, qui n'est jamais égal selon Object.is au précédent, donc useMemo recalcule.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "immutable-updates"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\n```\n\nQuelle est la valeur affichée initialement ?",
    "options": [
      "0",
      "42",
      "null",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "useReducer appelle le troisième argument comme initialiseur paresseux au montage, donc l'état initial vaut 42 plutôt que le deuxième argument 0.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n```\n\nQu'affiche Child ?",
    "options": [
      "x",
      "null",
      "undefined",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Sans Provider correspondant, useContext renvoie la valeur par défaut passée à createContext, qui vaut x.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "```\nfunction Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\nEn cliquant sur go, parent est-il journalisé ?",
    "options": [
      "Non, car le nœud DOM du bouton est hors du div",
      "Non, car les portails arrêtent les événements",
      "Oui, car les événements remontent dans l'arbre React",
      "Uniquement en production"
    ],
    "correctIndex": 2,
    "explanation": "Les enfants de portail restent dans l'arbre React sous le div, donc le clic remonte jusqu'au handler du div même si le nœud DOM vit dans document.body.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\n```\n\nEnveloppé dans une frontière d'erreur, que se passe-t-il au clic ?",
    "options": [
      "La frontière rend son repli",
      "React journalise un avertissement et continue",
      "Le clic est ignoré",
      "L'erreur n'est pas interceptée par la frontière"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières d'erreur n'interceptent pas les erreurs levées dans les gestionnaires d'événements. De telles erreurs doivent être gérées localement avec try et catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\n```\n\nEn développement StrictMode, combien de fois init est-il journalisé au montage ?",
    "options": [
      "Zéro",
      "Deux",
      "Une",
      "Quatre"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode invoque deux fois les initialiseurs d'état en développement pour révéler les impuretés, donc l'initialiseur journalise deux fois alors qu'une seule valeur d'état est conservée.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useState"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\n```\n\nCombien de rendus le callback de promesse provoque-t-il dans React 18 ?",
    "options": [
      "Un",
      "Deux",
      "Trois",
      "Zéro"
    ],
    "correctIndex": 0,
    "explanation": "Le regroupement automatique couvre aussi les callbacks de promesse, donc les deux mises à jour sont appliquées en un seul rendu affichant 3.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "```\nfunction App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\n```\n\nLorsque flag passe de true à false, que devient l'état de Counter ?",
    "options": [
      "Il est préservé dans le span",
      "Il se déplace vers un portail",
      "Il est écarté car le type d'élément a changé",
      "Il devient une ref"
    ],
    "correctIndex": 2,
    "explanation": "Passer de Counter à span change le type d'élément à cette position, donc React démonte le sous-arbre Counter et détruit son état.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "rendering"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "```\nfunction Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\n```\n\nQu'est-ce qui est journalisé pendant la phase de rendu ?",
    "options": [
      "child puis parent",
      "Seulement parent",
      "Seulement child",
      "parent puis child"
    ],
    "correctIndex": 3,
    "explanation": "React rend d'abord le parent, qui rend ensuite son enfant, donc les journaux apparaissent sous la forme parent suivi de child avant le commit.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <SlowList />;\n}\n```\n\nSi SlowList se rend dans un startTransition, que React peut-il faire pendant ce rendu ?",
    "options": [
      "Annuler définitivement tous les rendus futurs",
      "Mettre le travail sur les fibers en pause et le reprendre tout en gardant l'interface actuelle visible",
      "Muter le DOM avant de terminer le rendu",
      "Ignorer entièrement le rendu de SlowList"
    ],
    "correctIndex": 1,
    "explanation": "Le rendu concurrent travaille sur les fibers, permettant à React de mettre un rendu non urgent en pause et de le reprendre plus tard sans afficher une interface partiellement mise à jour.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Que rend Suspense pendant qu'un enfant suspend lors de son rendu initial ?",
    "options": [
      "Un repli de frontière d'erreur",
      "L'interface précédemment validée sans indicateur",
      "La prop fallback",
      "Rien jusqu'à ce que la promesse rejette"
    ],
    "correctIndex": 2,
    "explanation": "Pendant un rendu initial, Suspense affiche son fallback pendant qu'un descendant n'est pas prêt. Une fois la ressource attendue résolue, React rend à la place le contenu de l'enfant.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "À quoi la promesse passée à React.lazy doit-elle se résoudre ?",
    "options": [
      "Un module avec un export nommé appelé Component",
      "Un module avec un export par défaut qui est un composant React",
      "Un objet JSON contenant du HTML rendu",
      "Un module sans aucun export"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy appelle le chargeur et utilise l'export par défaut du module comme composant. Un export nommé seul ne satisfait pas ce contrat.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Pourquoi passer un littéral d'objet frais comme valeur de Provider peut-il provoquer des re-rendus supplémentaires ?",
    "options": [
      "Les valeurs de contexte sont toujours comparées profondément et copiées",
      "Les Providers ne peuvent pas accepter de valeurs objet",
      "Les valeurs objet sont converties en refs",
      "La nouvelle identité d'objet diffère selon Object.is, donc les consommateurs voient une valeur modifiée"
    ],
    "correctIndex": 3,
    "explanation": "React compare les valeurs de contexte avec Object.is. Un nouveau littéral d'objet à chaque rendu du parent est une nouvelle valeur, donc les consommateurs se re-rendent même si les champs sont identiques.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Que renvoie useContext lorsqu'aucun Provider correspondant n'existe au-dessus du composant ?",
    "options": [
      "La valeur par défaut passée à createContext",
      "null dans tous les cas",
      "La valeur du Provider le plus proche de n'importe quel contexte",
      "Un objet vide"
    ],
    "correctIndex": 0,
    "explanation": "useContext revient à la valeur par défaut fournie à createContext lorsqu'aucun Provider ne correspond. Si aucune valeur par défaut n'a été donnée, le résultat est undefined.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque ref.current est assigné pendant un gestionnaire d'événement React ?",
    "options": [
      "React re-rend immédiatement le composant",
      "React efface tout l'état du composant",
      "La valeur change sans planifier de rendu par elle-même",
      "React lève une erreur car les refs sont en lecture seule"
    ],
    "correctIndex": 2,
    "explanation": "Les refs sont des conteneurs muables situés hors du flux de données du rendu. Écrire dans ref.current ne notifie pas React, donc une mise à jour d'état séparée est nécessaire pour changer l'interface.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une ref callback dans React ?",
    "options": [
      "Une ref qui stocke une fonction mais n'est jamais attachée au DOM",
      "Une fonction passée comme ref que React appelle avec le nœud à l'attachement et null au détachement",
      "Un gestionnaire d'événement attaché via un portail",
      "Un Hook qui annule les effets en attente"
    ],
    "correctIndex": 1,
    "explanation": "Une ref callback permet à React d'invoquer une fonction lorsqu'un nœud DOM est attaché et détaché. Elle est utile lorsque du code doit s'exécuter directement à ces moments du cycle de vie.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Où l'état doit-il être placé lorsque deux composants frères ont besoin de la même valeur ?",
    "options": [
      "Séparément dans chaque frère",
      "Dans un conteneur de portail",
      "Dans une variable au niveau du module",
      "Dans leur parent commun le plus proche"
    ],
    "correctIndex": 3,
    "explanation": "Remonter l'état consiste à stocker l'état partagé dans l'ancêtre commun le plus proche. Le parent passe la valeur et l'updater vers le bas comme props, créant une source de vérité unique.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quelle combinaison rend un champ texte contrôlé ?",
    "options": [
      "Une prop value pilotée par l'état et un handler onChange qui la met à jour",
      "Une prop defaultValue sans handler",
      "Une ref utilisée pour lire l'input à l'envoi",
      "Un attribut readOnly et aucun état"
    ],
    "correctIndex": 0,
    "explanation": "Un input contrôlé reçoit sa valeur actuelle depuis l'état React et signale les changements via onChange. React possède alors la valeur du champ à chaque rendu.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Quelle mise à jour d'état de tableau suit les règles de mise à jour immuable ?",
    "options": [
      "items.push(next); setItems(items)",
      "items[0] = next; setItems(items)",
      "setItems([...items, next])",
      "delete items[0]; setItems(items)"
    ],
    "correctIndex": 2,
    "explanation": "Une mise à jour immuable crée un nouveau tableau au lieu de muter l'existant. React voit la nouvelle référence et planifie un re-rendu.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Comment React.memo décide-t-il si un composant enveloppé peut ignorer le rendu ?",
    "options": [
      "Il compare le DOM rendu avec une égalité profonde",
      "Il compare les props avec une égalité superficielle par défaut",
      "Il stocke la sortie du composant pour toujours",
      "Il ne fonctionne que pour les composants sans props"
    ],
    "correctIndex": 1,
    "explanation": "React.memo abandonne le rendu lorsque les nouvelles props sont superficiellement égales aux props précédentes. Une fonction de comparaison personnalisée peut être fournie comme deuxième argument.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "useMemo est-il une garantie sémantique que React n'écartera jamais une valeur mise en cache ?",
    "options": [
      "Oui, React garantit exactement un appel de fabrique par montage",
      "Oui, mais uniquement lorsque StrictMode est présent",
      "Non, car il recalcule à chaque rendu",
      "Non, React peut écarter le cache et recalculer la valeur"
    ],
    "correctIndex": 3,
    "explanation": "React documente useMemo comme une optimisation de performance plutôt que comme une garantie. React peut oublier des valeurs mises en cache, donc le code doit rester correct si la fabrique s'exécute à nouveau.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "memoization",
      "useMemo"
    ]
  },
    {
    "id": 212,
    "type": "theoretical",
    "question": "Un Server Component rend un Client Component et lui passe une fonction fléchée inline comme prop, par exemple <ClientButton onClick={() => save()} /> où save est une fonction locale ordinaire. Que se passe-t-il à cette frontière ?",
    "options": [
      "Cela fonctionne, car les fonctions sont sérialisées comme des chaînes",
      "Cela fonctionne, car les Client Components s'exécutent d'abord sur le serveur",
      "Cela échoue : les props qui traversent la frontière d'un Server Component vers un Client Component doivent être sérialisables, et seules les fonctions marquées 'use server' (Server Actions) peuvent la traverser",
      "La fonction est silencieusement supprimée et onClick est ignoré"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs passées d'un Server Component à un Client Component sont sérialisées, donc les fonctions ordinaires et autres valeurs non sérialisables ne peuvent pas la traverser. Une fonction définie avec 'use server' peut être passée, car React envoie alors une référence à la Server Action.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "hooks"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Quelle affirmation sur le chargement de données dans les Server Components est exacte ?",
    "options": [
      "Ils doivent charger les données dans useEffect",
      "Ils ne peuvent pas renvoyer de JSX depuis une fonction async",
      "Ils peuvent attendre des données sur le serveur avant de renvoyer du JSX",
      "Ils doivent envelopper chaque fetch dans un composant client"
    ],
    "correctIndex": 2,
    "explanation": "Les Server Components peuvent être des fonctions async et attendre des données sur le serveur. Le JSX résultant est envoyé au client avec la charge utile du composant serveur.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Que renvoie renderToString de react-dom/server ?",
    "options": [
      "Un arbre d'éléments React",
      "Une chaîne HTML pour le rendu initial",
      "Un objet racine de navigateur",
      "Un flux qui doit être pipé manuellement"
    ],
    "correctIndex": 1,
    "explanation": "renderToString rend un arbre en chaîne HTML sur le serveur. Les effets ne s'exécutent pas pendant le rendu côté serveur.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quel est le but de hydrateRoot ?",
    "options": [
      "Il supprime tout le balisage serveur et reconstruit le DOM à partir de zéro",
      "Il sérialise les composants en HTML",
      "Il crée une racine React qui se rend dans un nouveau conteneur vide",
      "Il attache React au HTML déjà rendu sur le serveur et le rend interactif"
    ],
    "correctIndex": 3,
    "explanation": "hydrateRoot indique à React de prendre le contrôle du balisage existant et d'attacher les gestionnaires d'événements et l'état. La sortie client devrait correspondre à la sortie serveur pour éviter les discordances.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Que se passe-t-il habituellement lorsque le balisage client diffère du HTML serveur pendant l'hydratation ?",
    "options": [
      "React signale une discordance d'hydratation en développement et peut réparer le contenu concerné",
      "React ignore silencieusement tous les rendus futurs",
      "React convertit l'arbre en Server Component",
      "Le navigateur bloque le script avant que React ne s'exécute"
    ],
    "correctIndex": 0,
    "explanation": "Les discordances d'hydratation sont signalées en développement. React peut corriger certaines différences, mais un balisage concordant est la bonne façon d'éviter une interface incohérente.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de développement Vite fournit-il pour les projets React ?",
    "options": [
      "Une base de données graphe intégrée",
      "Des frontières d'erreur automatiques pour chaque composant",
      "Un serveur de développement rapide avec Hot Module Replacement et React Fast Refresh",
      "Un remplacement du réconciliateur React"
    ],
    "correctIndex": 2,
    "explanation": "Vite sert rapidement les modules en développement et prend en charge React Fast Refresh via HMR. Les modifications de composants peuvent apparaître sans rechargement complet de la page.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
    {
    "id": 218,
    "type": "theoretical",
    "question": "Un composant profondément imbriqué se rend de façon inattendue et vous l'ouvrez dans le panneau Components de React DevTools. Outre ses props, son état et ses valeurs de hooks, qu'est-ce qui vous aide à retracer quels ancêtres l'ont rendu ?",
    "options": [
      "La cascade de requêtes du panneau Network",
      "Uniquement le flame graph du Profiler, sans information sur l'arbre",
      "La cascade CSS dans le panneau Elements du navigateur",
      "L'arbre des composants et la hiérarchie des owners dans le panneau Components : sélectionnez le composant et remontez vers les ancêtres qui l'ont rendu"
    ],
    "correctIndex": 3,
    "explanation": "Le panneau Components affiche l'arbre rendu avec les props, l'état et les hooks de chaque composant, et sélectionner un composant met en évidence sa place parmi ses ancêtres. Remonter cette hiérarchie d'owners montre quels composants ont rendu l'arbre inattendu.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Pourquoi le helper act est-il utilisé dans les tests React ?",
    "options": [
      "Il désactive StrictMode pour le fichier de test",
      "Il mémoïse chaque composant de l'arbre",
      "Il crée une racine de portail pour les assertions",
      "Il vide les mises à jour React et les effets avant que les assertions ne s'exécutent"
    ],
    "correctIndex": 3,
    "explanation": "act enveloppe le code de rendu et d'interaction afin que React puisse vider le travail en attente avant que le test continue. Cela empêche les assertions d'observer des mises à jour à moitié appliquées.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Comment startTransition affecte-t-il une mise à jour d'état ?",
    "options": [
      "Il marque la mise à jour comme non urgente afin que React puisse l'interrompre",
      "Il rend la mise à jour synchrone et bloquante",
      "Il stocke le nouvel état dans une ref au lieu de l'état",
      "Il ne fonctionne que dans les composants de classe"
    ],
    "correctIndex": 0,
    "explanation": "startTransition marque les mises à jour comme non urgentes afin que React puisse garder la saisie réactive. Les mises à jour urgentes peuvent interrompre une transition en cours.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Qu'indique la valeur isPending de useTransition ?",
    "options": [
      "Si une frontière d'erreur a intercepté une erreur",
      "Si le composant est actuellement monté",
      "Si une transition attend encore de se terminer",
      "Si une ref a été attachée à un nœud DOM"
    ],
    "correctIndex": 2,
    "explanation": "isPending vaut true tant que la transition non urgente n'a pas été validée. Les interfaces l'utilisent souvent pour afficher un indicateur d'activité tout en gardant l'ancienne interface visible.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que fait StrictMode en développement pour aider à trouver les composants impurs ?",
    "options": [
      "Il désactive définitivement tous les effets",
      "Il invoque deux fois les rendus, les initialiseurs, ainsi que la configuration et le nettoyage des effets",
      "Il convertit chaque composant en composant mémoïsé",
      "Il ajoute des clés à chaque élément mappé"
    ],
    "correctIndex": 1,
    "explanation": "StrictMode réexécute intentionnellement plusieurs vérifications réservées au développement pour exposer les effets de bord et les nettoyages manquants. Ces invocations supplémentaires n'ont pas lieu en production.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quel ensemble de mises à jour React 18 regroupe-t-il automatiquement ?",
    "options": [
      "Uniquement les mises à jour dans les gestionnaires d'événements React",
      "Uniquement les mises à jour effectuées pendant la phase de commit",
      "Uniquement les mises à jour utilisant des updaters d'état fonctionnels",
      "Les mises à jour dans les promesses, les timeouts, les handlers natifs et les événements React"
    ],
    "correctIndex": 3,
    "explanation": "React 18 regroupe les mises à jour provenant de nombreux contextes asynchrones, pas seulement des événements React. Les mises à jour dans le même tick sont traitées ensemble en un seul rendu.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "state"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Pourquoi un indice de tableau est-il une clé risquée lorsque les éléments d'une liste peuvent être réordonnés ?",
    "options": [
      "Parce que la clé suit la position, donc l'état peut rester attaché au mauvais élément",
      "Parce que React rejette les clés numériques",
      "Parce que les clés d'indice ne sont valides que dans les composants serveur",
      "Parce que les clés doivent toujours être des chaînes"
    ],
    "correctIndex": 0,
    "explanation": "Les clés identifient les éléments entre les rendus. Une clé d'indice pointe vers un nouvel élément après réordonnancement, donc React peut préserver un état appartenant à une autre entrée.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Quand React conserve-t-il l'état d'un composant lors de la réconciliation ?",
    "options": [
      "Chaque fois que le composant parent se re-rend",
      "Uniquement lorsque le composant n'a aucune prop",
      "Lorsque l'élément à la même position a le même type et la même clé",
      "Uniquement lorsque l'élément utilise un fragment"
    ],
    "correctIndex": 2,
    "explanation": "React fait correspondre les enfants par position, type et clé. Les éléments concordants réutilisent la fiber et l'état existants, tandis que des changements de type ou de clé démontent l'ancien sous-arbre.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quelles erreurs une frontière d'erreur de classe peut-elle intercepter ?",
    "options": [
      "Les erreurs levées dans les gestionnaires d'événements",
      "Les erreurs levées pendant le rendu des composants descendants",
      "Les erreurs levées dans les callbacks asynchrones",
      "Les erreurs levées par la frontière elle-même"
    ],
    "correctIndex": 1,
    "explanation": "Les frontières d'erreur interceptent les erreurs dans le rendu, le cycle de vie et les constructeurs des descendants. Elles n'interceptent pas les erreurs des gestionnaires d'événements ni les erreurs asynchrones.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Comment une erreur levée dans un handler de clic doit-elle être gérée ?",
    "options": [
      "En enveloppant le bouton dans Suspense",
      "En ajoutant une key au bouton",
      "En déplaçant le handler dans un Server Component",
      "Avec un try et catch local, car les frontières d'erreur n'interceptent pas les erreurs des gestionnaires d'événements"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières d'erreur React n'interceptent pas les erreurs provenant des gestionnaires d'événements. Le code du handler doit gérer localement les échecs attendus avec try et catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Quel élément DOM supplémentaire un Fragment crée-t-il ?",
    "options": [
      "Aucun ; il regroupe les enfants sans nœud hôte",
      "Un wrapper div",
      "Un wrapper span",
      "Un élément fragment personnalisé"
    ],
    "correctIndex": 0,
    "explanation": "Les fragments permettent à un composant de renvoyer plusieurs frères sans ajouter de wrapper DOM. La prop key est la seule prop significative sur un Fragment.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Que contient la prop children ?",
    "options": [
      "Une liste de tous les Hooks utilisés par le composant",
      "Une référence au nœud DOM parent",
      "Le JSX imbriqué entre les balises ouvrante et fermante du composant",
      "Le nom d'affichage du composant montré dans DevTools"
    ],
    "correctIndex": 2,
    "explanation": "children est la prop spéciale recevant le JSX imbriqué du parent. Elle permet la composition sans nommer explicitement chaque morceau de contenu.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
    {
    "id": 230,
    "type": "theoretical",
    "question": "Supposons que const Foo = () => <p>component</p>; soit en portée. Que fait JSX avec <foo /> comparé à <Foo /> ?",
    "options": [
      "Les deux appellent la fonction Foo comme un composant",
      "Les deux créent des éléments host, et Foo n'est jamais appelée",
      "<Foo /> appelle le composant Foo, tandis que <foo /> crée un élément host avec le nom de balise 'foo'",
      "<Foo /> crée un élément host, tandis que <foo /> appelle le composant Foo"
    ],
    "correctIndex": 2,
    "explanation": "JSX compile une balise en minuscules en un type chaîne, donc <foo /> devient un élément host nommé foo et Foo n'est pas appelée. Une balise avec une majuscule est compilée comme la liaison Foo en portée, donc <Foo /> appelle ce composant.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Pourquoi utiliser un updater fonctionnel tel que setCount(c => c + 1) ?",
    "options": [
      "Il est requis pour chaque appel useState",
      "Il ignore tous les re-rendus",
      "Il convertit l'état en ref",
      "Il reçoit l'état mis en file d'attente le plus récent au lieu d'une valeur capturée obsolète"
    ],
    "correctIndex": 3,
    "explanation": "Les updaters fonctionnels reçoivent la valeur d'état mise en file d'attente la plus récente. Ils sont importants lorsque plusieurs mises à jour sont regroupées depuis le même événement ou callback async.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
    {
    "id": 232,
    "type": "theoretical",
    "question": "Un composant a deux effets, A déclaré en premier et B déclaré en second, et tous deux dépendent d'une valeur x. Lorsque x change, dans quel ordre React exécute-t-il leurs nettoyages et leurs setups ?",
    "options": [
      "setup A, setup B, cleanup A, cleanup B",
      "cleanup A, cleanup B, setup A, setup B",
      "cleanup B, cleanup A, setup B, setup A",
      "cleanup A, setup A, cleanup B, setup B"
    ],
    "correctIndex": 1,
    "explanation": "Lorsque les dépendances changent, React exécute d'abord les nettoyages des effets qui vont se relancer, dans l'ordre de déclaration, puis exécute leurs setups, également dans l'ordre de déclaration. Au démontage, il n'exécute que les nettoyages, dans le même ordre.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Quel site d'appel de Hook suit les Règles des Hooks ?",
    "options": [
      "Dans une boucle sur les props",
      "Dans un gestionnaire d'événement",
      "Au niveau supérieur d'un composant fonctionnel ou d'un Hook personnalisé",
      "Dans un bloc if imbriqué"
    ],
    "correctIndex": 2,
    "explanation": "Les Hooks doivent être appelés de manière inconditionnelle au niveau supérieur afin que l'ordre d'appel soit stable. Les boucles, conditions et fonctions imbriquées peuvent changer cet ordre.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Que partagent les Hooks personnalisés entre composants ?",
    "options": [
      "L'état automatiquement, car chaque appel lit la même valeur",
      "Une logique avec état réutilisable, tandis que chaque appel obtient un état isolé",
      "Des nœuds DOM via une seule ref partagée",
      "Tout l'arbre de composants"
    ],
    "correctIndex": 1,
    "explanation": "Les Hooks personnalisés sont des fonctions qui peuvent appeler d'autres Hooks pour réutiliser de la logique. Chaque instance de composant appelant le Hook obtient son propre état et ses propres refs.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "À quoi useId est-il destiné ?",
    "options": [
      "Générer des clés stables pour les éléments de liste",
      "Créer des ids d'accessibilité uniques qui correspondent entre serveur et client",
      "Suivre les actions envoyées dans useReducer",
      "Remplacer la prop key sur les fragments"
    ],
    "correctIndex": 1,
    "explanation": "useId génère des ids stables à travers l'hydratation, ce qui est utile pour les attributs d'accessibilité. Les clés de liste devraient plutôt provenir de données stables.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Comment les événements des enfants de portail se propagent-ils ?",
    "options": [
      "Dans l'arbre de composants React même si le nœud DOM est ailleurs",
      "Uniquement dans l'arbre DOM contenant le nœud du portail",
      "Ils sont toujours arrêtés par le portail",
      "Ils sont livrés uniquement au document racine"
    ],
    "correctIndex": 0,
    "explanation": "createPortal change la destination DOM mais garde l'enfant dans le même arbre React. La propagation des événements et le contexte suivent donc la hiérarchie React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quelle affirmation décrit un composant React comme une fonction pure de ses entrées ?",
    "options": [
      "Il devrait écrire directement dans le DOM pendant le rendu",
      "Il devrait muter les props lorsque les valeurs du parent sont fausses",
      "Pour les mêmes props et état, il devrait renvoyer la même description d'élément",
      "Il devrait créer une nouvelle racine à chaque rendu"
    ],
    "correctIndex": 2,
    "explanation": "Les composants React devraient être purs par rapport aux props et à l'état. Les effets de bord appartiennent aux handlers ou aux effets, pas au corps du rendu.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Quelle valeur enfant JSX ne produit aucune sortie visible ?",
    "options": [
      "Le nombre 0",
      "null",
      "Une chaîne non vide",
      "Un élément React"
    ],
    "correctIndex": 1,
    "explanation": "React ignore null, undefined et les booléens comme enfants. Le nombre 0 est rendu comme texte, donc les comparaisons nécessitent souvent une condition explicite.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Que fait preventDefault dans un handler d'envoi de formulaire React ?",
    "options": [
      "Il empêche l'événement d'atteindre les composants parents",
      "Il désactive tous les inputs du formulaire",
      "Il démonte le formulaire",
      "Il empêche l'envoi par défaut ou la navigation par défaut du navigateur"
    ],
    "correctIndex": 3,
    "explanation": "preventDefault annule l'action par défaut du navigateur, telle qu'une navigation complète de page à l'envoi. stopPropagation est l'API pour arrêter la propagation des événements React.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une Fiber dans les internes de rendu de React ?",
    "options": [
      "Une unité de travail représentant une instance de composant avec des liens vers des fibers associées",
      "Un nœud DOM inséré par createPortal",
      "Une primitive de mise en page CSS",
      "Un Hook spécial utilisé pour annuler les transitions"
    ],
    "correctIndex": 0,
    "explanation": "Les fibers sont les nœuds que React utilise pour représenter le travail et les instances de composants. Leurs liens permettent à React de mettre en pause, reprendre et réconcilier des parties de l'arbre.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "rendering"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Quelle propriété un réducteur passé à useReducer doit-il satisfaire ?",
    "options": [
      "Il doit toujours renvoyer une promesse",
      "Il doit muter l'état en place pour la performance",
      "Il doit être pur et renvoyer le prochain état à partir de l'état et de l'action",
      "Il doit appeler dispatch exactement une fois"
    ],
    "correctIndex": 2,
    "explanation": "Un réducteur est une fonction pure de l'état actuel et de l'action envoyée. React l'appelle pendant le rendu pour calculer le prochain état.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Que met useCallback en cache entre les rendus ?",
    "options": [
      "Le DOM rendu d'un composant",
      "L'identité de la fonction lorsque les dépendances sont inchangées",
      "L'objet d'état passé à un réducteur",
      "Le résultat de chaque appel de fonction"
    ],
    "correctIndex": 1,
    "explanation": "useCallback renvoie la même référence de fonction tant que les dépendances sont inchangées. Il est utile lorsqu'une prop callback stable aide un enfant mémoïsé à ignorer du travail.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Quand les consommateurs d'un contexte se re-rendent-ils normalement ?",
    "options": [
      "Chaque fois qu'un composant n'importe où dans l'app se re-rend",
      "Uniquement lorsque le Provider se démonte",
      "Jamais, car les valeurs de contexte sont statiques",
      "Lorsque la valeur du Provider change selon Object.is"
    ],
    "correctIndex": 3,
    "explanation": "React re-rend les consommateurs lorsque la valeur du Provider change d'identité selon Object.is. Des valeurs stables ou des objets mémoïsés aident à éviter les mises à jour inutiles.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le mieux le fait de remonter l'état ?",
    "options": [
      "Déplacer l'état partagé vers un ancêtre commun et le passer vers le bas comme props",
      "Déplacer tout l'état dans une seule ref globale",
      "Remplacer l'état par le contexte dans chaque composant",
      "Rendre deux copies de l'état et les synchroniser avec des effets"
    ],
    "correctIndex": 0,
    "explanation": "Remonter l'état crée une copie faisant autorité de l'état partagé dans un parent. Les enfants reçoivent la valeur et les callbacks via les props.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Quel input est non contrôlé ?",
    "options": [
      "Un input dont la valeur provient de l'état et change via onChange",
      "Un input dont la valeur checked provient de l'état",
      "Un input avec defaultValue lu depuis une ref à l'envoi",
      "Un input avec une prop value et aucun handler onChange"
    ],
    "correctIndex": 2,
    "explanation": "Un input non contrôlé stocke sa valeur dans le DOM et peut être lu avec une ref. defaultValue fournit la valeur DOM initiale sans faire de React le propriétaire de chaque frappe.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Quelle mise à jour d'état d'objet préserve les champs intacts avec une syntaxe immuable ?",
    "options": [
      "state.user.name = next; setState(state)",
      "setState({ ...state, user: { ...state.user, name: next } })",
      "Object.assign(state.user, { name: next }); setState(state)",
      "setState(state.user)"
    ],
    "correctIndex": 1,
    "explanation": "Chaque niveau d'objet modifié devrait être copié. La mise à jour crée un nouvel objet de niveau supérieur et un nouvel objet user imbriqué tout en laissant les autres champs intacts.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Quels arguments une fonction de comparaison personnalisée pour React.memo reçoit-elle ?",
    "options": [
      "Les nœuds DOM précédent et suivant",
      "Les valeurs de contexte précédente et suivante",
      "Les types d'éléments précédent et suivant",
      "Les objets props précédent et suivant"
    ],
    "correctIndex": 3,
    "explanation": "Un comparateur React.memo reçoit les anciennes props et les nouvelles props et renvoie true lorsqu'elles sont équivalentes. Renvoyer true permet à React d'ignorer le rendu de ce composant.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Pourquoi les effets ne s'exécutent-ils pas pendant renderToString ?",
    "options": [
      "Les effets sont réservés au client et exigent un environnement navigateur validé",
      "Les effets sont convertis en commentaires HTML statiques",
      "Les effets ne s'exécutent que dans les composants de classe",
      "Les effets sont ignorés uniquement lorsque le composant n'a aucune prop"
    ],
    "correctIndex": 0,
    "explanation": "Le rendu côté serveur produit du balisage sans valider dans un DOM navigateur. Les effets sont délibérément réservés au client, donc la sortie serveur ne doit pas en dépendre.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Quel avertissement de test signifie habituellement qu'une mise à jour React a eu lieu hors de act ?",
    "options": [
      "Un avertissement concernant des clés de liste manquantes",
      "Un avertissement concernant des méthodes du cycle de vie dépréciées",
      "Un avertissement d'une mise à jour non enveloppée dans act",
      "Un avertissement concernant des propriétés CSS invalides"
    ],
    "correctIndex": 2,
    "explanation": "React avertit lorsqu'une mise à jour se produit hors de act dans un environnement de test. Envelopper les rendus et les interactions dans act permet à React de vider le travail avant les assertions.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quelle affirmation sur la stabilité des clés est la plus exacte ?",
    "options": [
      "Les clés ne comptent que pour les Server Components",
      "Les clés devraient être stables, uniques parmi les frères, et dérivées de l'identité des données",
      "Les clés doivent être régénérées à chaque rendu",
      "Les clés doivent toujours être des chaînes aléatoires"
    ],
    "correctIndex": 1,
    "explanation": "Les clés indiquent à React quel élément est quel élément entre les rendus. Des ids stables basés sur les données parmi les frères permettent à React de réconcilier et de préserver correctement l'état.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\nPendant que le module est en attente, quel texte est affiché ?",
    "options": [
      "Rien",
      "Un repli de frontière d'erreur",
      "loading",
      "La sortie précédente de Panel"
    ],
    "correctIndex": 2,
    "explanation": "React.lazy suspend jusqu'à ce que l'import dynamique se résolve. La frontière Suspense la plus proche affiche son fallback, qui est le texte loading.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Widget\"));\nSi Widget.js n'a que export function Widget() {}, que se passe-t-il lorsque Lazy se rend ?\n```",
    "options": [
      "Cela fonctionne car lazy accepte les exports nommés",
      "React enveloppe automatiquement l'export nommé",
      "React traite le module comme un Server Component",
      "Une erreur se produit car un export de composant par défaut est requis"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy lit l'export par défaut du module résolu. Un module n'ayant qu'un export nommé ne satisfait pas cette exigence.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "```\nconst C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\n```\n\nQue se passe-t-il pour les consommateurs lorsque le bouton est cliqué ?",
    "options": [
      "Ils ne se re-rendent jamais",
      "Ils se re-rendent car l'objet valeur du Provider est nouveau",
      "Ils se re-rendent uniquement s'ils utilisent n directement",
      "Ils lèvent une erreur de contexte"
    ],
    "correctIndex": 1,
    "explanation": "Le littéral d'objet crée une valeur Provider fraîche à chaque rendu. Son identité change selon Object.is, donc React re-rend les consommateurs de C.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\n```\n\nQuel texte est rendu ?",
    "options": [
      "guest",
      "null",
      "undefined",
      "C"
    ],
    "correctIndex": 0,
    "explanation": "Aucun Provider ne correspond dans cet arbre, donc useContext renvoie la valeur par défaut donnée à createContext. Cette valeur par défaut vaut guest.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "```\nfunction App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\n```\n\nAprès deux clics, qu'est-ce qui est journalisé et montré ?",
    "options": [
      "Journalise 1 puis 2 et le bouton affiche toujours 0",
      "Journalise 1 puis 2 et le bouton affiche 2",
      "Ne journalise rien et le bouton affiche 0",
      "Une erreur car les refs ne peuvent pas changer"
    ],
    "correctIndex": 0,
    "explanation": "La mutation de ref ne planifie pas de rendu. La console voit les valeurs mises à jour, pendant que le bouton continue d'afficher la valeur capturée au dernier rendu.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "```\nfunction App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\n```\n\nQu'est-ce que le montage initial journalise ?",
    "options": [
      "Rien",
      "attached",
      "detached",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "React appelle une ref callback avec le nœud DOM lorsqu'il est attaché. Il appelle la fonction avec null lorsque le nœud est détaché.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "```\nfunction Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\n```\n\nAprès un clic, qu'est-ce qui est affiché ?",
    "options": [
      "Bouton 1 et total 1",
      "Bouton 1 et total 2",
      "Bouton 2 et total 2",
      "Bouton 2 et total 1"
    ],
    "correctIndex": 2,
    "explanation": "L'état vit dans Parent et est passé vers le bas comme props. Le clic met à jour cet état partagé, donc le libellé du bouton et le libellé total deviennent tous deux 2.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\n```\n\nAprès que l'utilisateur tape z, qu'est-ce qui est vrai ?",
    "options": [
      "v reste vide et l'input reste vide",
      "v devient z et l'input affiche z",
      "L'input affiche z pendant que v reste vide",
      "React lève une erreur car value doit être un nombre"
    ],
    "correctIndex": 1,
    "explanation": "onChange écrit le texte tapé dans l'état. Le rendu suivant renvoie cet état comme prop value, gardant le champ et l'état synchronisés.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\n```\n\nAprès un clic, quel texte apparaît ?",
    "options": [
      "A",
      "Rien",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Le handler copie à la fois l'objet de niveau supérieur et l'objet user imbriqué. React voit une nouvelle valeur d'état et rend le nom mis à jour B.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
    {
    "id": 260,
    "type": "practical",
    "question": "```\nconst C = React.memo(function C({ user }) { console.log(\"child\"); return <p>{user.name}</p>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><C user={{ name: \"Ada\" }} /><button onClick={() => setN(n + 1)}>{n}</button></>;\n}\n```\n\nAprès un clic sur le bouton, \"child\" est-il journalisé à nouveau ?",
    "options": [
      "Non, parce que la chaîne name est égale, donc memo saute le rendu",
      "Oui, parce que l'objet inline est une nouvelle référence à chaque rendu, donc la comparaison superficielle échoue",
      "Oui, parce que memo ne fonctionne jamais avec des props objets",
      "Non, parce que le bouton est en dehors du composant mémoïsé"
    ],
    "correctIndex": 1,
    "explanation": "React.memo compare chaque prop avec Object.is, et l'objet inline { name: \"Ada\" } est une nouvelle référence à chaque rendu. La comparaison superficielle échoue donc malgré un contenu identique, et l'enfant est journalisé à nouveau.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
    {
    "id": 261,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [tick, setTick] = React.useState(0);\n  const a = React.useMemo(() => { console.log(\"a\"); return 1; }, [1]);\n  const b = React.useMemo(() => { console.log(\"b\"); return 2; }, [{ v: 1 }]);\n  return <button onClick={() => setTick(tick + 1)}>{tick + a + b}</button>;\n}\n```\n\nAprès deux clics, combien de fois \"a\" et \"b\" ont-ils été journalisés au total ?",
    "options": [
      "\"a\" une fois, \"b\" trois fois (rendu initial plus les deux clics)",
      "\"a\" trois fois, \"b\" une fois",
      "Les deux une fois chacun",
      "Les deux trois fois chacun"
    ],
    "correctIndex": 0,
    "explanation": "useMemo compare les dépendances avec Object.is. Le primitif 1 est égal à chaque rendu, donc la factory a ne s'exécute qu'une fois, tandis que l'objet inline { v: 1 } est une nouvelle référence à chaque rendu, donc la factory b se réexécute à chaque rendu.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\n```\n\nPendant la mise à jour en attente, qu'est-ce que le bouton peut afficher ?",
    "options": [
      "wait pendant que l'ancien état validé reste toujours affiché",
      "La nouvelle valeur immédiatement et jamais wait",
      "Une erreur car start ne peut pas envelopper setN",
      "Rien car les transitions masquent toute l'interface"
    ],
    "correctIndex": 0,
    "explanation": "isPending devient true tant que la transition n'a pas été validée. Le bouton peut afficher wait pendant que l'interface précédemment validée reste disponible.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\n```\n\nPourquoi ce motif d'input est-il déconseillé ?",
    "options": [
      "Les transitions ne peuvent jamais appeler setState",
      "La frappe devrait mettre à jour de manière urgente afin que la valeur affichée ne prenne pas de retard",
      "useTransition ne peut pas être utilisé avec des chaînes",
      "L'input devient en lecture seule"
    ],
    "correctIndex": 1,
    "explanation": "La valeur du champ devrait se mettre à jour de manière urgente en réponse à la frappe. Envelopper cette mise à jour dans une transition peut retarder le texte affiché et donner une impression de lenteur.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\n```\n\nQu'est-ce qui est vrai ?",
    "options": [
      "L'effet s'exécute après renderToString",
      "html est une chaîne HTML et l'effet ne s'exécute jamais",
      "html est un arbre d'éléments React",
      "Les gestionnaires d'événements sont inclus comme JavaScript inline"
    ],
    "correctIndex": 1,
    "explanation": "renderToString produit du HTML sur le serveur. Les effets sont réservés au client et ne s'exécutent pas pendant cet appel.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\n```\n\nQue peut-il se passer en développement ?",
    "options": [
      "React ignore tous les gestionnaires d'événements client",
      "React convertit la page en Server Component",
      "Une discordance d'hydratation est signalée car le texte client et serveur diffèrent",
      "React garantit une concordance silencieuse"
    ],
    "correctIndex": 2,
    "explanation": "Math.random produit des valeurs différentes pendant le rendu serveur et client. La discordance de texte est signalée pendant l'hydratation en développement.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "```\nasync function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\n```\n\nQuelle affirmation est vraie pour Page en tant que Server Component ?",
    "options": [
      "Il doit charger les données dans useEffect",
      "Il ne peut pas utiliser await avant de renvoyer du JSX",
      "Il doit appeler useState avant de récupérer",
      "Il peut attendre des données sur le serveur et ne peut pas utiliser useState"
    ],
    "correctIndex": 3,
    "explanation": "Les Server Components peuvent être async et attendre directement des données serveur. Ils ne peuvent pas utiliser de Hooks interactifs tels que useState.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "```\n'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```\n\nQue permet la directive ?",
    "options": [
      "Elle marque ce module comme une frontière de Client Component pouvant utiliser état et handlers",
      "Elle force le composant à se rendre uniquement sur le serveur",
      "Elle désactive tous les gestionnaires d'événements dans le composant",
      "Elle transforme useState en ref"
    ],
    "correctIndex": 0,
    "explanation": "La directive use client marque le module pour le bundle client. Cela permet l'état interactif et les gestionnaires d'événements à l'intérieur de ce composant.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "state"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "```\nimport { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\n```\n\nQue fournit cette API ?",
    "options": [
      "Une racine client qui hydrate le balisage existant",
      "Un rendu serveur en streaming pouvant envoyer le HTML progressivement",
      "Une fabrique de composants mémoïsés",
      "Un portail vers la réponse serveur"
    ],
    "correctIndex": 1,
    "explanation": "renderToPipeableStream diffuse le HTML rendu sur le serveur vers une réponse Node. Il permet d'envoyer le contenu progressivement au lieu d'attendre une seule chaîne.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "rendering"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\nDans le Profiler de React DevTools, qu'est-ce qui peut être observé après avoir cliqué sur le bouton ?",
    "options": [
      "Uniquement la source map du build",
      "Uniquement les requêtes réseau faites par l'app",
      "Un commit enregistré avec la durée de rendu de l'arbre de composants",
      "La taille finale du bundle de l'app"
    ],
    "correctIndex": 2,
    "explanation": "Le Profiler enregistre les commits et les durées de rendu. Après le clic, vous pouvez inspecter le commit provoqué par la mise à jour d'état.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nact(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\n```\n\nPourquoi act est-il utilisé avant l'assertion ?",
    "options": [
      "Pour désactiver les avertissements d'hydratation",
      "Pour vider le rendu React et les effets avant l'assertion",
      "Pour mémoïser le composant App",
      "Pour créer une racine de portail"
    ],
    "correctIndex": 1,
    "explanation": "act vide le travail React planifié, y compris les effets, avant que le test continue. L'assertion observe alors l'interface validée.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\n```\n\nSi Child suspend, quel fallback est le plus proche ?",
    "options": [
      "outer",
      "inner",
      "Les deux en même temps",
      "Aucun jusqu'à ce qu'une erreur se produise"
    ],
    "correctIndex": 1,
    "explanation": "Suspense utilise la frontière la plus proche au-dessus du composant qui suspend. La frontière interne est la plus proche, donc elle affiche inner.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\n```\n\nQu'est-ce qui déclenche l'import dynamique ci-dessus ?",
    "options": [
      "L'évaluation du module lorsque Lazy est défini",
      "Uniquement l'étape de build",
      "Une requête serveur avant le démarrage de React",
      "Le premier rendu qui a besoin de Lazy"
    ],
    "correctIndex": 3,
    "explanation": "React.lazy n'appelle le chargeur que lorsque le composant lazy est rendu pour la première fois. L'import commence à ce moment-là et le composant suspend pendant l'attente.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "```\nfunction App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\n```\n\nQue se passe-t-il au clic ?",
    "options": [
      "Rien car les refs ne peuvent pas contenir de nœuds DOM",
      "L'input reçoit le focus via le nœud DOM stocké dans la ref",
      "Le composant se démonte",
      "React lève une erreur car focus n'est pas une méthode DOM"
    ],
    "correctIndex": 1,
    "explanation": "React assigne le nœud DOM de l'input à inputRef.current lorsqu'il se monte. Le handler de clic appelle focus sur ce nœud.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useRef"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "```\nfunction App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\n```\n\nSi show passe de true à false, qu'est-ce qui est journalisé pendant le commit ?",
    "options": [
      "Rien",
      "off",
      "on",
      "on puis off"
    ],
    "correctIndex": 1,
    "explanation": "React appelle la ref callback avec le nœud au montage, puis avec null lorsque l'élément est retiré. Le détachement journalise off.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\n```\n\nAprès avoir tapé a dans l'input, que reçoit Mirror ?",
    "options": [
      "Une chaîne vide",
      "a",
      "Un objet événement",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le parent possède l'état text et le passe aux deux enfants. Le changement de l'input met à jour cet état, donc Mirror reçoit la chaîne a.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```\n\nAprès que l'utilisateur coche la case, qu'est-ce qui est vrai ?",
    "options": [
      "on reste false car checked est fixe",
      "Le DOM change mais l'état React est inchangé",
      "on devient true et la case reste cochée",
      "React lève une erreur car les cases à cocher ne peuvent pas être contrôlées"
    ],
    "correctIndex": 2,
    "explanation": "Le handler de changement copie e.target.checked dans l'état. Le rendu suivant renvoie true via checked, gardant la case à cocher contrôlée.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\n```\n\nAprès un clic, quel texte apparaît ?",
    "options": [
      "b",
      "a,b",
      "Rien",
      "a"
    ],
    "correctIndex": 0,
    "explanation": "filter renvoie un nouveau tableau sans la valeur retirée. Le bouton se re-rend avec la balise restante b.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "```\nconst Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\n```\n\nAprès le changement de n, row est-il journalisé à nouveau ?",
    "options": [
      "Oui, car onClick est une nouvelle fonction à chaque rendu",
      "Non, car React.memo ignore les props fonction",
      "Non, car le texte du bouton est inchangé",
      "Oui, uniquement dans les builds de production"
    ],
    "correctIndex": 0,
    "explanation": "Chaque rendu du parent crée une nouvelle fonction fléchée inline, donc l'enfant mémoïsé voit une prop modifiée. Il se rend à nouveau et journalise row.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "memoization",
      "useCallback"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\n```\n\nAprès un clic, qu'est-ce qui est affiché et que devient read ?",
    "options": [
      "0 et read a conservé la même identité",
      "0 et read devient undefined",
      "1 et read est une nouvelle fonction capturant 1",
      "1 et read a conservé l'identité du premier rendu"
    ],
    "correctIndex": 2,
    "explanation": "Comme n est une dépendance, changer n crée un nouveau callback. La nouvelle fonction se ferme sur la valeur mise à jour 1.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "```\nasync function Page() {\n  return <ClientButton label=\"save\" />;\n}\n```\n\nSi ClientButton est un Client Component, qu'est-ce qui doit être vrai ?",
    "options": [
      "Page doit aussi utiliser useState",
      "Le module ClientButton doit être marqué comme code client et peut utiliser des handlers",
      "ClientButton ne peut pas recevoir de props chaîne",
      "Page doit appeler hydrateRoot elle-même"
    ],
    "correctIndex": 1,
    "explanation": "Un composant utilisant l'interactivité client doit se trouver dans le graphe client, communément marqué avec une directive use client. Il peut toujours recevoir des props sérialisables d'un Server Component.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "components"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "```\nimport { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\n```\n\nPourquoi useId est-il utile ici ?",
    "options": [
      "Il rend le texte du label plus court",
      "Il remplace l'attribut htmlFor",
      "Il empêche le champ de s'hydrater",
      "Il génère un id pouvant correspondre côté client pendant l'hydratation"
    ],
    "correctIndex": 3,
    "explanation": "useId produit des ids stables pour les attributs d'accessibilité entre les rendus serveur et client. Cela évite des valeurs htmlFor discordantes pendant l'hydratation.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "ssr"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "```\nhydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\n```\n\nQu'ajoute hydrateRoot au balisage existant ?",
    "options": [
      "Les gestionnaires d'événements React et l'état des composants sans reconstruire le DOM",
      "Un tout nouveau document HTML",
      "Un portail vers le serveur",
      "Un bundle au moment du build"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot attache React au HTML serveur existant afin que les handlers et l'état deviennent actifs. Il ne remplace pas tout le DOM lorsque le balisage correspond.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "```\nawait act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\n```\n\nPourquoi act async est-il utilisé ?",
    "options": [
      "Pour empêcher toute mise à jour d'état",
      "Pour rendre du HTML sur le serveur",
      "Pour attendre le travail React déclenché par une mise à jour asynchrone avant l'assertion",
      "Pour créer une nouvelle racine React"
    ],
    "correctIndex": 2,
    "explanation": "act async attend que le travail React planifié par des mises à jour basées sur des promesses se stabilise. L'assertion s'exécute ensuite après que l'interface validée est disponible.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "state"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\n```\n\nPourquoi garder setQ hors de la transition ?",
    "options": [
      "Les mises à jour d'état dans les handlers sont ignorées",
      "Les transitions n'acceptent que l'état numérique",
      "L'input doit être non contrôlé",
      "La valeur tapée devrait se mettre à jour de manière urgente pendant que le travail sur la liste peut être interrompu"
    ],
    "correctIndex": 3,
    "explanation": "La frappe a besoin d'une mise à jour urgente pour que l'input réponde immédiatement. La liste dérivée coûteuse peut être non urgente et interrompue par une saisie plus récente.",
    "docUrl": "https://react.dev/reference/react/startTransition",
    "topics": [
      "concurrent-react",
      "controlled-components"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\n```\n\nPendant que busy est affiché, quel contenu de page peut encore être validé ?",
    "options": [
      "Uniquement la page 2",
      "L'ancienne interface de la page 1",
      "Une page vierge",
      "Aucune interface du tout"
    ],
    "correctIndex": 1,
    "explanation": "Une transition garde l'interface précédemment validée visible pendant que le nouvel état est préparé. L'ancien contenu de la page 1 peut rester jusqu'à ce que la page 2 soit validée.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "concurrent-react",
      "useTransition"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "```\nfunction Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\n```\n\nQue React DevTools peut-il montrer pour Card ?",
    "options": [
      "Ses props, son état actuel et ses hooks",
      "Uniquement la chaîne HTML finale",
      "Uniquement la charge utile réseau de l'app",
      "Uniquement la cascade CSS"
    ],
    "correctIndex": 0,
    "explanation": "React DevTools liste les composants et permet d'inspecter props, état et valeurs des hooks. Sélectionner Card montrerait title et l'état open actuel.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "state"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <h1>v1</h1>;\n}\n```\n\nVous modifiez le texte renvoyé en v2 pendant que le serveur de développement Vite tourne.\nQue se passe-t-il habituellement ?",
    "options": [
      "Le navigateur doit être redémarré manuellement",
      "Tout le système d'exploitation se recharge",
      "Fast Refresh met à jour le composant sans rechargement complet de la page",
      "La modification est ignorée jusqu'à un build de production"
    ],
    "correctIndex": 2,
    "explanation": "Vite HMR avec React Fast Refresh applique les modifications de composants en place pendant le développement. L'état du composant est souvent préservé lors de telles mises à jour.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "rendering"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Lorsque Vite compile cette application pour la production, qu'est-ce qui est produit ?",
    "options": [
      "Uniquement une description JSON du composant",
      "Une seule charge utile de composant serveur",
      "Une nouvelle instance de navigateur",
      "Des assets statiques optimisés pouvant être déployés"
    ],
    "correctIndex": 3,
    "explanation": "Un build de production Vite compile et regroupe l'app en assets statiques optimisés. Ces fichiers peuvent être servis par un hôte statique.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "```\nfunction Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\n```\n\nEn cliquant sur hi, parent est-il journalisé ?",
    "options": [
      "Non, car le nœud DOM p est hors du div",
      "Non, car les portails arrêtent tous les événements",
      "Oui, car les événements remontent dans l'arbre React",
      "Uniquement après un rechargement complet de la page"
    ],
    "correctIndex": 2,
    "explanation": "L'élément p est placé dans document.body, mais Modal reste un enfant du div dans l'arbre React. Les clics remontent dans cette hiérarchie React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
    {
    "id": 290,
    "type": "practical",
    "question": "```\nclass Boundary extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  reset = () => this.setState({ failed: false });\n  render() { return this.state.failed ? <button onClick={this.reset}>retry</button> : this.props.children; }\n}\nfunction Panel({ fail }) { if (fail) throw new Error(\"boom\"); return <p>ok</p>; }\nfunction App() {\n  const [fail, setFail] = React.useState(true);\n  return <><button onClick={() => setFail(false)}>fix</button><Boundary><Panel fail={fail} /></Boundary></>;\n}\n```\n\nAprès un clic sur \"fix\" puis sur \"retry\", que s'affiche-t-il ?",
    "options": [
      "Le fallback indéfiniment, jusqu'au rechargement de la page",
      "Panel à nouveau, parce que réinitialiser l'état de la frontière efface l'échec et que Panel se rend maintenant normalement",
      "Le fallback à nouveau, parce qu'une frontière qui a échoué une fois ne peut plus jamais rendre ses enfants",
      "Rien, parce que changer fail démonte la frontière"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError fait passer la frontière à son fallback. Cliquer sur retry efface cet état, donc React rend les enfants à nouveau ; comme fail est maintenant false, Panel rend \"ok\" au lieu de lever une erreur.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\nfunction Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\n```\n\nRendre Bad dans B montre quoi ?",
    "options": [
      "La sortie de l'enfant de toute façon",
      "fallback",
      "Une erreur non interceptée sans interface",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError met à jour l'état de la frontière après qu'un descendant lève une erreur pendant le rendu. La frontière rend ensuite son interface de repli.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "rendering"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "```\nfunction App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\n```\n\nEnveloppé dans StrictMode, combien de fois render journalise-t-il au montage initial en développement ?",
    "options": [
      "Zéro",
      "Une",
      "Deux",
      "Quatre"
    ],
    "correctIndex": 2,
    "explanation": "StrictMode invoque deux fois les fonctions de rendu en développement pour révéler les rendus impurs. La production n'effectue pas ce rendu supplémentaire.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\nfunction App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\n```\n\nEn développement StrictMode, qu'est-ce qui est journalisé au montage initial ?",
    "options": [
      "mount",
      "mount cleanup",
      "cleanup mount",
      "mount cleanup mount"
    ],
    "correctIndex": 3,
    "explanation": "StrictMode simule un démontage et un remontage en développement. La configuration de l'effet s'exécute, le nettoyage s'exécute, et la configuration s'exécute à nouveau.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\n```\n\nCombien de rendus le timeout provoque-t-il dans React 18 ?",
    "options": [
      "Un",
      "Deux",
      "Trois",
      "Zéro"
    ],
    "correctIndex": 0,
    "explanation": "Le regroupement automatique de React 18 couvre aussi les callbacks setTimeout. Les deux mises à jour sont traitées ensemble et la valeur finale est 2.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "useEffect"
    ]
  },
    {
    "id": 295,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const click = () => setTimeout(() => { setN(x => x + 1); setN(x => x + 1); }, 0);\n  return <button onClick={click}>{n}</button>;\n}\n```\n\nDans React 18 ou une version ultérieure, après l'exécution du timeout, quel nombre s'affiche et combien de rendus les deux mises à jour provoquent-elles ?",
    "options": [
      "1, parce que la deuxième mise à jour écrase la première",
      "2, mais le composant se rend deux fois, une fois par mise à jour",
      "2, après un seul rendu batché, parce que React 18+ batche aussi les mises à jour dans les timeouts",
      "0, jusqu'au prochain clic sur le bouton"
    ],
    "correctIndex": 2,
    "explanation": "Le batching automatique de React 18 s'applique dans les timeouts, les promises et les handlers natifs, pas seulement dans les handlers React. Les deux fonctions de mise à jour se composent en 2 et sont appliquées en un seul rendu batché.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "```\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\n```\n\nAu montage initial, Profile lit une promesse en attente. Qu'est-ce qui est rendu ?",
    "options": [
      "loading",
      "Un Profile vide",
      "L'ancienne interface de profil",
      "Un message d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "Au montage initial, il n'y a aucun contenu précédent à conserver, donc Suspense affiche son fallback pendant que Profile est suspendu.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "```\nconst Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\n```\n\nAprès la résolution de l'import, qu'est-ce que Suspense rend ?",
    "options": [
      "loading indéfiniment",
      "Le composant Chart importé",
      "Une nouvelle frontière d'erreur",
      "Rien jusqu'à un clic"
    ],
    "correctIndex": 1,
    "explanation": "Le chargeur lazy se résout en un module avec un export de composant par défaut. React rend alors ce composant et masque le fallback.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "```\nconst C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\n```\n\nQuels deux textes sont rendus ?",
    "options": [
      "light et dark",
      "dark et blue",
      "blue et blue",
      "light et blue"
    ],
    "correctIndex": 1,
    "explanation": "Chaque appel useContext lit le Provider correspondant le plus proche au-dessus de lui. Le premier Child voit dark et le Child imbriqué voit blue.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "```\nfunction Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\n```\n\nSi les ids sont réordonnés, que devient l'état de chaque Item ?",
    "options": [
      "Tout l'état est perdu",
      "L'état se déplace uniquement vers la première position",
      "L'état suit l'indice du tableau",
      "L'état reste avec le même id car la clé est stable"
    ],
    "correctIndex": 3,
    "explanation": "Des clés stables permettent à React d'identifier la même instance de composant après réordonnancement. L'état de chaque Item reste avec son id plutôt qu'avec sa position.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "lists-and-keys"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "```\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\n```\n\nDans un test, qu'est-ce qui devrait envelopper le clic et stabiliser la transition ?",
    "options": [
      "Suspense",
      "createPortal",
      "act",
      "React.memo"
    ],
    "correctIndex": 2,
    "explanation": "act enveloppe les interactions afin que React vide les mises à jour d'état et les effets résultants avant les assertions. Utilisez sa forme async lorsque la transition se stabilise de manière asynchrone.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "concurrent-react"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un composant fonctionnel renvoie undefined au lieu de JSX, null ou un fragment ?",
    "options": [
      "Il affiche le mot visible undefined",
      "React lève une erreur, car un composant doit renvoyer un nœud React valide, comme un élément, une chaîne, un tableau, un fragment ou null",
      "Il rend un nœud texte vide et conserve l'interface utilisateur précédente",
      "Il renvoie la dernière sortie correctement rendue"
    ],
    "correctIndex": 1,
    "explanation": "Un composant peut renvoyer null pour ne rien afficher, mais undefined n'est pas une valeur de retour valide : React lève donc une erreur au lieu de le traiter comme un contenu vide.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "rendering"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Comment écrire un commentaire dans les enfants JSX ?",
    "options": [
      "Préfixer la ligne par // dans le balisage JSX",
      "Utiliser des commentaires HTML directement entre les balises JSX",
      "Ajouter un commentaire CSS dans les attributs de la balise",
      "L'envelopper dans des accolades comme un commentaire d'expression JavaScript, par exemple {/* note */}"
    ],
    "correctIndex": 3,
    "explanation": "Les enfants JSX sont du balisage, pas du JavaScript pur : un commentaire JS doit donc être placé dans un conteneur d'expression entre accolades.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Quelle paire de noms d'attributs suit la convention camelCase de React plutôt que l'orthographe HTML ?",
    "options": [
      "class et for",
      "htmlFor et tabIndex",
      "onclick et onchange",
      "stroke-width et clip-path"
    ],
    "correctIndex": 1,
    "explanation": "React mappe les props JSX en camelCase comme htmlFor et tabIndex vers leurs attributs DOM. Les noms de gestionnaires en minuscules et les noms SVG avec traits d'union doivent à la place utiliser l'orthographe des props React.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Dans function Panel({ title = '' }) { ... }, quand la valeur par défaut de title est-elle utilisée ?",
    "options": [
      "Chaque fois que title est une valeur falsy, y compris null et ''",
      "À chaque rendu, en écrasant le title passé",
      "Uniquement lorsque la prop title est undefined",
      "Uniquement après la première mise à jour de l'état"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs par défaut dans la déstructuration s'appliquent lorsque la propriété vaut undefined. Passer null ou une chaîne vide conserve la valeur passée.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Un enfant reçoit un objet user via les props. Qu'est-ce qui est vrai si l'enfant mute directement user.name ?",
    "options": [
      "L'enfant ne doit pas muter les props ; le parent possède les données et doit créer un nouvel objet via une mise à jour de l'état",
      "Muter les props est la façon recommandée de mettre à jour le parent",
      "React re-rendra automatiquement le parent parce que l'objet a changé",
      "La mutation est sans danger car les props sont gelées en profondeur par React"
    ],
    "correctIndex": 0,
    "explanation": "Les props sont des entrées en lecture seule provenant du parent. Les muter rompt le contrat de flux de données et ne déclenche pas de façon fiable la mise à jour du parent nécessaire à un re-rendu.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "immutable-updates"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Pourquoi un gestionnaire d'événement peut-il parfois journaliser l'ancienne valeur après l'appel d'un setter d'état dans le même gestionnaire ?",
    "options": [
      "Les setters journalisent dans une console obsolète par conception",
      "Le gestionnaire capture l'instantané de l'état du rendu qui l'a créé",
      "Le gestionnaire d'événement s'exécute avant l'existence du composant",
      "Les setters d'état mettent à jour la variable locale de façon synchrone"
    ],
    "correctIndex": 1,
    "explanation": "Les variables d'état sont des instantanés propres à un rendu donné. Appeler un setter planifie le rendu suivant ; le gestionnaire en cours voit toujours la valeur qu'il a capturée.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "events"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Lorsqu'un setter est appelé avec une valeur égale au sens de Object.is à l'état actuel, que peut faire React ?",
    "options": [
      "Il peut renoncer à rendre les descendants après avoir décidé que l'état n'a pas changé",
      "Il plante toujours, car un état identique est invalide",
      "Il force un rechargement complet de la page pour appliquer la valeur",
      "Il convertit la valeur en chaîne avant de comparer"
    ],
    "correctIndex": 0,
    "explanation": "React utilise Object.is pour comparer l'état et peut renoncer au rendu lorsqu'il est inchangé, même s'il peut encore rendre le composant lui-même une fois avant de décider.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "rendering"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Depuis React 17, où sont attachés les écouteurs au niveau racine des événements synthétiques pour un arbre createRoot ?",
    "options": [
      "Sur document.body pour chaque application React de la page",
      "Au conteneur racine de cet arbre React",
      "Dans chaque nœud DOM individuel au moment du rendu",
      "Uniquement sur l'élément HTML le plus externe de toute la page"
    ],
    "correctIndex": 1,
    "explanation": "React attache les écouteurs d'événements synthétiques au conteneur racine passé à createRoot, ce qui explique l'intérêt des portails : leurs événements traversent toujours l'arbre React.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "portals"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Dans une hiérarchie de gestionnaires avec propagation, que décrivent event.target et event.currentTarget ?",
    "options": [
      "Les deux décrivent toujours l'élément qui possède le gestionnaire",
      "target est le propriétaire du gestionnaire ; currentTarget est l'enfant le plus profond",
      "currentTarget n'est disponible que sur les événements de formulaire",
      "target est le nœud d'origine ; currentTarget est l'élément dont le gestionnaire s'exécute"
    ],
    "correctIndex": 3,
    "explanation": "La cible est l'endroit où l'événement a pris naissance. Pendant la propagation, currentTarget change pour chaque élément dont le gestionnaire s'exécute actuellement.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Quelles valeurs enfants JSX n'affichent rien de visible ?",
    "options": [
      "0 et la chaîne vide",
      "NaN et la chaîne 'false'",
      "Les tableaux contenant null",
      "null, undefined, true et false"
    ],
    "correctIndex": 3,
    "explanation": "React ignore null, undefined et les booléens comme sortie rendue. Les nombres et les chaînes, y compris 0, sont rendus comme du texte.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Qu'est-ce qui est vrai au sujet de l'unicité des clés entre listes séparées ?",
    "options": [
      "Les clés doivent être uniques dans toute l'application",
      "Chaque clé doit être un identifiant de base de données numérique",
      "Les clés n'ont besoin d'être uniques qu'entre frères et sœurs dans la même liste",
      "Les clés doivent correspondre au texte de l'élément"
    ],
    "correctIndex": 2,
    "explanation": "La réconciliation compare les frères et sœurs : la même clé peut donc être réutilisée dans une autre liste ou un autre sous-arbre sans conflit.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Pourquoi le fragment abrégé <> ne peut-il pas recevoir une clé dans une liste mappée ?",
    "options": [
      "La forme abrégée n'accepte aucune prop : un élément mappé avec une clé nécessite donc <Fragment key={...}>",
      "Les fragments ne peuvent jamais être utilisés dans des listes",
      "Les clés n'appartiennent qu'aux éléments DOM, pas aux fragments",
      "La forme abrégée génère automatiquement une clé"
    ],
    "correctIndex": 0,
    "explanation": "Les fragments abrégés ne peuvent pas prendre d'attributs. Pour un fragment avec clé dans une liste, utilisez le composant Fragment explicite avec une prop key.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Un champ non contrôlé utilise defaultValue. Que se passe-t-il si le parent modifie ensuite la prop defaultValue ?",
    "options": [
      "Le champ se réinitialise toujours sur la nouvelle valeur par défaut à chaque rendu",
      "React lève une erreur car defaultValue est immuable",
      "Le champ devient automatiquement contrôlé",
      "La valeur affichée ne se met pas à jour après le montage, car le DOM possède le champ"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue ne sert qu'à initialiser le champ non contrôlé lors de son montage initial. Les modifications ultérieures sont ignorées afin de préserver la valeur modifiée par l'utilisateur dans le DOM.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "En quoi les éléments textarea et select de React diffèrent-ils de leurs formes HTML classiques ?",
    "options": [
      "Textarea exige toujours du texte entre ses balises",
      "Select marque les options à l'aide d'un attribut checked",
      "React utilise value avec onChange pour textarea, et value pour select au lieu d'options enfants marquées selected",
      "Les deux ignorent onChange et soumettent par défaut"
    ],
    "correctIndex": 2,
    "explanation": "React normalise ces éléments autour de props value contrôlées. Le texte initial d'un textarea provient de value, et la sélection d'un select provient de sa prop value.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Un composant Layout rend <main>{children}</main> afin que les appelants fournissent un contenu de page arbitraire. De quel motif s'agit-il ?",
    "options": [
      "L'héritage via une classe de base",
      "La composition par contenance",
      "La remontée de l'état dans Layout",
      "La mémoïsation du contenu de la page"
    ],
    "correctIndex": 1,
    "explanation": "La contenance est une forme de composition : Layout ne connaît pas le contenu à l'avance et expose un emplacement children que l'appelant doit remplir.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "composition",
      "children"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Pourquoi utiliser un fragment pour les lignes d'un tableau plutôt qu'un <div> englobant ?",
    "options": [
      "Les fragments créent un shadow DOM dans les tableaux",
      "Un div serait toujours supprimé par React",
      "Les fragments trient automatiquement les lignes du tableau",
      "Un div dans un tableau peut produire un HTML invalide, alors qu'un fragment n'ajoute aucun élément"
    ],
    "correctIndex": 3,
    "explanation": "React rend un vrai div là où il est écrit, ce qui peut briser la structure du tableau. Un fragment regroupe les cellules sans ajouter d'élément intermédiaire.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Pourquoi le code ne doit-il pas supposer que props.children est toujours un tableau ?",
    "options": [
      "Children est toujours normalisé en tableau par JSX",
      "Children ne peut contenir que des éléments composants",
      "Children est opaque : il peut être un nœud unique, une chaîne, un tableau ou un fragment",
      "Children est une NodeList du DOM"
    ],
    "correctIndex": 2,
    "explanation": "React transmet children sans garantir de type conteneur. Le code qui doit itérer doit utiliser les utilitaires React.Children au lieu de supposer un tableau.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Quelle affirmation catégorise correctement useState, useEffect, useContext, useRef, useMemo et useCallback ?",
    "options": [
      "useRef et useContext sont des API du navigateur, pas des Hooks",
      "Seuls useState et useEffect sont de vrais Hooks",
      "Ils sont tous créés par le runtime JSX",
      "Ce sont tous des Hooks intégrés fournis par React"
    ],
    "correctIndex": 3,
    "explanation": "Ce sont parmi les Hooks intégrés de React. Ils obéissent aux mêmes règles des Hooks que les Hooks personnalisés, même si chacun sert un objectif différent.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "useState"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Trois mises à jour fonctionnelles s'exécutent dans un seul gestionnaire : setN(n => n + 1) trois fois à partir de 0. Quel est le résultat ?",
    "options": [
      "1, parce que les trois lisent le même instantané 0",
      "3, parce que chaque updater reçoit le résultat mis en file par le précédent",
      "Une erreur, parce que les mises à jour fonctionnelles ne peuvent pas être mises en file",
      "Une valeur aléatoire entre 0 et 3"
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions updater sont mises en file et appliquées dans l'ordre lors du rendu suivant, chacune recevant le dernier état en file plutôt que l'instantané du rendu.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "L'état contient { name: 'Ada', age: 30 }. Appeler setUser({ name: 'Grace' }) remplace l'état par quoi ?",
    "options": [
      "{ name: 'Grace', age: 30 }, parce que les objets fusionnent automatiquement",
      "Uniquement { name: 'Grace' } ; age est abandonné car les setters remplacent au lieu de fusionner",
      "Une erreur, parce que les objets partiels sont interdits",
      "L'ancien objet avec name modifié sur place"
    ],
    "correctIndex": 1,
    "explanation": "Les setters de useState remplacent toute la valeur. Pour conserver les champs intacts, étaler l'objet précédent dans le nouvel objet.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "immutable-updates"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Un effet est déclaré comme useEffect(() => { sync(); }) sans tableau de dépendances. Quand s'exécute-t-il ?",
    "options": [
      "Uniquement au montage",
      "Uniquement lorsque les props changent",
      "Après chaque rendu validé",
      "Pendant le rendu, avant la validation dans le DOM"
    ],
    "correctIndex": 2,
    "explanation": "Sans tableau de dépendances, React exécute l'effet après chaque validation de rendu, et exécute tout nettoyage avant l'exécution suivante.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Dans le modèle mental de React, quel est le rôle principal d'un useEffect ?",
    "options": [
      "Calculer la sortie de rendu dérivée pendant le rendu",
      "Se synchroniser avec un système externe, comme un abonnement, un minuteur ou une API du DOM",
      "Remplacer les props comme un magasin global",
      "Ne s'exécuter que pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les effets connectent React à des systèmes extérieurs à sa sortie de rendu et doivent nettoyer ce qu'ils ont mis en place lorsque les dépendances changent ou que le composant est démonté.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "custom-hooks"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Qu'est-ce qui est vrai au sujet de l'objet renvoyé par useRef entre les re-rendus d'une même instance ?",
    "options": [
      "Un tout nouvel objet ref est créé à chaque rendu",
      "React renvoie la même identité d'objet ref pour cette instance",
      "La ref est recréée chaque fois que les props changent",
      "Les objets ref sont partagés entre différentes instances"
    ],
    "correctIndex": 1,
    "explanation": "useRef crée une boîte mutable stable par instance de composant. Son identité persiste, même si sa valeur actuelle est ignorée après l'argument du premier rendu.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "refs"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Écrire ref.current = 5 dans un gestionnaire de clic modifie la valeur stockée, mais ne fait pas, à lui seul, quoi ?",
    "options": [
      "Mettre à jour la boîte ref pour les lectures futures",
      "Exécuter les effets dont la dépendance est cette ref",
      "Persister la valeur dans un magasin global",
      "Planifier un re-rendu pour afficher la nouvelle valeur"
    ],
    "correctIndex": 3,
    "explanation": "Les refs sont des issues mutables, pas un état réactif. Lire ref.current pendant le rendu montre la dernière valeur écrite, mais l'écrire ne déclenche pas de rendu.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "useMemo(factory, [user]) réexécute sa factory lors d'un rendu ultérieur alors que user semble égal. Que s'est-il probablement passé ?",
    "options": [
      "La dépendance user est une nouvelle identité d'objet, donc la comparaison Object.is échoue",
      "React ignore les tableaux de dépendances pour les objets",
      "useMemo compare automatiquement les objets simples en profondeur",
      "La factory se réexécute toujours lorsque de l'état existe"
    ],
    "correctIndex": 0,
    "explanation": "Les dépendances sont comparées avec Object.is entrée par entrée. Un objet fraîchement créé n'est jamais égal au sens de Object.is à l'objet précédent : la valeur en cache est donc recalculée.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "La factory de useMemo s'exécute-t-elle dès le tout premier rendu d'un composant ?",
    "options": [
      "Non. Elle ne s'exécute qu'après le premier changement de dépendances",
      "Oui. Elle calcule la valeur pour ce rendu et peut la mettre en cache pour les rendus ultérieurs",
      "Uniquement dans le Strict Mode en développement",
      "Uniquement lorsque le composant se re-rend"
    ],
    "correctIndex": 1,
    "explanation": "useMemo calcule pendant le premier rendu comme toute autre logique de Hook. La mise en cache n'aide que les rendus ultérieurs dont les dépendances sont inchangées.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "rendering"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Un parent passe le résultat d'un useCallback à un enfant mémoïsé avec des dépendances inchangées. Quelle condition supplémentaire est encore requise pour que l'enfant saute le rendu ?",
    "options": [
      "L'enfant doit être enveloppé dans React.memo (ou renoncer au rendu autrement) et ses autres props doivent rester égales",
      "useCallback seul empêche tous les descendants de se rendre",
      "Le parent doit aussi être mémoïsé",
      "Le callback ne doit prendre aucun argument"
    ],
    "correctIndex": 0,
    "explanation": "useCallback ne stabilise que l'identité de la fonction. Un enfant non mémoïsé se re-rendra toujours lorsque son parent le fait, ce qui gaspille la prop stable.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "const read = useCallback(() => count, []) est créé lorsque count vaut 10. Après que count devient 20, que renvoie read() ?",
    "options": [
      "10, parce que le callback sans dépendances capture pour toujours le count du premier rendu",
      "20, parce que les fermetures voient toujours le dernier état",
      "Une erreur, parce qu'un tableau de dépendances vide est invalide",
      "La valeur actuelle de la prop du parent"
    ],
    "correctIndex": 0,
    "explanation": "Un tableau de dépendances vide signifie que le callback est créé une fois et conserve les variables capturées au premier rendu, ce qui produit une fermeture obsolète s'il lit un état qui change.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "useState"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Qu'est-ce qui est vrai au sujet de la fonction dispatch renvoyée par useReducer ?",
    "options": [
      "Son identité est stable entre les re-rendus pour cette instance de Hook",
      "Elle change d'identité chaque fois que le type d'action change",
      "Un nouveau dispatch est créé pour chaque charge utile d'action",
      "Elle n'est stable que dans les composants classes"
    ],
    "correctIndex": 0,
    "explanation": "React garantit une identité stable pour dispatch : on peut donc l'omettre des tableaux de dépendances et le passer vers le bas sans briser la mémoïsation.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "hooks"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Que doit faire un reducer passé à useReducer lorsqu'il reçoit une action ?",
    "options": [
      "Muter l'état précédent et le renvoyer",
      "Effectuer des requêtes réseau pendant la réduction",
      "Calculer purement et renvoyer l'état suivant sans effets de bord",
      "Appeler le setter du composant pour stocker les résultats"
    ],
    "correctIndex": 2,
    "explanation": "Les reducers doivent être purs : même état et même action en entrée, même état suivant en sortie. Les effets de bord comme les appels réseau ou les minuteurs appartiennent aux effets ou aux gestionnaires d'événement.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Quand la valeur par défaut de createContext(value) est-elle utilisée par useContext ?",
    "options": [
      "Uniquement lorsqu'aucun Provider correspondant n'existe au-dessus du consommateur",
      "Chaque fois que le Provider le plus proche passe undefined",
      "Au premier rendu, même à l'intérieur d'un Provider",
      "Chaque fois qu'un consommateur se re-rend"
    ],
    "correctIndex": 0,
    "explanation": "L'argument par défaut est le repli pour un Provider absent. À l'intérieur d'un Provider, les consommateurs reçoivent la valeur du Provider à la place.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Deux composants appellent chacun useCounter(). Comment leurs états de compteur sont-ils liés ?",
    "options": [
      "Les deux composants partagent un seul compteur stocké dans le Hook",
      "Le deuxième appel écrase l'état du premier composant",
      "Chaque appel possède un état indépendant ; le Hook partage la logique, pas une seule instance d'état",
      "L'état n'est partagé que si les deux utilisent le même nom de variable"
    ],
    "correctIndex": 2,
    "explanation": "Un Hook personnalisé est une fonction appelée par instance de composant. Chaque appel exécute son propre useState : seule la logique réutilisable est partagée.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "useId renvoie une chaîne comme ':r0:'. Pourquoi cet identifiant peut-il être gênant comme sélecteur CSS brut ?",
    "options": [
      "Les identifiants HTML ne peuvent jamais contenir de ponctuation",
      "Les deux-points sont valides dans un identifiant HTML mais doivent être échappés dans un sélecteur CSS",
      "React interdit d'utiliser l'identifiant dans un sélecteur",
      "Les deux-points font changer l'identifiant à chaque rendu"
    ],
    "correctIndex": 1,
    "explanation": "Les identifiants générés sont uniques et stables lors de l'hydratation, mais des caractères comme ':' doivent être échappés lors de leur utilisation dans querySelector ou dans les sélecteurs de feuilles de style.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Qu'indique à l'interface utilisateur isPending === true renvoyé par useTransition ?",
    "options": [
      "Le composant est démonté et doit afficher une erreur",
      "Une mise à jour en transition est toujours en cours de traitement, l'interface précédente peut donc rester visible",
      "Toutes les mises à jour d'état sont définitivement bloquées",
      "L'application se rend côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le indicateur en attente signale qu'une transition non urgente n'a pas encore été validée. Les interfaces affichent souvent un discret indicateur d'occupation tout en gardant le contenu actuel à l'écran.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Quelle disposition des appels de Hooks respecte les règles des Hooks ?",
    "options": [
      "Après un retour anticipé dans un composant",
      "Dans les gestionnaires d'événement et les callbacks",
      "Dans des boucles ou des blocs conditionnels",
      "Inconditionnellement au niveau supérieur d'un composant ou d'un Hook personnalisé"
    ],
    "correctIndex": 3,
    "explanation": "Les Hooks doivent s'exécuter dans le même ordre à chaque rendu. Les retours anticipés, les conditions, les boucles et les fonctions imbriquées peuvent changer cet ordre.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "hooks"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Quelle pureté est attendue d'une fonction de rendu dans React ?",
    "options": [
      "Elle peut muter librement les props et l'état existant",
      "Elle doit démarrer des requêtes réseau pendant le rendu",
      "À props et état identiques, elle renvoie les mêmes éléments sans effets de bord ni mutation des données existantes",
      "Elle doit renvoyer directement un nœud du DOM"
    ],
    "correctIndex": 2,
    "explanation": "Le rendu doit être un calcul pur de l'interface utilisateur. React peut rendre, abandonner ou répéter un travail : les effets de bord et les mutations pendant le rendu causent donc des bogues.",
    "docUrl": "https://react.dev/learn/render-and-commit",
    "topics": [
      "rendering",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Un div à une position donnée est remplacé par un span avec les mêmes enfants et la même clé. Que devient l'état des descendants ?",
    "options": [
      "L'ancien sous-arbre est démonté et l'état est perdu, car le type d'élément a changé",
      "L'état des descendants est préservé car la position est inchangée",
      "React fusionne automatiquement les états du div et du span",
      "Seule la balise DOM change sur place"
    ],
    "correctIndex": 0,
    "explanation": "La réconciliation associe par position et par type. Changer le type abandonne l'ancien sous-arbre fiber, y compris son état, et monte un nouveau sous-arbre.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Qu'est-ce que l'architecture Fiber de React permet pendant un grand rendu ?",
    "options": [
      "Le rendu bloque toujours le thread principal jusqu'à la fin",
      "Les fibers stockent des données dans une base de données",
      "Seuls les composants classes utilisent Fiber",
      "Le travail peut être mis en pause, cédé, repris ou abandonné au profit d'une mise à jour de priorité supérieure"
    ],
    "correctIndex": 3,
    "explanation": "Fiber découpe le rendu en unités de travail interrompables avec des priorités, ce qui permet à React de garder la saisie réactive pendant le rendu de grands arbres.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Que fait flushSync de react-dom lorsqu'il est appelé dans un gestionnaire d'événement ?",
    "options": [
      "Il désactive les mises à jour d'état jusqu'au tick suivant",
      "Il convertit le composant en Server Component",
      "Il mémoïse le gestionnaire pour qu'il ne s'exécute qu'une fois",
      "Il force React à vider le travail en attente de façon synchrone avant de revenir"
    ],
    "correctIndex": 3,
    "explanation": "flushSync est une issue qui valide les mises à jour de façon synchrone. Elle sert à des cas comme mesurer le DOM après une mise à jour, mais peut nuire aux performances si elle est trop utilisée.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Comment la simulation d'effets réservée au développement du Strict Mode expose-t-elle les nettoyages manquants ?",
    "options": [
      "Elle exécute les effets une fois par seconde sans fin",
      "Elle désactive tous les effets en développement",
      "Elle monte, démonte et remonte les effets, afin qu'un nettoyage manquant produise un comportement dupliqué visible",
      "Elle convertit les composants fonctionnels en classes"
    ],
    "correctIndex": 2,
    "explanation": "Le Strict Mode double l'appel des effets en développement pour révéler les bogues où la configuration n'a pas de nettoyage correspondant, comme des abonnements fuites ou des minuteurs dupliqués.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "useEffect"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Un bouton rendu via createPortal dans un div avec onClick : le cliquer exécute quels gestionnaires ?",
    "options": [
      "Seuls les gestionnaires de document s'exécutent, car les portails quittent l'arbre",
      "Les gestionnaires des ancêtres React du portail s'exécutent, car les événements remontent dans l'arbre React",
      "Aucun gestionnaire ne s'exécute pour les enfants du portail",
      "Les gestionnaires des frères et sœurs du conteneur DOM s'exécutent à la place"
    ],
    "correctIndex": 1,
    "explanation": "Les portails sont rendus ailleurs dans le DOM mais restent dans l'arbre de composants React, et les événements synthétiques se propagent le long de cette hiérarchie React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Outre le rendu d'une interface de repli, à quoi sert couramment componentDidCatch dans une frontière d'erreurs ?",
    "options": [
      "Récupérer les données qui ont causé l'erreur",
      "Journaliser l'erreur et la pile de composants pour la télémétrie",
      "Réessayer automatiquement le rendu qui a échoué",
      "Définir l'état pendant le rendu"
    ],
    "correctIndex": 1,
    "explanation": "getDerivedStateFromError bascule vers l'interface de repli, tandis que componentDidCatch est l'endroit où signaler l'erreur et sa pile à la supervision.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Où placer une frontière Suspense pour garder une coquille de page visible pendant le chargement d'un panneau ?",
    "options": [
      "Autour de la racine entière de l'application dans tous les cas",
      "À l'intérieur du composant qui se suspend lui-même",
      "Autour du seul panneau qui se suspend, afin que la disposition environnante reste validée",
      "Uniquement dans une frontière d'erreurs de classe"
    ],
    "correctIndex": 2,
    "explanation": "Des frontières granulaires permettent aux parties non affectées de l'interface de rester interactives pendant que la frontière la plus proche affiche son repli pour le sous-arbre suspendu.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Quand le chunk séparé d'un composant React.lazy se télécharge-t-il normalement ?",
    "options": [
      "Lorsque le composant lazy est rendu pour la première fois (ou que son import est déclenché autrement), pas nécessairement au chargement initial du bundle",
      "Toujours pendant la requête HTML initiale",
      "Lorsque l'utilisateur survole un lien quelconque de la page",
      "Uniquement après un rechargement complet de la page"
    ],
    "correctIndex": 0,
    "explanation": "lazy enveloppe un import dynamique afin que les bundlers découpent le composant dans son propre chunk, récupéré lorsque le rendu en a besoin pour la première fois derrière Suspense.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Pourquoi séparer les valeurs qui changent fréquemment de celles qui changent rarement dans des contextes distincts ?",
    "options": [
      "Pour que React puisse ignorer complètement le rendu du Provider",
      "Pour que les consommateurs de la valeur rarement modifiée ne se re-rendent pas lorsque la fréquente change",
      "Parce qu'un contexte ne peut contenir qu'une seule valeur",
      "Parce que les valeurs de contexte sont stockées dans localStorage"
    ],
    "correctIndex": 1,
    "explanation": "Un changement du Provider re-rend ses consommateurs. Des contextes séparés réduisent l'ensemble des consommateurs affectés par chaque type de mise à jour.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Dans React 19, que peut renvoyer un callback ref pour définir un nettoyage au démontage ?",
    "options": [
      "Uniquement un indicateur booléen",
      "Un nouvel élément DOM",
      "Une fonction de nettoyage, que React appelle au lieu d'invoquer le callback avec null pour ce démontage",
      "Une Promise qui se résout au démontage"
    ],
    "correctIndex": 2,
    "explanation": "Les callback refs de React 19 peuvent renvoyer une fonction de nettoyage. React l'exécute lorsque l'élément est démonté ou que le callback change, comme alternative à la convention de l'appel avec null.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Lorsque l'état est remonté vers un parent, comment l'enfant le met-il à jour ?",
    "options": [
      "L'enfant assigne l'état du parent via une ref",
      "L'enfant émet par défaut un CustomEvent DOM",
      "Le parent passe une prop callback, et l'enfant l'appelle avec la nouvelle valeur",
      "L'enfant importe et mute la variable du parent"
    ],
    "correctIndex": 2,
    "explanation": "Remonter l'état signifie que le propriétaire commun conserve la valeur et la logique du setter, transmet la valeur vers le bas et un callback pour que l'enfant demande des changements.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Pourquoi React avertit-il pour <input value={x} /> sans onChange ni readOnly ?",
    "options": [
      "Parce que value doit toujours être un nombre",
      "Le champ est contrôlé mais n'a aucun moyen de changer : il se comporte donc en lecture seule",
      "Parce que les champs contrôlés ne peuvent pas avoir de valeurs initiales",
      "Parce que React exige defaultValue à la place"
    ],
    "correctIndex": 1,
    "explanation": "Associer value à onChange rend un champ modifiable. Sans gestionnaire de changement, React avertit, car la saisie de l'utilisateur ne peut pas mettre à jour la valeur contrôlée.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Quelle mise à jour renomme de façon immuable le deuxième élément d'un état tableau ?",
    "options": [
      "items[1].name = 'New'; setItems(items)",
      "setItems(items.push({ name: 'New' }))",
      "setItems(items.map((it, i) => i === 1 ? { ...it, name: 'New' } : it))",
      "Object.assign(items[1], { name: 'New' })"
    ],
    "correctIndex": 2,
    "explanation": "map construit un nouveau tableau et un nouvel objet seulement pour l'élément modifié, en laissant les autres références intactes pour la détection de changement de React.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Dans memo(Component, arePropsEqual), quand arePropsEqual renvoie-t-il true ?",
    "options": [
      "True signifie que les props diffèrent, donc React doit se re-rendre",
      "True force le démontage du composant",
      "True signifie que les props sont considérées égales, donc React peut sauter le re-rendu",
      "La valeur renvoyée sert de nouvelles props"
    ],
    "correctIndex": 2,
    "explanation": "La comparaison personnalisée répond à « sont-ils égaux ? ». Renvoyer true indique à React que la sortie précédente peut être réutilisée ; false déclenche un re-rendu.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Quel est l'attribut title du bouton rendu ?\n\n```\nfunction F() {\n  const base = { title: 'Save', disabled: true };\n  return <button {...base} title=\"Send\">Go</button>;\n}\n```",
    "options": [
      "Save, parce que les props étalées gagnent toujours",
      "Une erreur, parce que des props dupliquées sont illégales",
      "Send, parce que la prop title explicite après l'étalement écrase la valeur étalée",
      "undefined, parce que disabled supprime title"
    ],
    "correctIndex": 2,
    "explanation": "Les props ultérieures l'emportent sur les valeurs étalées plus tôt pour le même attribut : title=\"Send\" remplace donc le title étalé.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "jsx"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Que contient le span ?\n\n```\nfunction Tag({ label = 'New' }) {\n  return <span>{label}</span>;\n}\n<Tag label={null} />\n```",
    "options": [
      "New, parce que null déclenche la valeur par défaut",
      "Le texte null",
      "Rien de visible, parce que null est rendu comme vide",
      "Une erreur pour le passage de null"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs par défaut de la déstructuration ne s'appliquent qu'à undefined. null est transmis et rendu comme rien.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "conditional-rendering"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Quel style en ligne ce paragraphe reçoit-il ?\n\n```\n<p style={{ backgroundColor: 'navy', fontWeight: 700 }}>Hi</p>\n```",
    "options": [
      "Une classe CSS nommée backgroundColor",
      "Une erreur, parce que les nombres sont invalides dans les styles",
      "backgroundColor défini comme une propriété personnalisée littérale",
      "background-color navy et une graisse de police en gras"
    ],
    "correctIndex": 3,
    "explanation": "React convertit les clés de style camelCase en propriétés CSS et ajoute px lorsqu'une valeur numérique a besoin d'une unité, en jugeant fontWeight comme une propriété sans unité.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Quel texte apparaît dans le div ?\n\n```\nfunction F() {\n  const count = 3;\n  return <div>{count && <b>Ready</b>}</div>;\n}\n```",
    "options": [
      "Ready uniquement, parce que && rejette la valeur de gauche",
      "Rien, parce que count n'est pas un booléen",
      "3Ready, parce que 3 est truthy donc l'élément se rend après le nombre 3",
      "Une erreur, parce que les nombres ne peuvent pas être des enfants JSX"
    ],
    "correctIndex": 2,
    "explanation": "Une expression && s'évalue vers le côté droit seulement lorsque le côté gauche est truthy, et ici la valeur de gauche 3 est elle-même rendue comme enfant.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Quelle liste est rendue pour videos = [] ?\n\n```\nfunction Feed({ videos }) {\n  return videos.length ? <ul>{videos.map(v => <li key={v.id}>{v.title}</li>)}</ul> : <p>Empty</p>;\n}\n```",
    "options": [
      "Un <ul> vide sans repli",
      "<p>Empty</p>, parce que le ternaire prend la branche de repli",
      "Une erreur due à l'appel de map sur un tableau vide",
      "Le nombre 0"
    ],
    "correctIndex": 1,
    "explanation": "Le test de longueur est falsy pour un tableau vide : le ternaire rend donc le paragraphe Empty au lieu de la liste.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Quel texte cette liste rend-elle ?\n\n```\nfunction Names() {\n  return <ul>{['Ana','Bo','Cy'].filter(n => n.length > 2).map(n => <li key={n}>{n}</li>)}</ul>;\n}\n```",
    "options": [
      "Ana et Cy",
      "Ana, Bo et Cy",
      "Bo uniquement",
      "Cy uniquement"
    ],
    "correctIndex": 0,
    "explanation": "filter conserve les noms de plus de deux caractères, laissant Ana et Cy, que map rend ensuite comme éléments de liste.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "jsx"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce formulaire est soumis sans preventDefault ?\n\n```\nfunction F() {\n  return <form onSubmit={() => console.log('saved')}><button>Save</button></form>;\n}\n```",
    "options": [
      "Seul le log s'exécute ; React empêche toujours les valeurs par défaut",
      "Le formulaire est invalide et React bloque la soumission",
      "Le gestionnaire journalise saved et la soumission/navigation par défaut du navigateur se produit aussi",
      "Rien, parce que button n'a pas de type"
    ],
    "correctIndex": 2,
    "explanation": "React n'appelle pas preventDefault à votre place. Sans lui, le navigateur effectue sa soumission de formulaire par défaut, ce qui peut recharger la page.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "events"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Après que l'utilisateur coche la case initialement décochée, que devient checked ?\n\n```\nfunction Box() {\n  const [on, setOn] = useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\n```",
    "options": [
      "La chaîne 'on' de la case à cocher",
      "false, parce que les props checked ne changent jamais",
      "true, lu depuis e.target.checked",
      "undefined jusqu'à la soumission"
    ],
    "correctIndex": 2,
    "explanation": "Pour les cases à cocher, target.checked de l'événement de changement donne le nouveau booléen, qui met à jour la prop checked contrôlée.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Combien d'entrées Children.toArray renvoie-t-il pour ces enfants ?\n\n```\nimport { Children } from 'react';\nfunction Count(props) {\n  return <div>{Children.toArray(props.children).length}</div>;\n}\n<Count>{null}<i key=\"a\" />{false}</Count>\n```",
    "options": [
      "3, en comptant chaque emplacement",
      "2, en comptant null mais pas false",
      "1, parce que toArray omet les enfants null et booléens",
      "0, parce que les utilitaires Children rejettent null"
    ],
    "correctIndex": 2,
    "explanation": "Children.toArray normalise les enfants en tableau tout en supprimant les valeurs vides comme null et false.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "lists-and-keys"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "<Panel start={7} /> puis le parent se re-rend avec start={9}. Quelle valeur reste dans l'état ?\n\n```\nfunction Panel({ start }) {\n  const [value] = useState(start);\n  return <span>{value}</span>;\n}\n```",
    "options": [
      "9, parce que l'état suit la dernière prop",
      "7, parce que useState n'utilise son argument qu'au montage initial",
      "Une erreur, parce que les props ne peuvent pas initialiser l'état",
      "0, parce que useState ignore ses arguments"
    ],
    "correctIndex": 1,
    "explanation": "L'argument de valeur initiale n'est utilisé que lorsque l'instance du composant se monte. Les changements ultérieurs de props ne réinitialisent pas l'état existant.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "props"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "En partant de n = 5, que vaut n après le déclenchement du timeout ?\n\n```\nfunction C() {\n  const [n, setN] = useState(5);\n  const later = () => setTimeout(() => { setN(n + 1); setN(n + 1); }, 10);\n  return <button onClick={later}>{n}</button>;\n}\n```",
    "options": [
      "6, parce que les deux appels utilisent le n = 5 capturé",
      "7, parce que les mises à jour en file s'accumulent",
      "5, parce que les timeouts ne peuvent pas définir l'état",
      "Une erreur, parce que setState est indisponible dans les minuteurs"
    ],
    "correctIndex": 0,
    "explanation": "Le callback du timeout capture le n rendu : les deux mises à jour à valeur directe mettent donc en file 6. Des mises à jour fonctionnelles seraient nécessaires pour accumuler deux fois.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé au montage puis après un clic ?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => {\n    console.log('run ' + n);\n    return () => console.log('clean ' + n);\n  }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "run 0, run 1, clean 1",
      "clean 0, run 0, run 1",
      "run 0, clean 0, run 1",
      "run 0 uniquement jusqu'au démontage"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque n change, React exécute le nettoyage précédent (qui capture n = 0) avant de réexécuter l'effet avec n = 1.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Combien de fois cet effet journalise-t-il sur les deux premiers rendus validés dans une application sans StrictMode ?\n\n```\nfunction C() {\n  const [n, setN] = useState(0);\n  useEffect(() => console.log('commit'));\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\n```",
    "options": [
      "Deux fois, une fois après chaque validation",
      "Une fois, uniquement au montage",
      "Zéro fois pendant le développement",
      "Une fois par variable d'état"
    ],
    "correctIndex": 0,
    "explanation": "Sans tableau de dépendances, l'effet s'exécute après chaque rendu validé : le montage et la mise à jour par clic produisent donc chacun un log.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Un bouton stocke r.current = setInterval(tick, 1000) dans une ref et un nettoyage efface l'intervalle de r.current au démontage. Que se passe-t-il après le démontage ?",
    "options": [
      "Les ticks continuent car les refs survivent au démontage",
      "React efface automatiquement chaque intervalle jamais créé",
      "Aucun tick supplémentaire ne s'exécute, car le nettoyage efface l'identifiant d'intervalle enregistré",
      "Le composant se re-rend pour arrêter le minuteur"
    ],
    "correctIndex": 2,
    "explanation": "Conserver l'identifiant dans une ref permet au nettoyage de l'effet d'effacer exactement cet intervalle lorsque le composant est démonté.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "L'état parent tick change deux fois pendant que a reste à 4. À quelle fréquence compute s'exécute-t-il ?\n\n```\nfunction C({ a }) {\n  const [tick, setTick] = useState(0);\n  const v = useMemo(() => compute(a), [a]);\n  return <button onClick={() => setTick(t => t + 1)}>{v}:{tick}</button>;\n}\n```",
    "options": [
      "Trois fois, une fois par rendu",
      "Zéro fois tant que a ne change pas",
      "Deux fois, parce que tick a changé",
      "Une fois, au premier rendu"
    ],
    "correctIndex": 3,
    "explanation": "La dépendance a ne change jamais : useMemo renvoie donc la valeur en cache à travers les re-rendus déclenchés par le parent.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "state"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Un Row mémoïsé reçoit onGo créé en ligne à chaque rendu. Après que le parent incrémente un état sans rapport, que se passe-t-il ?",
    "options": [
      "Row se re-rend, car la fonction en ligne est une nouvelle identité de prop à chaque fois",
      "Row saute toujours le rendu car memo compare les corps de fonctions",
      "Row est démonté car les fonctions ne peuvent pas être des props",
      "React avertit et supprime la prop"
    ],
    "correctIndex": 0,
    "explanation": "La mémoïsation compare les références de props avec Object.is. Une fonction fléchée nouvellement créée annule l'effet de memo même si son comportement est identique.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Quel nombre s'affiche après l'envoi de { type: 'add', amount: 5 } depuis 20 ?\n\n```\nfunction r(s, a) { return a.type === 'add' ? s + a.amount : s; }\nfunction C() {\n  const [total, dispatch] = useReducer(r, 20);\n  return <button onClick={() => dispatch({ type: 'add', amount: 5 })}>{total}</button>;\n}\n```",
    "options": [
      "25",
      "5 uniquement",
      "20, parce que les charges utiles sont ignorées",
      "Une erreur, parce que les actions doivent être des chaînes"
    ],
    "correctIndex": 0,
    "explanation": "L'objet action atteint le reducer, qui ajoute sa charge utile amount à l'état actuel.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Un reducer renvoie le même état pour une action inconnue. Que montre l'interface après l'envoi de cette action inconnue ?",
    "options": [
      "0, parce que les actions inconnues réinitialisent l'état",
      "La même valeur qu'avant, parce que le reducer a renvoyé un état inchangé",
      "La chaîne du type d'action",
      "Une erreur levée par le reducer"
    ],
    "correctIndex": 1,
    "explanation": "Renvoyer l'état précédent signale qu'il n'y a aucun changement pour cette action : la valeur rendue reste donc la même.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Un compteur dans un Provider value={n} commence à 8. Après que le bouton du provider incrémente n à 9, que montre le consommateur ?",
    "options": [
      "9, lu avec useContext depuis le Provider le plus proche",
      "8 jusqu'à ce que le consommateur se remonte",
      "Une erreur, parce que les valeurs de Provider sont statiques",
      "Le texte de l'action qui l'a modifié"
    ],
    "correctIndex": 0,
    "explanation": "Le Provider publie la nouvelle valeur lors du re-rendu, et les consommateurs useContext situés en dessous lisent cette dernière valeur.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "useWindowWidth est appelé dans Header et Sidebar. Si la fenêtre est redimensionnée, combien d'abonnements de Hook indépendants se mettent à jour ?",
    "options": [
      "Une valeur partagée stockée dans le Hook",
      "Zéro, parce que les Hooks personnalisés ne peuvent pas s'abonner",
      "Deux appels séparés maintiennent chacun leur propre état et leur propre abonnement d'effet",
      "Seule la valeur du premier appelant se met à jour"
    ],
    "correctIndex": 2,
    "explanation": "Les Hooks personnalisés partagent du code, pas de l'état. Chaque composant qui appelle le Hook obtient son propre état et exécute ses propres effets.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Deux champs rendent chacun id = useId() et un input avec aria-describedby={`${id}-hint`}. Qu'est-ce qui est vrai des deux valeurs describedby ?",
    "options": [
      "Ce sont des chaînes vides identiques",
      "Les deux valent 'hint'",
      "Elles diffèrent, car chaque appel à useId génère un identifiant unique pour cette instance",
      "React lève une erreur car les identifiants ne peuvent pas être composés par template"
    ],
    "correctIndex": 2,
    "explanation": "useId génère un identifiant unique et stable par site d'appel et par instance : lui ajouter un suffixe garde donc les valeurs combinées distinctes.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Pendant que useTransition signale pending pour une mise à jour lente de liste, quel contenu le motif garde-t-il disponible à afficher ?",
    "options": [
      "Un écran blanc jusqu'à la fin de la transition",
      "Le contenu précédent de la liste, avec pending utilisé pour un indicateur d'occupation",
      "Le repli de la frontière d'erreurs",
      "Uniquement le texte booléen pending"
    ],
    "correctIndex": 1,
    "explanation": "Les transitions gardent l'interface actuelle validée pendant la préparation de la mise à jour non urgente : pending s'affiche donc généralement comme un indicateur discret par-dessus l'ancien contenu.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Ce composant est d'abord rendu avec user = null, puis user devient un objet. Que se passe-t-il ?\n\n```\nfunction Profile({ user }) {\n  if (!user) return <p>Guest</p>;\n  const [tab, setTab] = useState('posts');\n  return <p>{tab}</p>;\n}\n```",
    "options": [
      "Il rend Guest, puis posts proprement",
      "Il rend tab avant que user existe",
      "Rien, les retours anticipés désactivent les Hooks",
      "React signale un problème d'ordre des Hooks, car useState est sauté au premier rendu"
    ],
    "correctIndex": 3,
    "explanation": "Le retour anticipé signifie que le Hook n'est pas appelé à chaque rendu, ce qui viole les règles des Hooks et corrompt l'ordre des Hooks lorsque la branche bascule.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useState"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Un Counter avec la clé 'a' a été cliqué jusqu'à 2. Le parent change la clé en 'b'. Que montre le Counter remonté ?",
    "options": [
      "2, parce que les clés n'affectent que le style",
      "Une erreur, parce que les clés ne peuvent pas changer",
      "Le texte précédent jusqu'au clic suivant",
      "0, parce qu'une nouvelle clé crée une nouvelle instance de composant avec un état neuf"
    ],
    "correctIndex": 3,
    "explanation": "Changer la clé à la même position indique à React qu'il s'agit d'une instance différente : l'ancien état est abandonné et l'état initial est utilisé.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "useState"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "L'état vaut { count: 1 }. Le gestionnaire mute state.count à 9 et appelle setState(state) avec la même référence. Qu'est-ce qui s'affiche après la tentative de mise à jour ?",
    "options": [
      "9, parce que la mutation est détectée automatiquement",
      "Toujours 1 du dernier rendu validé, parce que React renonce au rendu avec la référence identique",
      "Une erreur, parce que les objets ne peuvent pas être un état",
      "9 uniquement après un rechargement forcé de la page"
    ],
    "correctIndex": 1,
    "explanation": "React compare le prochain état avec Object.is. Passer la même référence mutée semble inchangé : React peut donc renoncer au rendu et continuer d'afficher la sortie précédente.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "immutable-updates"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "L'état vaut { user: 'Ada', visits: 4 }. Après setS(s => ({ ...s, visits: s.visits + 1 })), que contient l'objet rendu ?",
    "options": [
      "{ user: 'Ada', visits: 4 }, parce que l'étalement copie des valeurs obsolètes",
      "{ user: 'Ada', visits: 5 } comme nouvel objet",
      "Uniquement { visits: 5 }",
      "La même référence d'objet avec visits muté"
    ],
    "correctIndex": 1,
    "explanation": "Étaler l'état précédent dans un nouvel objet préserve les champs intacts tout en remplaçant le champ visits.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "useState"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Le parent se re-rend avec le même n mais passe style={{ color: 'red' }} en ligne à un enfant memo à chaque rendu. Après un changement d'état du parent, l'enfant est-il rendu à nouveau ?",
    "options": [
      "Non, parce que memo compare les objets style en profondeur",
      "Non, parce que les props children sont ignorées par memo",
      "Oui, parce que l'objet style en ligne est une nouvelle référence de prop à chaque rendu",
      "Uniquement si n change aussi"
    ],
    "correctIndex": 2,
    "explanation": "memo utilise une comparaison superficielle des props avec Object.is. Un nouvel objet littéral en prop annule le renoncement au rendu même avec un contenu identique.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Un enfant memo reçoit <span>x</span> comme children recréés par son parent à chaque rendu. Le parent se re-rend deux fois. Que devient l'enfant memo ?",
    "options": [
      "Il ne se re-rend jamais parce qu'il est mémoïsé",
      "Il est démonté lorsque l'identité des children change",
      "React met automatiquement les éléments JSX en cache",
      "Il se re-rend, parce que children est un nouvel objet élément à chaque fois"
    ],
    "correctIndex": 3,
    "explanation": "Les éléments sont des objets ordinaires : des children recréés échouent donc au test d'égalité superficielle, sauf si l'élément lui-même est mémoïsé ou hissé.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Où ce contenu apparaît-il dans le DOM ?\n\n```\nfunction Tip() {\n  return createPortal(<p>tip</p>, document.getElementById('tip-root'));\n}\n<div id=\"app\"><Tip /></div>\n```",
    "options": [
      "Dans div#app comme son dernier enfant",
      "Directement sous <body> quel que soit la cible",
      "Dans l'élément avec l'id tip-root, en dehors du div#app",
      "Nulle part avant le démontage du portail"
    ],
    "correctIndex": 2,
    "explanation": "createPortal monte les enfants dans le conteneur DOM fourni tout en gardant le composant à sa position dans l'arbre React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "rendering"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "L'enfant ne lève une erreur que lorsque props.fail vaut true. Une frontière d'erreurs autour de lui a key={attempt}. Quand attempt passe de 1 à 2 alors que fail reste true, qu'est-ce qui s'affiche ?",
    "options": [
      "Le repli à nouveau, parce que la frontière remontée rend l'enfant qui lève toujours une erreur",
      "Le contenu de l'enfant, parce que changer la clé corrige les erreurs",
      "Une page blanche",
      "L'interface réussie précédente"
    ],
    "correctIndex": 0,
    "explanation": "Réinitialiser une frontière par sa clé la remonte, mais si l'enfant lève toujours une erreur, la frontière l'intercepte à nouveau et affiche le repli.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Un repli Suspense externe vaut 'outer', un repli interne vaut 'panel', et Panel se suspend. Quel texte s'affiche ?",
    "options": [
      "outer, parce que la frontière la plus haute gagne",
      "panel, depuis la frontière Suspense la plus proche autour de Panel",
      "Les deux textes empilés ensemble",
      "Un message de frontière d'erreurs"
    ],
    "correctIndex": 1,
    "explanation": "Un sous-arbre qui se suspend est intercepté par sa frontière Suspense la plus proche, laissant le contenu externe comme la disposition monté.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Panel.js n'a qu'un export nommé. Quelle définition lazy le charge correctement ?\n\n```\nconst LazyPanel = lazy(() => import('./Panel').then(m => ({ default: m.Panel })));\n```",
    "options": [
      "Elle échoue toujours parce que lazy a besoin d'un fichier nommé default",
      "Le module adapté se résout vers un export par défaut : LazyPanel rend donc Panel",
      "Elle rend undefined sans erreur",
      "Elle charge Panel deux fois par rendu"
    ],
    "correctIndex": 1,
    "explanation": "React.lazy attend que l'export par défaut du module chargé soit le composant. Mapper l'export nommé vers default satisfait ce contrat.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Trois Providers imbriqués pour un même contexte ont les valeurs 'base', 'middle' et 'leaf'. Que lit le consommateur le plus profond ?",
    "options": [
      "base, depuis le Provider le plus externe",
      "leaf, depuis le Provider ancêtre le plus proche",
      "middle, parce que les providers fusionnent les valeurs",
      "undefined, parce que l'imbrication est invalide"
    ],
    "correctIndex": 1,
    "explanation": "useContext lit le Provider correspondant le plus proche au-dessus du consommateur, ce qui masque les providers externes du même contexte.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Un callback ref enregistre son nœud dans une variable, et un bouton appelle ensuite savedNode.focus(). Quand cela fonctionne-t-il ?",
    "options": [
      "Pendant le premier rendu avant la validation",
      "Uniquement lorsque l'input est suspendu",
      "Jamais, les callback refs ne peuvent pas stocker de nœuds",
      "Après que la validation du montage a attaché l'input et invoqué le callback avec le nœud DOM"
    ],
    "correctIndex": 3,
    "explanation": "Les callback refs s'exécutent pendant la validation avec le nœud DOM : après le montage, le nœud enregistré peut donc recevoir le focus de façon impérative.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "events"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Le parent détient un état text et passe value plus onChange à un input ; un frère Preview reçoit le même texte. Après la saisie de 'hi', que montre Preview ?",
    "options": [
      "Un aperçu vide jusqu'à la soumission",
      "hi, parce que les deux enfants lisent le seul état remonté dans le parent",
      "Uniquement le caractère de la dernière frappe",
      "Une erreur, parce que des frères et sœurs ne peuvent pas partager des props"
    ],
    "correctIndex": 1,
    "explanation": "Remonter le texte vers le parent commun donne à l'input et à l'aperçu une seule source de vérité, mise à jour via la prop callback.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "controlled-components"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Un input a defaultValue 'first'. L'utilisateur saisit 'typed', puis le parent se re-rend avec defaultValue 'second'. Qu'est-ce qui s'affiche ?",
    "options": [
      "second, écrasé par la nouvelle valeur par défaut",
      "first, réinitialisé par React",
      "Rien, parce que contrôlé et non contrôlé sont en conflit",
      "typed, parce que les champs non contrôlés conservent la valeur possédée par le DOM après le montage"
    ],
    "correctIndex": 3,
    "explanation": "defaultValue n'initialise que le montage initial. Une fois monté, le champ DOM non contrôlé ignore les changements ultérieurs de defaultValue.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "forms"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Après un clic, quel texte apparaît ?\n\n```\nfunction C() {\n  const [colors, setColors] = useState(['red','blue','green']);\n  return <button onClick={() => setColors(colors.filter(c => c !== 'red'))}>{colors.join(',')}</button>;\n}\n```",
    "options": [
      "red,blue,green",
      "red,green",
      "blue,green",
      "green,blue"
    ],
    "correctIndex": 2,
    "explanation": "filter renvoie un nouveau tableau sans red, et le rendu suivant joint les couleurs restantes.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "lists-and-keys"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const next = [...items]; next.push('z'); setItems(next); — quel texte se rend si items commençait à ['a'] ?",
    "options": [
      "a uniquement, parce que push a muté une copie de façon invisible",
      "z uniquement, parce que push remplace le tableau",
      "Une erreur, parce que push est interdit sur des copies",
      "a,z, parce que next est un nouveau tableau contenant la valeur ajoutée"
    ],
    "correctIndex": 3,
    "explanation": "Étaler d'abord crée un nouveau tableau : pousser dans cette copie et la définir comme état est donc une mise à jour immuable valide.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "state"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Un effet définit un intervalle qui journalise 'tick' chaque seconde et le nettoie au démontage. Le composant est démonté à 0,5 s. Qu'est-ce qui est journalisé ensuite ?",
    "options": [
      "Rien, parce que le nettoyage efface l'intervalle avant son premier tick",
      "tick chaque seconde pour toujours",
      "Un dernier tick pendant le démontage",
      "Une erreur due à l'effacement d'un minuteur"
    ],
    "correctIndex": 0,
    "explanation": "Le nettoyage s'exécute au démontage et efface l'intervalle, empêchant tout callback ultérieur de se déclencher.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "useRef"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Ce composant stocke une fonction comme état à l'aide d'un initialiseur paresseux. Quel texte se rend ?\n\n```\nfunction C() {\n  const [produce] = useState(() => () => 'made');\n  return <p>{produce()}</p>;\n}\n```",
    "options": [
      "made, en appelant la fonction stockée produce",
      "Un paragraphe vide, parce que les fonctions ne sont pas rendables",
      "Le code source de la fonction",
      "Une erreur, parce que l'état ne peut pas contenir de fonctions"
    ],
    "correctIndex": 0,
    "explanation": "La flèche externe est l'initialiseur paresseux : l'état détient donc la fonction interne. L'appeler pendant le rendu produit 'made'.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "jsx"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Ce paragraphe est-il masqué ?\n\n```\n<p hidden={false}>Visible</p>\n```",
    "options": [
      "Oui, parce que toute prop hidden masque l'élément",
      "Une erreur, parce que hidden doit être une chaîne",
      "Uniquement dans un formulaire",
      "Non. hidden vaut false, le paragraphe est donc visible"
    ],
    "correctIndex": 3,
    "explanation": "React transmet le booléen à l'attribut hidden. false signifie que l'attribut est absent : le contenu s'affiche donc.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "forms"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Quel texte ce div contient-il ?\n\n```\nfunction C() {\n  return <div>{['A', 'B'].map(ch => ch)}</div>;\n}\n```",
    "options": [
      "A,B avec une virgule",
      "AB, les deux chaînes rendues côte à côte",
      "Une erreur, parce que les tableaux ont besoin de clés comme texte",
      "Uniquement B, le dernier élément du tableau"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux de chaînes sont des enfants valides et se rendent concaténés, même si les tableaux d'éléments ont normalement besoin de clés pour la réconciliation.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "lists-and-keys"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Combien d'éléments DOM englobants supplémentaires entourent ces termes ?\n\n```\nfunction Terms() {\n  return <dl><><dt>Term</dt><dd>Definition</dd></></dl>;\n}\n```",
    "options": [
      "React ajoute un div englobant",
      "Deux englobants, un par enfant",
      "Un span autour de chaque terme",
      "Zéro. Le fragment n'ajoute aucun élément dans le dl"
    ],
    "correctIndex": 3,
    "explanation": "Les fragments ne rendent que leurs enfants : dt et dd se trouvent donc directement dans le dl sans nœud intermédiaire.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "components"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Les éléments a et b conservent chacun un compteur local. b est incrémenté à 1, puis l'ordre de la liste devient [b, a] avec les mêmes clés. Quel compteur voyage avec b ?",
    "options": [
      "1, parce que l'instance b avec clé conserve son état dans sa nouvelle position",
      "0, parce que le réordonnancement réinitialise tout l'état",
      "1 reste à la première position et étiquette maintenant a",
      "Une erreur, parce que les clés ne peuvent pas se déplacer"
    ],
    "correctIndex": 0,
    "explanation": "Des clés stables permettent à React d'associer les instances par clé pendant le réordonnancement : l'état suit donc l'identité de l'élément plutôt que son index.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "La saisie met à jour q de façon urgente avec setQ et les résultats de façon non urgente dans startTransition. Pendant que les résultats sont en attente, qu'est-ce qui est déjà mis à jour à l'écran ?",
    "options": [
      "Ni le texte ni les résultats, les deux attendent",
      "Le texte du champ q, pendant que l'ancienne liste de résultats reste affichée",
      "Uniquement les résultats, le texte les attend",
      "La page affiche une frontière de repli"
    ],
    "correctIndex": 1,
    "explanation": "Garder la mise à jour de la frappe urgente garde la saisie réactive. Le coûteux filtrage est reporté comme une transition afin que les anciens résultats restent visibles.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "forms"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "const deferred = useDeferredValue(q) alimente un filtre lent pendant que l'input affiche q. L'utilisateur a saisi 'abc' mais deferred est toujours en retard à 'ab'. Sur quoi la liste filtre-t-elle ?",
    "options": [
      "abc immédiatement, parce que les valeurs différées sautent les retards",
      "Une chaîne vide",
      "L'élément input lui-même",
      "ab, la valeur différée précédente, jusqu'à ce que React rattrape son retard"
    ],
    "correctIndex": 3,
    "explanation": "useDeferredValue renvoie la dernière valeur rendue jusqu'à ce qu'un re-rendu avec la nouvelle valeur soit prêt, ce qui lisse les mises à jour coûteuses derrière la saisie urgente.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Un effet récupère pour id avec un AbortController et avorte dans le nettoyage. Lorsque id change rapidement, que devient la première requête ?",
    "options": [
      "Les deux requêtes se font concurrence et la plus lente gagne silencieusement",
      "Le nettoyage l'avorte avant que l'effet pour le nouvel id démarre une requête fraîche",
      "React annule entièrement le montage du composant",
      "La première requête devient l'état pour le nouvel id"
    ],
    "correctIndex": 1,
    "explanation": "Avorter dans le nettoyage empêche les réponses périmées d'écraser des données plus récentes lorsque les dépendances changent en cours de vol.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "rendering"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "ref.current commence à 0. Le gestionnaire de clic fait r.current += 1 et force une mise à jour d'état tick. Après un clic, quel nombre s'affiche depuis r.current ?",
    "options": [
      "0 pour toujours, parce que les refs ne peuvent jamais être affichées",
      "1, parce que le re-rendu forcé lit la ref mutée",
      "Une erreur, parce que les refs ne peuvent pas être lues pendant le rendu",
      "2, parce que le gestionnaire s'est exécuté deux fois"
    ],
    "correctIndex": 1,
    "explanation": "Un re-rendu déclenché par un autre état lit la valeur actuelle de la ref. La mutation de la ref seule n'aurait pas planifié ce rendu.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "state"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "ListItems reçoit une fonction comme children et l'appelle avec chaque élément. Que rend <ListItems items={['x','y']}>{n => <b>{n}</b>}</ListItems> dans une implémentation simple ?",
    "options": [
      "<b>x</b> et <b>y</b>, un élément par article",
      "Le code source de la fonction comme texte",
      "Uniquement x, parce que les fonctions ne prennent qu'un argument",
      "Une erreur, parce que children doit être des éléments"
    ],
    "correctIndex": 0,
    "explanation": "Le motif fonction-as-child (render prop) traite children comme un callback que le parent invoque avec chaque élément.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Un select a value=\"blue\" et les options red et blue, avec onChange qui met à jour cet état. Quelle option est affichée comme sélectionnée ?",
    "options": [
      "red, la première option gagne toujours",
      "Aucune, React sélectionne les deux",
      "blue, parce que la value du select contrôle quelle option est sélectionnée",
      "Une erreur, parce que select a besoin de selected sur l'option"
    ],
    "correctIndex": 2,
    "explanation": "Dans React, la value de l'élément select détermine l'option sélectionnée, plutôt qu'un attribut selected sur l'élément option.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Quelle est généralement la bonne façon de gérer une valeur entièrement dérivée des props pendant le rendu ?",
    "options": [
      "Copier les props dans l'état et continuer à les synchroniser dans un effet",
      "Stocker la valeur dérivée dans une ref et la lire pendant le rendu",
      "Muter l'objet props pour ajouter le champ dérivé",
      "La calculer pendant le rendu à partir des props/état actuels plutôt que de la dupliquer dans l'état"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs dérivées doivent être calculées à partir de leurs entrées à chaque rendu, sauf si elles sont coûteuses, auquel cas useMemo peut mettre le calcul en cache. Les dupliquer dans l'état crée des bogues de synchronisation.",
    "docUrl": "https://react.dev/learn/state-a-components-memory",
    "topics": [
      "state",
      "props"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Comment le motif fonction-comme-enfants (render props) utilise-t-il children ?",
    "options": [
      "Children doit toujours être un élément DOM dans ce motif",
      "React appelle automatiquement les enfants fonctions avec l'état",
      "L'enfant fonction est stocké comme état du composant",
      "Le parent rend children comme une fonction, en passant des données pour que l'appelant les transforme en interface"
    ],
    "correctIndex": 3,
    "explanation": "Au lieu de rendre un balisage fixe, un composant peut invoquer props.children(data) et laisser l'appelant décider de la présentation.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "composition"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Pourquoi la règle de lint exhaustive-deps demande-t-elle aux effets de lister chaque valeur réactive qu'ils lisent ?",
    "options": [
      "Parce que React re-rend les effets selon la sortie du lint",
      "Parce que les tableaux de dépendances sont comparés en profondeur par ESLint",
      "Parce que les effets ne peuvent pas lire les variables autrement",
      "Afin que l'effet se réexécute lorsque ces valeurs changent au lieu de capturer des valeurs obsolètes"
    ],
    "correctIndex": 3,
    "explanation": "Les effets capturent les valeurs du rendu. Lister les dépendances réactives garde l'effet synchronisé avec les valeurs qu'il utilise réellement.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "hooks-rules"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Dans React 19, comment un composant fonctionnel reçoit-il une ref lorsque le parent utilise <input ref={myRef} /> en la transmettant via un Input personnalisé ?",
    "options": [
      "Uniquement via forwardRef, désormais obligatoire",
      "Comme une prop ordinaire nommée ref passée au composant fonctionnel",
      "Comme props.children",
      "Comme un attribut DOM que React supprime"
    ],
    "correctIndex": 1,
    "explanation": "Les composants fonctionnels de React 19 peuvent recevoir ref comme une prop normale : les composants personnalisés peuvent donc la transmettre à un élément DOM sans l'ancien wrapper forwardRef.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "components"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Que personnalise useImperativeHandle(ref, createHandle) ?",
    "options": [
      "L'objet props du composant",
      "La valeur du Provider de contexte",
      "Les actions dispatch du reducer",
      "La valeur exposée via la ref d'un élément DOM ou un objet ref transmis"
    ],
    "correctIndex": 3,
    "explanation": "Elle restreint les méthodes ou propriétés qu'une ref expose, couramment pour laisser un parent appeler focus ou scroll à travers une frontière de composant.",
    "docUrl": "https://react.dev/reference/react/hooks",
    "topics": [
      "hooks",
      "refs"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque le composant B est défini dans le corps de rendu du composant A à chaque rendu ?",
    "options": [
      "B conserve son état car son nom est inchangé",
      "B se met à jour normalement sans inconvénient",
      "React voit un nouveau type de composant à chaque rendu et remonte B, perdant son état",
      "React mémoïse automatiquement B"
    ],
    "correctIndex": 2,
    "explanation": "L'identité du composant est la référence de la fonction. Créer une nouvelle fonction à chaque rendu fait que la réconciliation démonte l'ancien sous-arbre et en monte un nouveau.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Un composant renvoie un tableau de deux éléments sans clés. Qu'exige React ?",
    "options": [
      "Les tableaux sont invalides comme retours de composant",
      "Seul le premier élément a besoin d'une clé",
      "Chaque élément d'un tableau dynamique a besoin d'une clé stable, comme dans une liste mappée",
      "Les clés ne sont requises que pour les éléments DOM"
    ],
    "correctIndex": 2,
    "explanation": "Les tableaux renvoyés sont traités comme des listes d'enfants : les tableaux statiques d'éléments ont donc besoin de clés pour une réconciliation stable entre les rendus.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "lists-and-keys"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Que se passe-t-il si le JSX rend un objet simple comme enfant, comme <div>{user}</div> où user est un objet ?",
    "options": [
      "React lève une erreur car les objets ne sont pas des enfants React valides",
      "Il rend [object Object] comme texte",
      "Il sérialise l'objet en JSON",
      "Il rend les clés de l'objet"
    ],
    "correctIndex": 0,
    "explanation": "Seules les chaînes, les nombres, les éléments, les tableaux et les valeurs vides sont des enfants valides. Les objets simples doivent être convertis en données que l'interface rend explicitement.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Quelle valeur la fonction updater passée à un setter d'état reçoit-elle ?",
    "options": [
      "L'état initial du premier rendu",
      "Undefined jusqu'à la validation suivante",
      "L'événement DOM qui a déclenché la mise à jour",
      "Le dernier état en file pour ce Hook, après les mises à jour antérieures du lot"
    ],
    "correctIndex": 3,
    "explanation": "Les mises à jour fonctionnelles s'exécutent dans l'ordre de la file lors du rendu suivant, chacune recevant le résultat produit par les mises à jour qui la précèdent.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Comment plusieurs valeurs d'état indépendantes peuvent-elles être modélisées proprement dans un seul composant fonctionnel ?",
    "options": [
      "Un seul appel à useState est autorisé par composant",
      "En stockant tout dans une ref",
      "Avec des appels useState séparés, chacun gérant une valeur",
      "En utilisant une seule variable globale hors de React"
    ],
    "correctIndex": 2,
    "explanation": "Plusieurs Hooks useState sont idiomatiques ; chaque appel correspond à un emplacement de Hook stable, quel que soit le nombre d'autres Hooks utilisés par le composant.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "hooks"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Dans React, à quoi correspond le gestionnaire onChange d'un champ texte à chaque frappe ?",
    "options": [
      "À l'événement input natif, déclenché en continu lorsque la valeur change",
      "À l'événement change natif, qui ne se déclenche qu'à la perte de focus",
      "À un événement submit pour tout le formulaire",
      "À un événement de rendu après la validation"
    ],
    "correctIndex": 0,
    "explanation": "Le onChange de React suit la sémantique moderne de l'événement input, pas l'ancien événement change déclenché seulement à la perte de focus : les champs contrôlés se mettent donc à jour à chaque frappe.",
    "docUrl": "https://react.dev/learn/responding-to-events",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Pourquoi un parent ne peut-il pas définir la prop value d'un champ fichier sur un chemin local choisi ?",
    "options": [
      "Parce que React interdit entièrement les champs fichiers",
      "Parce que value n'accepte que des nombres",
      "Les champs fichiers sont non contrôlés pour des raisons de sécurité ; les fichiers sélectionnés par l'utilisateur ne peuvent pas recevoir de chemin programmatique",
      "Parce que définir value en ferait une case à cocher"
    ],
    "correctIndex": 2,
    "explanation": "Les navigateurs empêchent délibérément les scripts de définir les valeurs des champs fichiers. React laisse ces champs non contrôlés et lit les fichiers sélectionnés depuis le DOM ou l'événement.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Comment un formulaire non contrôlé lit-il couramment les valeurs soumises dans React ?",
    "options": [
      "Uniquement via useState, que React crée automatiquement",
      "Via les valeurs de props.children",
      "Via document.getElementById, nécessairement",
      "Via des refs attachées aux inputs dans le gestionnaire de soumission"
    ],
    "correctIndex": 3,
    "explanation": "Les champs non contrôlés conservent leurs valeurs dans le DOM. Une ref permet au gestionnaire de soumission de lire les valeurs actuelles sans suivre chaque frappe dans l'état.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Où placer une clé lorsqu'un map renvoie un composant ligne personnalisé ?",
    "options": [
      "Uniquement dans le premier élément du composant ligne",
      "Uniquement sur le ul parent",
      "Nulle part, les clés sont inférées des noms de composants",
      "Sur l'élément composant créé dans le map, pas dans la racine propre de ce composant"
    ],
    "correctIndex": 3,
    "explanation": "Les clés appartiennent au site de création dans la liste afin que React puisse associer les instances sœurs. Une clé à l'intérieur de l'enfant ne l'identifie pas parmi ses frères et sœurs.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "components"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Quelle erreur ou quel avertissement survient lorsqu'on essaie de passer des props au fragment abrégé <> ?",
    "options": [
      "Il attache silencieusement les props à chaque enfant",
      "La syntaxe abrégée n'accepte aucun attribut : des props supplémentaires sont donc une erreur au niveau de la syntaxe",
      "React le convertit en div avec ces props",
      "Seule key est acceptée sur les fragments abrégés"
    ],
    "correctIndex": 1,
    "explanation": "Seule la forme explicite <Fragment> peut accepter des props comme key. La forme abrégée <> n'est qu'une syntaxe de regroupement sans englobant.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "jsx"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Comment un Client Component peut-il recevoir un Server Component comme children sans importer le composant serveur dans le code client ?",
    "options": [
      "Le composant client importe et exécute du code serveur",
      "Le Server Component est rendu côté serveur et transmis vers le bas comme des éléments children déjà créés",
      "Le code source du composant serveur est sérialisé en fonctions",
      "La directive de frontière le convertit automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "La composition à travers la frontière transmet les éléments rendus comme props. Le wrapper client reçoit une interface terminée sans exécuter de code réservé au serveur.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "composition"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Quelle convention de nommage et de placement rend un Hook réutilisable reconnaissable par les outils React et les règles des Hooks ?",
    "options": [
      "Toute fonction utilitaire avec useState dedans compte automatiquement",
      "Son nom commence par 'use' et il est appelé au niveau supérieur des composants ou d'autres Hooks",
      "Il doit renvoyer du JSX pour être un Hook",
      "Il doit être déclaré dans un composant classe"
    ],
    "correctIndex": 1,
    "explanation": "Le préfixe use signale un Hook aux linters et aux outils Fast Refresh. Les Hooks personnalisés peuvent appeler d'autres Hooks, mais doivent suivre les mêmes règles de niveau supérieur.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "hooks-rules"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Quel est le motif sûr pour mémoriser la valeur précédente d'une prop à des fins de comparaison après la validation ?",
    "options": [
      "Assigner ref.current pendant le rendu à chaque passage",
      "Lire une ref qui n'a jamais été mise à jour",
      "La stocker dans une ref mise à jour dans useEffect, puis comparer pendant le rendu suivant",
      "Comparer avec un état mis à jour pendant le rendu"
    ],
    "correctIndex": 2,
    "explanation": "Mettre à jour une ref dans un effet garde le rendu pur tout en enregistrant la dernière prop validée pour une comparaison ultérieure.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Quelle opération DOM une ref peut-elle permettre dans un effet après la validation de la disposition ?",
    "options": [
      "Lire les props avant le rendu du composant",
      "Déclencher un re-rendu par la seule mutation",
      "Mesurer les éléments avec getBoundingClientRect pour positionner des overlays",
      "Sérialiser l'arbre de composants"
    ],
    "correctIndex": 2,
    "explanation": "Les refs donnent un accès impératif aux nœuds DOM montés : les effets peuvent donc les mesurer ou leur donner le focus après leur validation par React.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "useEffect"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "useMemo peut-il abandonner son cache et recalculer même lorsque ses dépendances sont inchangées ?",
    "options": [
      "Oui. React peut abandonner les valeurs en cache, par exemple pour libérer la mémoire des arbres inactifs",
      "Non. Le cache devient une garantie permanente",
      "Uniquement au premier rendu",
      "Uniquement lorsque les dépendances sont des objets"
    ],
    "correctIndex": 0,
    "explanation": "useMemo est un conseil de performance, pas une garantie sémantique. Le code doit rester correct si la factory s'exécute plus souvent que prévu.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Comment choisir les dépendances de useCallback ?",
    "options": [
      "Lister les valeurs réactives que le callback lit, afin qu'il soit recréé exactement lorsque son comportement changerait",
      "Toujours utiliser un tableau vide pour la performance",
      "N'inclure que les props, jamais l'état",
      "Copier la clé du composant enveloppé"
    ],
    "correctIndex": 0,
    "explanation": "L'identité d'un callback est stable tant que ses dépendances listées restent égales. Omettre une valeur lue le fait capturer des données obsolètes.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "hooks-rules"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Quand useReducer est-il généralement un meilleur choix que plusieurs appels à useState ?",
    "options": [
      "Lorsque les transitions d'état sont complexes ou interdépendantes et que plusieurs actions mettent à jour des champs liés",
      "Chaque fois qu'un état change quelconque",
      "Uniquement pour les Server Components",
      "Uniquement lorsqu'aucun effet n'existe"
    ],
    "correctIndex": 0,
    "explanation": "Un reducer centralise la logique de transition pour un état lié, ce qui rend les mises à jour pilotées par actions plus faciles à raisonner que des setters booléens éparpillés.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Un Provider se re-rend mais passe exactement la même référence de valeur. Que peut faire React pour un consommateur mémoïsé utilisant useContext ?",
    "options": [
      "Il peut renoncer à rendre ce consommateur si le contexte n'a pas changé et que ses autres props sont égales",
      "Il remonte toujours chaque consommateur",
      "Il lève une erreur parce que les valeurs doivent changer",
      "Il clone la valeur en profondeur avant la comparaison"
    ],
    "correctIndex": 0,
    "explanation": "Les propagations de contexte sont vérifiées par identité de valeur. Un contexte inchangé permet à React de sauter les consommateurs dont les props renoncent aussi au rendu.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "context"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Pourquoi des appels useId identiques dans le même arbre serveur et dans l'arbre d'hydratation doivent-ils correspondre ?",
    "options": [
      "Parce que les identifiants sont stockés dans localStorage",
      "Parce que React compare les identifiants pour générer des clés",
      "L'hydratation repose sur des identifiants déterministes et stables afin que le balisage client corresponde au HTML serveur",
      "Parce que CSS exige des identifiants correspondants"
    ],
    "correctIndex": 2,
    "explanation": "useId est déterministe pour une position donnée dans l'arbre, ce qui permet aux attributs rendus côté serveur de s'aligner avec le rendu d'hydratation.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "En quoi la fonction autonome startTransition diffère-t-elle de la forme Hook useTransition ?",
    "options": [
      "Elle ne fonctionne que dans les composants classes",
      "Elle force un rendu synchrone",
      "Elle remplace les frontières Suspense",
      "Elle démarre une mise à jour en transition sans exposer d'indicateur isPending"
    ],
    "correctIndex": 3,
    "explanation": "Importer startTransition met une mise à jour en transition, tandis que useTransition indique en plus si une transition est toujours en attente.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Que renvoie useDeferredValue au tout premier rendu ?",
    "options": [
      "La valeur initiale qui lui est passée",
      "Undefined jusqu'à la fin d'une transition",
      "La valeur de l'écran précédent",
      "Une Promise pour la nouvelle valeur"
    ],
    "correctIndex": 0,
    "explanation": "Avant toute mise à jour, il n'y a rien derrière quoi prendre du retard : le premier rendu renvoie donc la valeur elle-même ; le retard n'apparaît que lorsque l'entrée change plus vite que le rendu.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Pourquoi appeler useState dans un callback useEffect est-il interdit ?",
    "options": [
      "Parce que les effets s'exécutent côté serveur",
      "Parce que useState est indisponible après le montage",
      "Les Hooks ne peuvent être appelés qu'au niveau supérieur d'un composant ou d'un Hook personnalisé, pas dans des callbacks",
      "Parce que les callbacks ne peuvent pas recevoir d'arguments"
    ],
    "correctIndex": 2,
    "explanation": "Les callbacks d'effet s'exécutent après le rendu : des appels de Hooks à cet endroit violeraient le contrat d'ordre d'appel stable.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "useEffect"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "En Strict Mode de développement, React peut doubler le rendu d'un composant et abandonner un résultat. Pourquoi cela n'est-il sûr que pour des rendus purs ?",
    "options": [
      "La sortie abandonnée d'un rendu pur n'a aucun effet de bord : la répéter ne change rien d'observable",
      "Parce que le DOM est validé deux fois aussi en production",
      "Parce que les rendus abandonnés exécutent quand même les effets",
      "Parce que l'état se réinitialise entre les deux rendus"
    ],
    "correctIndex": 0,
    "explanation": "Le double rendu est une vérification de l'impureté en développement. Les effets de bord appartiennent aux événements ou aux effets afin de ne pas être dupliqués par un travail abandonné.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Un composant à la même position conserve son type et sa clé tout en recevant de nouvelles props. Que devient son état ?",
    "options": [
      "L'état se réinitialise chaque fois que les props changent",
      "L'état est fusionné avec l'objet props",
      "Le composant se remonte silencieusement",
      "L'état est préservé, même si les props se mettent à jour pour le rendu suivant"
    ],
    "correctIndex": 3,
    "explanation": "La réconciliation préserve l'instance lorsque le type et la clé correspondent : seules les nouvelles props changent donc ; l'état précédemment stocké reste.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "state"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Comment les lanes Fiber sont-elles liées aux priorités concurrentes ?",
    "options": [
      "Toutes les mises à jour partagent une seule lane dans l'ordre d'insertion",
      "Les mises à jour urgentes obtiennent des lanes de priorité supérieure et peuvent interrompre le travail de transition de priorité inférieure",
      "Les lanes assignent le z-index CSS en mode concurrent",
      "Les priorités ne s'appliquent qu'au rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les lanes encodent la priorité de mise à jour afin que React puisse planifier le travail de saisie important avant le rendu d'arrière-plan reportable.",
    "docUrl": "https://react.dev/learn",
    "topics": [
      "fiber",
      "concurrent-react"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "React 18 crée une seule validation pour deux appels setState dans un callback setTimeout. Quelle fonctionnalité en est la cause ?",
    "options": [
      "Le regroupement automatique des mises à jour (batching) à travers les timeouts, les promesses et les gestionnaires natifs",
      "Un appel manuel à flushSync par le navigateur",
      "Le Strict Mode qui double l'appel du timeout",
      "Suspense qui retarde le minuteur"
    ],
    "correctIndex": 0,
    "explanation": "React 18 regroupe les mises à jour dans tous les contextes par défaut, en regroupant les mises à jour planifiées en un seul rendu au lieu de les vider une par une.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "rendering"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Quelles vérifications de développement le Strict Mode effectue-t-il au-delà du double appel des effets ?",
    "options": [
      "Il soumet les formulaires deux fois",
      "Il exécute les builds de production deux fois",
      "Il désactive Fast Refresh",
      "Il double l'appel du rendu, des initialiseurs d'état et des fonctions updater pour révéler l'impureté"
    ],
    "correctIndex": 3,
    "explanation": "Le Strict Mode répète délibérément les phases de fonctions pures en développement pour exposer les mutations, l'aléatoire et d'autres motifs dangereux.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Un portail est rendu sous un ThemeProvider dans React mais ajouté à document.body. Quel thème un consommateur useContext dans le portail voit-il ?",
    "options": [
      "Le thème des ancêtres React, car le contexte suit l'arbre de composants",
      "Le contexte parent du body",
      "Aucun thème, car les portails quittent l'arbre",
      "Un contexte par défaut nouvellement créé"
    ],
    "correctIndex": 0,
    "explanation": "Les portails changent l'emplacement dans le DOM, pas la hiérarchie React : le contexte et la propagation d'événements continuent donc dans l'arbre logique.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "context"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Quel est le motif resetKeys pour les frontières d'erreurs ?",
    "options": [
      "Des clés que React génère automatiquement après les erreurs",
      "Des classes CSS appliquées à l'interface de repli",
      "Passer des clés changeantes comme un compteur de réessai qui remonte la frontière et efface son état d'erreur",
      "Des clés stockées sur l'objet d'erreur levée"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque les clés de réinitialisation changent, React remonte le sous-arbre de la frontière, ce qui donne aux enfants une nouvelle tentative après la correction du problème sous-jacent.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "reconciliation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Pourquoi une promesse de données qui se suspend doit-elle être mise en cache au lieu d'être créée fraîche pendant le rendu ?",
    "options": [
      "Parce que les promesses ne peuvent pas être créées dans les composants",
      "Une nouvelle promesse à chaque rendu se suspendrait pour toujours au lieu de réutiliser la ressource en attente ou résolue",
      "Parce que React sérialise les promesses en HTML",
      "Parce que les promesses fraîches rejettent toujours"
    ],
    "correctIndex": 1,
    "explanation": "Les intégrations Suspense transmettent à React la même promesse en attente jusqu'à sa résolution. La recréer à chaque rendu redémarre l'attente indéfiniment.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "rendering"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Qu'accomplit le préchargement d'un composant lazy avant son rendu ?",
    "options": [
      "Il exécute le composant côté serveur immédiatement",
      "Il supprime à jamais le besoin d'une frontière Suspense",
      "Il démarre l'import dynamique plus tôt, afin qu'il reste moins de temps de suspension lorsque le composant est réellement rendu",
      "Il intègre le chunk dans le bundle principal"
    ],
    "correctIndex": 2,
    "explanation": "Déclencher l'import avant le rendu réchauffe le cache ; React.lazy se suspend toujours jusqu'à la résolution du module.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "suspense"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "createContext({ user: null, login: () => {} }) n'a pas de Provider au-dessus d'un consommateur qui déstructure une forme différente. Quel est le symptôme probable ?",
    "options": [
      "React fusionne automatiquement les formes",
      "Le consommateur rend la fonction login comme texte",
      "Une erreur de compilation dans tous les cas",
      "Des champs undefined ou des erreurs d'exécution, parce que la valeur par défaut ne correspond pas à la forme de contexte attendue"
    ],
    "correctIndex": 3,
    "explanation": "La valeur par défaut n'est qu'une forme de repli. Si sa forme diffère de celle attendue par les consommateurs, les champs manquants apparaissent comme undefined à l'exécution.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "useContext"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Un callback ref en ligne (node => save(node)) est recréé à chaque rendu. Que se passe-t-il à chaque validation lorsque son identité change ?",
    "options": [
      "Rien ; les callback refs ne s'exécutent qu'au montage",
      "Le nœud DOM est recréé à chaque fois",
      "React exécute le nettoyage du callback précédent (ou l'appel avec null), puis le nouveau callback avec le nœud",
      "React avertit et ignore les callback refs"
    ],
    "correctIndex": 2,
    "explanation": "Changer l'identité du callback indique à React que l'attachement de la ref a changé : il détache donc l'ancien callback et attache le nouveau.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Pourquoi l'état doit-il être colocé près des composants qui l'utilisent au lieu d'être toujours remonté à la racine ?",
    "options": [
      "Parce que l'état racine ne peut pas être transmis vers le bas",
      "L'état local re-rend moins de composants, et la propriété reste chez l'ancêtre commun le plus proche",
      "Parce que React limite l'état à un seul composant",
      "Parce que l'état colocé est partagé globalement"
    ],
    "correctIndex": 1,
    "explanation": "L'état doit vivre chez le propriétaire commun le plus bas de ses consommateurs. Tout remonter à la racine fait se re-rendre ensemble des sous-arbres sans rapport.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Qu'est-ce qui empêche la valeur affichée d'un composant contrôlé de diverger de son état ?",
    "options": [
      "Le navigateur verrouille le champ",
      "React lit le DOM une fois par seconde",
      "L'attribut value devient du HTML en lecture seule",
      "React re-rend la prop value depuis l'état à chaque validation, écrasant les modifications du DOM"
    ],
    "correctIndex": 3,
    "explanation": "Dans un champ contrôlé, la valeur du DOM est toujours réappliquée depuis l'état : tout changement doit donc passer par le gestionnaire pour revenir dans l'état.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "controlled-components",
      "state"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Qu'est-ce que le partage structurel dans les mises à jour immuables de l'état ?",
    "options": [
      "Tous les objets sont clonés en profondeur à chaque mise à jour",
      "L'état est stocké dans un arbre binaire sur disque",
      "React fusionne automatiquement les anciens et nouveaux objets",
      "Les branches inchangées conservent leurs références, tandis que seuls les chemins modifiés obtiennent de nouveaux objets"
    ],
    "correctIndex": 3,
    "explanation": "Étaler seulement le long du chemin modifié préserve les références ailleurs, ce qui permet aux comparaisons superficielles de sauter les sous-arbres intacts.",
    "docUrl": "https://react.dev/learn/updating-objects-in-state",
    "topics": [
      "immutable-updates",
      "memoization"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Un wrapper memo se re-rend toujours parce que children est recréé. Comment le parent peut-il préserver l'identité de l'élément enfant ?",
    "options": [
      "Créer l'élément une fois, par exemple dans une variable hors du chemin de rendu ou avec useMemo",
      "Passer children comme chaîne à la place",
      "Envelopper children dans un Fragment",
      "Ajouter une clé au wrapper"
    ],
    "correctIndex": 0,
    "explanation": "Si exactement le même objet élément est passé à chaque fois, la comparaison superficielle des props voit children comme inchangé et memo peut renoncer au rendu.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Pourquoi une fonction ordinaire définie dans un Server Component ne peut-elle pas être passée comme prop à un Client Component ?",
    "options": [
      "Les fonctions sont interdites par le navigateur",
      "Les Client Components ne peuvent pas recevoir de props",
      "React.lazily sérialise les fermetures",
      "Seules les valeurs sérialisables traversent la frontière ; capturer l'état serveur dans une fonction ordinaire ne peut pas être transféré"
    ],
    "correctIndex": 3,
    "explanation": "Le serveur envoie l'interface rendue et des props sérialisables au client. Les fermetures ordinaires ne survivent pas à cette sérialisation (les Server Actions sont l'exception spéciale).",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "props"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Quel avantage les Server Components ont-ils pour l'accès aux données ?",
    "options": [
      "Ils peuvent interroger directement des bases de données et des services backend sans exposer de credentials ni de couche API supplémentaire",
      "Ils s'exécutent en privé dans le navigateur du visiteur",
      "Ils mettent automatiquement les données en cache dans localStorage",
      "Ils suppriment partout le besoin d'états de chargement"
    ],
    "correctIndex": 0,
    "explanation": "Les Server Components s'exécutent là où vivent les secrets et les sources de données : ils peuvent donc récupérer à la source et ne passer que les résultats au client.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Que donne renderToPipeableStream à un serveur SSR au-delà de renderToString ?",
    "options": [
      "Il ne renvoie que du JSON",
      "Il exécute les effets côté serveur",
      "Il diffuse les morceaux HTML au fur et à mesure qu'ils sont prêts, avec les replis Suspense envoyés en premier",
      "Il hydrate la page sans JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "La diffusion permet à la coquille et aux replis d'atteindre tôt le navigateur pendant que les sections suspendues arrivent en flux dès qu'elles sont prêtes.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Que fait React en production lorsque l'hydratation rencontre un texte discordant qu'il ne peut pas réconcilier dans une récupération de style développement ?",
    "options": [
      "Il conserve le texte serveur et ignore l'état client",
      "Il soumet un formulaire pour corriger le balisage",
      "Il convertit l'arbre en portail",
      "Il abandonne le sous-arbre rendu côté serveur discordant et rend ce contenu côté client"
    ],
    "correctIndex": 3,
    "explanation": "L'hydratation attend que les arbres serveur et client correspondent. Des discordances irrécupérables font que React abandonne et re-rend côté client le contenu serveur affecté.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Quel est l'usage légitime étroit de suppressHydrationWarning sur un élément ?",
    "options": [
      "Corriger toutes les discordances dans tout le sous-arbre",
      "Réduire au silence les avertissements pour un texte ou une valeur d'attribut volontairement différent à ce nœud unique, comme un horodatage",
      "Désactiver globalement l'hydratation",
      "Faire correspondre des arbres discordants"
    ],
    "correctIndex": 1,
    "explanation": "La suppression de l'avertissement ne s'applique qu'au texte ou aux attributs propres de cet élément ; elle ne réconcilie pas les enfants ni ne masque les discordances structurelles.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "rendering"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "En développement Vite avec React Fast Refresh, vous modifiez l'étiquette d'un bouton dans un composant qui détient un compteur. Que devient généralement le compteur ?",
    "options": [
      "La page se recharge toujours entièrement et l'état se réinitialise",
      "Le compteur se réinitialise à son initialiseur",
      "L'étiquette se met à jour pendant que l'état du compteur est préservé lorsque la modification reste dans la sortie de rendu du composant",
      "Les mises à jour à chaud sont désactivées pour les composants avec état"
    ],
    "correctIndex": 2,
    "explanation": "Fast Refresh remplace le code du composant mis à jour sur place et préserve l'état compatible, ce qui donne une impression d'instantanéité aux modifications itératives de l'interface.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "À quelle question les informations « pourquoi ce rendu » du Profiler de React DevTools aident-elles à répondre ?",
    "options": [
      "Quelles props, quel état, quels Hooks ou quel contexte ont causé le re-rendu d'un composant",
      "Quel serveur a renvoyé le HTML",
      "Combien d'utilisateurs ont visité la page",
      "Si le CSS est valide"
    ],
    "correctIndex": 0,
    "explanation": "DevTools peut attribuer les rendus à des entrées modifiées, en révélant les re-rendus évitables dus à des props ou des valeurs de contexte instables.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "rendering"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Pourquoi préférer les requêtes basées sur les rôles ou les étiquettes et les interactions user-event dans les tests de composants ?",
    "options": [
      "Parce que les sélecteurs CSS sont interdits dans React",
      "Parce que act ne peut pas vider les requêtes par rôle",
      "Parce que les bases de données de test exigent ARIA",
      "Elles exercent l'interface accessible sur laquelle les vrais utilisateurs comptent plutôt que les détails d'implémentation"
    ],
    "correctIndex": 3,
    "explanation": "Interroger par rôle et déclencher des séquences réalistes de pointeur et de clavier détecte les régressions d'accessibilité et évite une dépendance fragile à la structure du DOM.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Outer se re-rend après que le compteur de Inner atteint 3. Inner est défini dans le corps de Outer à chaque rendu. Que montre Inner après la mise à jour sans rapport de Outer ?",
    "options": [
      "0, parce qu'une nouvelle identité de fonction Inner le remonte avec un état neuf",
      "3, parce que Inner conserve son état par son nom",
      "Une erreur, parce que les composants imbriqués sont illégaux",
      "Les props initiales uniquement, puis il plante"
    ],
    "correctIndex": 0,
    "explanation": "Définir un composant dans un autre crée un nouveau type à chaque rendu : React abandonne donc l'ancienne instance et son état.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "reconciliation"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci se rend ?\n\n```\nfunction Shy({ on }) {\n  if (!on) return;\n  return <p>On</p>;\n}\n<Shy on={false} />\n```",
    "options": [
      "Il rend un paragraphe vide",
      "React lève une erreur car Shy a renvoyé undefined",
      "Il rend le mot undefined",
      "Il conserve la sortie On précédente"
    ],
    "correctIndex": 1,
    "explanation": "Ne rien afficher de visible exige un null explicite. Un retour nu produit undefined, que React rejette comme résultat de composant.",
    "docUrl": "https://react.dev/learn/your-first-component",
    "topics": [
      "components",
      "conditional-rendering"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ceci se rend alors que user est un objet simple ?\n\n```\nfunction Card({ user }) {\n  return <div>{user}</div>;\n}\n```",
    "options": [
      "Il affiche [object Object]",
      "React lève une erreur : les objets ne sont pas valides comme enfant React",
      "Il affiche Ada depuis user.name",
      "Il sérialise automatiquement les clés et les valeurs"
    ],
    "correctIndex": 1,
    "explanation": "Les objets doivent être déballés en primitives ou en éléments. React ne peut pas rendre un objet brut comme enfant.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce div se rend ?\n\n```\n<div>{() => 'text'}</div>\n```",
    "options": [
      "Il affiche text en appelant la fonction",
      "Il affiche le code source de la fonction",
      "React lève une erreur car les fonctions ne sont pas valides comme enfant React",
      "Il ne rend rien en toute sécurité"
    ],
    "correctIndex": 2,
    "explanation": "Un enfant fonction n'a de sens que lorsqu'un composant parent l'invoque. Les éléments DOM rejettent les enfants fonctions.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "children"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "En partant de 0, un clic exécute setN(1), puis setN(x => x + 1), puis setN(x => x + 1). Quel nombre s'affiche ?",
    "options": [
      "1, parce que toutes les mises à jour lisent l'instantané 0",
      "3, parce que la mise à jour directe définit 1 et que chaque updater ajoute un",
      "2, parce que le premier appel est ignoré",
      "Une erreur due au mélange des formes de mise à jour"
    ],
    "correctIndex": 1,
    "explanation": "Les mises à jour en file s'appliquent dans l'ordre : la valeur 1 remplace 0, puis deux incréments fonctionnels reçoivent chacun le dernier résultat en file.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "batching"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Un clic planifie setTimeout(() => setN(n + 1)) deux fois, mais la version timeout utilise plutôt setN(v => v + 1) deux fois. En partant de 10, que s'affiche-t-il après le minuteur ?",
    "options": [
      "12, parce que chaque mise à jour fonctionnelle reçoit la valeur précédemment en file",
      "11, parce que les minuteurs ne capturent que l'état obsolète",
      "10, parce que les minuteurs ne peuvent pas regrouper",
      "Une erreur, parce que les setters expirent dans les minuteurs"
    ],
    "correctIndex": 0,
    "explanation": "Les updaters fonctionnels se composent correctement même dans les callbacks asynchrones, contrairement aux valeurs directes capturées depuis l'instantané du rendu.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "useState",
      "events"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "id passe de 1 à 2, et l'effet s'abonne avec un nettoyage unsubscribe(id). Quel est l'ordre des logs autour du changement ?",
    "options": [
      "subscribe 1, unsubscribe 1, subscribe 2",
      "subscribe 1, subscribe 2, unsubscribe 1",
      "unsubscribe 2, subscribe 2",
      "subscribe 1 uniquement jusqu'au démontage"
    ],
    "correctIndex": 0,
    "explanation": "Lors d'un changement de dépendance, React exécute l'ancien nettoyage avant d'invoquer à nouveau l'effet avec la nouvelle dépendance.",
    "docUrl": "https://react.dev/reference/react/useEffect",
    "topics": [
      "useEffect",
      "state"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "prevRef commence à undefined et un effet y copie value après chaque validation. Lorsque value passe de 1 à 2, que montre une lecture au moment du rendu de prevRef.current pendant ce rendu ?",
    "options": [
      "1, la valeur validée par l'effet précédent",
      "2, parce que les effets sont copiés avant le rendu",
      "undefined pour toujours",
      "Une erreur due à la lecture des refs"
    ],
    "correctIndex": 0,
    "explanation": "La ref détient toujours la valeur précédente validée pendant le rendu ; l'effet la met à jour à 2 seulement après cette validation.",
    "docUrl": "https://react.dev/reference/react/useRef",
    "topics": [
      "useRef",
      "useEffect"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "La factory renvoie a * b. Les props passent de a=2,b=3 à a=2,b=4 (seul b change), et les deps sont [a, b]. Combien de fois la factory s'exécute-t-elle sur le montage plus cette mise à jour ?",
    "options": [
      "Deux fois, une fois par paire de dépendances distincte",
      "Une fois, parce que a est inchangé",
      "Trois fois, y compris un rendu abandonné",
      "Zéro fois après le montage"
    ],
    "correctIndex": 0,
    "explanation": "Une dépendance listée a changé : useMemo recalcule donc. Elle s'exécute au montage et à nouveau pour la paire modifiée.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "props"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "MemoChild reçoit onSave depuis useCallback(save, [id]). Un état parent sans rapport avec id change deux fois, puis id change. Quand MemoChild se re-rend-il à cause de l'identité de onSave ?",
    "options": [
      "À chaque rendu du parent",
      "Jamais, parce que les fonctions se comparent par leur corps",
      "Uniquement après le changement de id, lorsque useCallback renvoie une nouvelle fonction",
      "Uniquement au montage"
    ],
    "correctIndex": 2,
    "explanation": "L'identité du callback reste stable tant que id est inchangé : memo peut donc renoncer au rendu jusqu'au changement de dépendance.",
    "docUrl": "https://react.dev/reference/react/useCallback",
    "topics": [
      "useCallback",
      "memoization"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Le reducer switch gère 'next' (page + 1) et 'reset' (page = 1), en commençant à la page 3. Envoyer next, next, reset laisse quelle page ?",
    "options": [
      "3, parce que reset est ignoré",
      "5, parce que reset n'efface que les erreurs",
      "1, après avoir atteint 5 puis réinitialisé",
      "Une erreur, parce que les chaînes ne peuvent pas être des actions"
    ],
    "correctIndex": 2,
    "explanation": "Chaque action envoyée exécute le reducer dans l'ordre, et la dernière action reset remet page à 1.",
    "docUrl": "https://react.dev/reference/react/useReducer",
    "topics": [
      "useReducer",
      "state"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Un consommateur est enveloppé dans memo mais lit un contexte dont la valeur du Provider est un nouvel objet { theme: 'dark' } à chaque rendu du parent. Le parent se re-rend avec le même texte de thème. Le consommateur se re-rend-il ?",
    "options": [
      "Oui, parce que le contexte a changé par identité et contourne memo",
      "Non, memo bloque les mises à jour du contexte",
      "Uniquement si le consommateur a aussi des props",
      "Il est démonté à la place"
    ],
    "correctIndex": 0,
    "explanation": "useContext s'abonne au-dessous de memo : une nouvelle référence de valeur de contexte re-rend les consommateurs même lorsque le composant consommateur est mémoïsé.",
    "docUrl": "https://react.dev/reference/react/useContext",
    "topics": [
      "useContext",
      "memoization"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Header et Sidebar appellent chacun useOpen(). Le bascule de Header passe à true. Quelle valeur useOpen Sidebar conserve-t-elle ?",
    "options": [
      "true, partagé via la fonction du Hook",
      "undefined jusqu'au démontage de Header",
      "false, parce que chaque appel de Hook possède un état indépendant",
      "La même référence d'objet que Header"
    ],
    "correctIndex": 2,
    "explanation": "L'état d'un Hook personnalisé est par site d'appel. Basculer une instance ne touche pas le useState de l'autre.",
    "docUrl": "https://react.dev/learn/reusing-logic-with-custom-hooks",
    "topics": [
      "custom-hooks",
      "useState"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Pendant qu'une transition filtre une grande liste, l'interface affiche pending ? 'Filtering…' : oldResults. Qu'est-ce qui est visible lorsque pending vaut true ?",
    "options": [
      "Une zone blanche sans résultats précédents",
      "Uniquement le mot Filtering sans liste possible",
      "Filtering… plus les résultats précédents, jusqu'à la validation de la transition",
      "Le repli d'une frontière d'erreurs"
    ],
    "correctIndex": 2,
    "explanation": "L'indicateur pending signale un travail de transition inachevé : les interfaces gardent donc couramment les anciens résultats sous une indication d'occupation.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Un gestionnaire planifie setTimeout(() => { const [x] = useState(0); }). Que se passe-t-il lorsque le minuteur se déclenche ?",
    "options": [
      "React lève une erreur de Hook car les Hooks ne peuvent pas s'exécuter dans des callbacks",
      "Il crée un état de composant imbriqué",
      "Il journalise seulement un avertissement inoffensif",
      "React ignore le minuteur"
    ],
    "correctIndex": 0,
    "explanation": "Les Hooks ne sont valides que pendant le rendu d'un composant ou d'un Hook personnalisé. En appeler un depuis un callback de minuteur viole les règles des Hooks.",
    "docUrl": "https://react.dev/reference/rules/rules-of-hooks",
    "topics": [
      "hooks-rules",
      "events"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Deux Counters avec des compteurs locaux 5 (premier) et 9 (second) sont listés avec key={index}. L'ordre de leurs étiquettes s'inverse en [second, first]. Quel compteur reste à la position de la première ligne ?",
    "options": [
      "9 se déplace à la première position avec son étiquette",
      "Les deux se réinitialisent à 0 après le réordonnancement",
      "Une erreur parce que les clés d'index sont interdites",
      "5, parce que les clés d'index conservent l'état à la position plutôt que de suivre l'élément"
    ],
    "correctIndex": 3,
    "explanation": "Les clés d'index identifient les instances par position. Réordonner les données réutilise l'état de la position avec la nouvelle étiquette rendue dedans.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "reconciliation"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "La même position passe de <div> à <section> alors qu'un Counter enfant à l'intérieur a le compteur 4. Après le changement avec la même clé, que montre Counter ?",
    "options": [
      "4, parce que la position et la clé sont préservées",
      "Une erreur, parce que section ne peut pas contenir div",
      "4 uniquement si section a une clé",
      "0, parce que changer le type d'élément remonte le sous-arbre"
    ],
    "correctIndex": 3,
    "explanation": "Les changements de type abandonnent l'ancien sous-arbre fiber quelle que soit la clé : l'état des descendants est donc initialisé fraîchement.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "components"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Pendant le montage, un map renvoie des fragments abrégés sans clés : items.map(x => <><dt>{x.t}</dt></>). Que fait React ?",
    "options": [
      "Il lève une erreur de syntaxe à l'exécution",
      "Il assigne silencieusement des clés d'index",
      "Il supprime les éléments dt",
      "Il rend les termes et avertit que chaque enfant d'une liste doit avoir une clé unique"
    ],
    "correctIndex": 3,
    "explanation": "Le rendu à l'exécution réussit, mais React avertit car les listes d'éléments sans clés ont besoin de clés explicites pour une identité stable.",
    "docUrl": "https://react.dev/reference/react/Fragment",
    "topics": [
      "fragments",
      "lists-and-keys"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Un bouton de portail est cliqué et journalise depuis un gestionnaire sur son div parent React. Le portail cible document.body. Quel log se produit ?",
    "options": [
      "Le gestionnaire parent s'exécute, car les événements remontent dans l'arbre React",
      "Aucun log parent ; les gestionnaires du body le remplacent",
      "Seul un gestionnaire de document peut s'exécuter",
      "Les frères et sœurs du div cible du portail journalisent"
    ],
    "correctIndex": 0,
    "explanation": "Les enfants du portail restent des descendants logiques : les événements synthétiques remontent donc normalement vers leurs ancêtres React.",
    "docUrl": "https://react.dev/reference/react-dom/createPortal",
    "topics": [
      "portals",
      "events"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "<ChildBad /> lève une erreur pendant le rendu dans une frontière de classe avec getDerivedStateFromError renvoyant { failed: true }. Qu'apparaît-il ?",
    "options": [
      "Un écran blanc avec l'erreur qui se propage",
      "L'interface de repli de la frontière à la place de ChildBad",
      "Le message d'erreur comme seul nœud texte",
      "La sortie partielle de ChildBad"
    ],
    "correctIndex": 1,
    "explanation": "Les frontières d'erreurs interceptent les erreurs de rendu des descendants et valident une interface de repli à la place du sous-arbre qui plante.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "LazyPanel se suspend, puis son import se résout. Un repli Suspense 'Loading panel' a été affiché. Après la résolution, qu'est-ce qui est à l'écran ?",
    "options": [
      "Le contenu chargé de Panel remplaçant le repli",
      "Loading panel pour toujours",
      "Un message de frontière d'erreurs",
      "Le repli et Panel empilés ensemble"
    ],
    "correctIndex": 0,
    "explanation": "Une fois le module résolu, React réessaie le rendu suspendu et valide Panel à la place du repli.",
    "docUrl": "https://react.dev/reference/react/Suspense",
    "topics": [
      "suspense",
      "lazy-loading"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Widget.js exporte Widget par défaut, mais le code fait lazy(() => import('./Widget').then(m => ({ default: m.Widget }))). Après le chargement, que se passe-t-il ?",
    "options": [
      "Il ne parvient pas à rendre Widget parce que m.Widget est undefined comme composant par défaut",
      "Il rend Widget parce que l'adaptateur le renomme",
      "Il se replie automatiquement vers la détection d'export nommé",
      "React lit le nom du fichier à la place"
    ],
    "correctIndex": 0,
    "explanation": "L'adaptateur écrase un export par défaut valide avec un export nommé inexistant : lazy reçoit donc un composant invalide.",
    "docUrl": "https://react.dev/reference/react/lazy",
    "topics": [
      "lazy-loading",
      "jsx"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Le code exécute document.querySelector('#' + id) où id issu de useId() vaut ':r1:'. Quel est le résultat probable ?",
    "options": [
      "Il sélectionne toujours l'input étiqueté",
      "Aucune correspondance ou une SyntaxError de sélecteur invalide, parce que ':' commence une pseudo-classe sauf si échappé",
      "React réécrit le sélecteur en toute sécurité",
      "Il sélectionne par nom de composant"
    ],
    "correctIndex": 1,
    "explanation": "Les caractères d'identifiants générés comme les deux-points doivent être échappés en CSS pour les sélecteurs. Le deux-points non échappé est analysé comme une syntaxe de pseudo-classe.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hooks"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Un Field utilise useId pour htmlFor et se rend côté serveur avec renderToString, puis s'hydrate avec le même arbre. Comment les identifiants serveur et client se comparent-ils ?",
    "options": [
      "Ils sont aléatoires indépendamment de chaque côté",
      "Le client abandonne l'identifiant serveur",
      "L'identifiant serveur est vide",
      "Ils correspondent, parce que useId est déterministe pour la même position dans l'arbre"
    ],
    "correctIndex": 3,
    "explanation": "Des identifiants déterministes sont l'intérêt de useId pour le SSR : des arbres identiques génèrent des identifiants identiques, évitant les discordances d'hydratation.",
    "docUrl": "https://react.dev/reference/react/useId",
    "topics": [
      "useId",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Le HTML serveur affiche 'Welcome, guest' depuis du code protégé par localStorage, mais le premier rendu client produit 'Welcome, Ada'. Que signale l'hydratation en développement ?",
    "options": [
      "Un succès silencieux parce que le texte est similaire",
      "Une erreur de syntaxe serveur",
      "La fusion automatique des deux chaînes",
      "Un avertissement de discordance d'hydratation et une récupération côté client de ce contenu"
    ],
    "correctIndex": 3,
    "explanation": "Un texte de premier rendu différent entre serveur et client est une discordance d'hydratation ; React avertit et re-rend le contenu client pour la région discordante.",
    "docUrl": "https://react.dev/reference/react-dom/client/hydrateRoot",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Un Counter d'une application Vite en cours d'exécution affiche 4. Vous modifiez uniquement le texte de l'étiquette de son bouton et enregistrez. Que se met à jour avec Fast Refresh ?",
    "options": [
      "La nouvelle étiquette apparaît et le compteur reste à 4",
      "Le compteur se réinitialise à 0 à chaque enregistrement",
      "Tout le navigateur se recharge parce que l'état a changé",
      "Fast Refresh refuse de mettre à jour les fichiers avec état"
    ],
    "correctIndex": 0,
    "explanation": "Fast Refresh préserve l'état compatible du composant tout en remplaçant le code de rendu modifié.",
    "docUrl": "https://react.dev/learn/start-a-new-react-project",
    "topics": [
      "vite",
      "state"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Dans le Profiler DevTools, vous cliquez une fois sur un bouton et inspectez la validation. Que révèle la liste des validations pour ce clic ?",
    "options": [
      "Uniquement le temps de réponse du serveur",
      "Le contenu de localStorage",
      "Quels composants se sont rendus dans cette validation et combien de temps la validation a pris",
      "Les calculs de spécificité CSS"
    ],
    "correctIndex": 2,
    "explanation": "Le Profiler enregistre les rendus validés et leurs durées, ce qui permet de voir le coût réel d'une interaction en mise à jour.",
    "docUrl": "https://react.dev/learn/react-developer-tools",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Un test attend screen.findByText('Ready') après le déclenchement d'un chargement. Pourquoi utiliser findBy plutôt que getBy immédiatement ?",
    "options": [
      "getBy ne peut jamais trouver de texte asynchrone",
      "findBy force un rendu côté serveur",
      "act est interdit avec les requêtes findBy",
      "findBy réessaie jusqu'à l'apparition de l'élément ou l'expiration du délai, gérant ainsi le rendu asynchrone"
    ],
    "correctIndex": 3,
    "explanation": "Les requêtes findBy* sondent avec une sémantique waitFor : elles tolèrent donc les mises à jour qui arrivent après le déclenchement.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "hooks"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "La saisie définit q directement et filtre les résultats dans startTransition. Juste après une frappe, qu'est-ce qui est cohérent à l'écran ?",
    "options": [
      "L'ancien q et les nouveaux résultats",
      "Le nouveau q et les résultats filtrés instantanément dans tous les cas",
      "Le nouveau q dans l'input et les résultats précédents toujours affichés",
      "Un repli Suspense remplaçant l'input"
    ],
    "correctIndex": 2,
    "explanation": "La saisie urgente se valide immédiatement pendant que le coûteux filtrage reste une transition non terminée.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "concurrent-react"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "q est passé de 'pen' à 'pencil', mais useDeferredValue(q) renvoie toujours 'pen' pendant un rendu occupé. Que contient le filtre de la liste différée ?",
    "options": [
      "Les éléments correspondant à pencil immédiatement",
      "Les éléments correspondant à pen, jusqu'à ce que la valeur différée rattrape pencil",
      "Aucun élément du tout",
      "Toute la liste non filtrée"
    ],
    "correctIndex": 1,
    "explanation": "La valeur différée rendue retarde sur la valeur urgente de l'input : le travail en aval continue donc avec l'ancien texte de recherche.",
    "docUrl": "https://react.dev/reference/react/useTransition",
    "topics": [
      "useTransition",
      "state"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Après setOpen(true) dans flushSync, le code lit listRef.current.scrollHeight. Quelle hauteur est mesurée ?",
    "options": [
      "La hauteur après la validation de la mise à jour d'ouverture, y compris les nouvelles lignes",
      "La hauteur avant le re-rendu de React",
      "Zéro jusqu'au prochain frame d'animation",
      "La hauteur rendue côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "flushSync valide la mise à jour de façon synchrone : les lectures ultérieures du DOM observent donc la disposition vidée.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "refs"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Un callback Promise.then définit count à 1 et label à 'done'. Quel résultat de validation unique React 18 affiche-t-il ?",
    "options": [
      "count 1 et label done ensemble après un seul rendu regroupé",
      "count se met à jour, label attend une autre validation",
      "Aucun ne se met à jour avant un timeout",
      "Une erreur due à la mise à jour dans des promesses"
    ],
    "correctIndex": 0,
    "explanation": "Le regroupement automatique regroupe les mises à jour planifiées dans le même callback de promesse en un seul rendu.",
    "docUrl": "https://react.dev/learn/queueing-a-series-of-state-updates",
    "topics": [
      "batching",
      "events"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Un App pur journalise 'render' dans son corps. Enveloppé dans StrictMode en développement, combien de logs de rendu surviennent pour le montage initial ?",
    "options": [
      "Un seul passage de rendu",
      "Deux passages de rendu sont journalisés avant une seule validation",
      "Zéro, StrictMode masque les logs de rendu",
      "Quatre passages en production"
    ],
    "correctIndex": 1,
    "explanation": "Le Strict Mode double l'appel des fonctions de rendu en développement pour révéler l'impureté, en abandonnant un résultat.",
    "docUrl": "https://react.dev/reference/react/StrictMode",
    "topics": [
      "strict-mode",
      "rendering"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Un callback ref React 19 renvoie () => console.log('bye'). Au démontage, qu'est-ce qui est journalisé ?",
    "options": [
      "bye, depuis la fonction de nettoyage renvoyée",
      "null, seule la convention d'appel avec null s'applique toujours",
      "Rien, les nettoyages sont avalés",
      "Une erreur pour le renvoi d'une fonction"
    ],
    "correctIndex": 0,
    "explanation": "React 19 exécute le nettoyage renvoyé par un callback ref au détachement, au lieu de compter uniquement sur l'appel du callback avec null.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Un callback ref en ligne journalise 'on' pour un nœud et 'off' pour null, sans nettoyage renvoyé. Le composant se re-rend avec une nouvelle identité de callback. Quelle séquence est journalisée autour de ce re-rendu ?",
    "options": [
      "on une seule fois au montage",
      "Rien, les changements d'identité sont ignorés",
      "off uniquement sans rattachement",
      "off puis on, lorsque React détache l'ancien callback et attache le nouveau"
    ],
    "correctIndex": 3,
    "explanation": "Lorsque l'identité du callback change, React appelle l'ancienne ref avec null et la nouvelle ref avec le nœud pendant la validation.",
    "docUrl": "https://react.dev/learn/referencing-values-with-refs",
    "topics": [
      "refs",
      "rendering"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Wrap utilise Children.only(props.children) autour de deux enfants span. Que se passe-t-il au rendu ?",
    "options": [
      "Il rend le premier span",
      "Il joint les deux spans",
      "React lève une erreur car Children.only attend exactement un enfant",
      "Il renvoie un tableau de deux éléments"
    ],
    "correctIndex": 2,
    "explanation": "Children.only affirme qu'il y a un seul nœud enfant et lève une erreur lorsqu'on lui donne zéro ou plusieurs enfants.",
    "docUrl": "https://react.dev/reference/react/Children",
    "topics": [
      "children",
      "components"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "L'objet handlers vaut { value: 'typed', onChange: save }. Le code rend <input value=\"fixed\" {...handlers} />. Qu'est-ce qui contrôle le champ ?",
    "options": [
      "Les props littérales antérieures gagnent toujours",
      "Les props étalées ultérieures, donc value vaut 'typed' et onChange vaut save",
      "React signale une erreur pour des sources de value dupliquées",
      "Le champ devient non contrôlé"
    ],
    "correctIndex": 1,
    "explanation": "L'ordre d'étalement compte : les attributs après l'étalement écrasent les antérieurs, et inversement lorsque l'ordre est inversé.",
    "docUrl": "https://react.dev/learn/passing-props-to-a-component",
    "topics": [
      "props",
      "forms"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Quel texte apparaît dans <div>{flag}{false}{'A'}{true}{'B'}</div> lorsque flag vaut true ?",
    "options": [
      "truefalseABtrue",
      "AB, parce que les enfants booléens ne rendent rien",
      "ABtrue",
      "Une erreur due au mélange de booléens"
    ],
    "correctIndex": 1,
    "explanation": "Les enfants true et false sont ignorés par le moteur de rendu, ne laissant que les enfants chaînes.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "jsx"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "items est vide et le code est <section>{items.length && <List />}</section>. Que contient la section ?",
    "options": [
      "Rien, parce que l'expression est falsy",
      "Uniquement le mot de repli empty",
      "Une erreur due à && avec des tableaux",
      "Le nombre 0 comme texte visible, parce que 0 est un enfant rendu"
    ],
    "correctIndex": 3,
    "explanation": "Lorsque l'opérande de gauche vaut 0, && s'évalue à 0 et React rend ce nombre au lieu de l'élément.",
    "docUrl": "https://react.dev/learn/conditional-rendering",
    "topics": [
      "conditional-rendering",
      "lists-and-keys"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Quel objet style produit opacity 0.5 et z-index 10 sans suffixes px ?\n\n```\n<div style={{ opacity: 0.5, zIndex: 10 }} />\n```",
    "options": [
      "Les deux deviennent 0.5px et 10px",
      "React traite opacity et zIndex comme des propriétés numériques sans unité",
      "React rejette les valeurs de style numériques",
      "Ils sont convertis en noms de classes"
    ],
    "correctIndex": 1,
    "explanation": "Les propriétés CSS sans unité connues acceptent des nombres nus dans les objets style React, tandis que les propriétés dimensionnelles gagnent automatiquement px.",
    "docUrl": "https://react.dev/learn/writing-markup-with-jsx",
    "topics": [
      "jsx",
      "components"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Un textarea contrôlé a value={bio} et onChange qui met à jour bio. L'utilisateur saisit 'a' puis 'b'. Qu'est-ce qui s'affiche dans l'aperçu lié à bio ?",
    "options": [
      "Uniquement b, parce que les valeurs contrôlées remplacent depuis les props",
      "ba, parce que les événements s'inversent",
      "Rien jusqu'à la perte de focus",
      "ab, accumulé via deux mises à jour d'état"
    ],
    "correctIndex": 3,
    "explanation": "Chaque frappe passe par onChange dans l'état, et le textarea contrôlé se re-rend avec la chaîne accumulée.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "controlled-components"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Un input de nom non contrôlé a ref={nameRef}. À la soumission, le gestionnaire lit nameRef.current.value. Si l'utilisateur a saisi 'Sam', qu'est-ce qui est enregistré ?",
    "options": [
      "La defaultValue initiale de '' toujours",
      "Une valeur d'état que React crée automatiquement",
      "Undefined parce que les refs ne peuvent pas être lues",
      "Sam, lu directement depuis le nœud DOM au moment de la soumission"
    ],
    "correctIndex": 3,
    "explanation": "Lire ref.current dans un gestionnaire d'événement obtient la valeur DOM en direct sans suivre chaque frappe dans l'état.",
    "docUrl": "https://react.dev/reference/react-dom/components/input",
    "topics": [
      "forms",
      "refs"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Des lignes Fragment avec clés contiennent chacune un Counter avec son propre compteur et sont réordonnées. Une ligne dont le Counter a atteint 7 passe de la deuxième à la première position. Où est le 7 ?",
    "options": [
      "Déplacé vers la ligne qui est deuxième après le tri",
      "Toujours dans le Counter de cette ligne, maintenant affiché en premier",
      "Perdu parce que les fragments réinitialisent l'état",
      "Copié vers l'autre Counter"
    ],
    "correctIndex": 1,
    "explanation": "Le fragment avec clé identifie l'instance de la ligne : l'état de son Counter descendant voyage donc à travers le réordonnancement.",
    "docUrl": "https://react.dev/learn/rendering-lists",
    "topics": [
      "lists-and-keys",
      "fragments"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "memo lit arePropsEqual(prev, next) { return prev.id === next.id; } et label passe de 'old' à 'new' avec le même id. Quelle étiquette le rendu sauté continue-t-il d'afficher ?",
    "options": [
      "new, parce que les comparaisons ne peuvent pas sauter les mises à jour",
      "Une erreur due aux comparaisons personnalisées",
      "Les deux étiquettes en alternance",
      "old, délibérément supprimé par la comparaison personnalisée"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer true déclare les props égales : React réutilise donc la sortie précédente et l'étiquette modifiée est ignorée par conception de cette comparaison.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "props"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "La valeur du Provider est useMemo(() => ({ theme }), [theme]) et un consommateur memo la lit. Un changement d'état sans rapport du provider re-rend le provider. Le consommateur memo renonce-t-il au rendu ?",
    "options": [
      "Non, le contexte force toujours les consommateurs lors des rendus du provider",
      "Oui, si ses propres props sont aussi égales, parce que la référence de la valeur du contexte est inchangée",
      "Il est démonté et remonté",
      "Uniquement en Strict Mode"
    ],
    "correctIndex": 1,
    "explanation": "Mémoïser la valeur du Provider préserve son identité à travers les rendus sans rapport, ce qui permet aux consommateurs mémoïsés de sauter le rendu.",
    "docUrl": "https://react.dev/learn/passing-data-deeply-with-context",
    "topics": [
      "context",
      "memoization"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Le parent stocke childElement = useMemo(() => <Badge />, []) et le passe dans le Wrapper memo. L'état du parent change deux fois. À quelle fréquence Badge se rend-il ?",
    "options": [
      "Une fois au montage, parce que Wrapper reçoit l'élément identique et renonce au rendu",
      "Trois fois, une fois par rendu du parent",
      "Deux fois à cause du Strict Mode uniquement",
      "Jamais après le montage en production"
    ],
    "correctIndex": 0,
    "explanation": "Préserver l'objet élément garde la prop children de Wrapper égale au sens de Object.is : memo peut donc sauter le sous-arbre.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "children"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "async Page attend une requête en base de données et renvoie <p>{title}</p> à côté d'un ClientButton. Quelle affirmation est vraie dans un framework RSC ?",
    "options": [
      "Page s'exécute dans le navigateur avec les credentials de la base de données",
      "ClientButton doit être importé côté serveur pour s'hydrater",
      "Page s'exécute côté serveur avec un accès direct aux données ; ClientButton gère l'interaction dans le navigateur",
      "Les deux composants ne s'exécutent que côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les Server Components récupèrent et rendent côté serveur, tandis que les feuilles clients marquées reçoivent des props et fournissent l'interactivité.",
    "docUrl": "https://react.dev/reference/rsc/server-components",
    "topics": [
      "server-components",
      "ssr"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "renderToString(<App />) rend App dont l'effet journalise 'effect'. Qu'est-ce qui est vrai du HTML renvoyé et du log ?",
    "options": [
      "L'effet journalise avant la production du HTML",
      "Le HTML est vide jusqu'à l'hydratation",
      "L'effet s'exécute deux fois",
      "Le HTML contient le balisage de App et l'effet ne s'exécute pas côté serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les effets sont des synchronisations côté client ; le rendu côté serveur produit du balisage sans valider les effets.",
    "docUrl": "https://react.dev/reference/react-dom/server",
    "topics": [
      "ssr",
      "useEffect"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Un test enveloppe un clic sur un compteur dans act(() => { fireEvent.click(button); }) puis affirme le texte 1. Pourquoi l'assertion réussit-elle de façon fiable ?",
    "options": [
      "fireEvent rend côté serveur",
      "Les assertions déclenchent l'hydratation",
      "React regroupe entre les fichiers de test",
      "act a vidé la mise à jour d'état du clic avant l'assertion"
    ],
    "correctIndex": 3,
    "explanation": "Envelopper les interactions dans act garantit que les mises à jour en attente et les effets se stabilisent avant que les assertions inspectent le DOM.",
    "docUrl": "https://react.dev/reference/react/act",
    "topics": [
      "testing",
      "batching"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Un input non contrôlé utilise key={userId} et defaultValue=''. L'utilisateur saisit 'hello', puis userId change. Que montre l'input remonté ?",
    "options": [
      "Un champ vide, parce que la nouvelle clé monte un nouvel input DOM",
      "hello conservé par le changement de defaultValue",
      "Une erreur due au changement de clés",
      "hello parce que les clés fusionnent les valeurs"
    ],
    "correctIndex": 0,
    "explanation": "Changer la clé crée une nouvelle instance d'input initialisée depuis defaultValue, en abandonnant le texte précédent possédé par le DOM.",
    "docUrl": "https://react.dev/learn/preserving-and-resetting-state",
    "topics": [
      "reconciliation",
      "forms"
    ]
  }
];
