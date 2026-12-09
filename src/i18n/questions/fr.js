// React questions (fr), from the standalone question bank.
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
    "question": "Quel élément ce composant rend-il ?\nfunction Badge() {\n  return <strong className=\"tag\">Ready</strong>;\n}",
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
    "question": "Que rend ce composant ?\nfunction Sum() {\n  return <p>{2 + 3}</p>;\n}",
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
    "question": "Qu'affiche <Greeting name=\"Ada\" /> avec ce composant ?\nfunction Greeting(props) {\n  return <h1>Hello, {props.name}</h1>;\n}",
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
    "question": "Quel est le texte initial rendu par ce composant ?\nfunction Counter() {\n  const [count, setCount] = useState(10);\n  return <span>{count}</span>;\n}",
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
    "question": "Après un clic sur le bouton, qu'affiche-t-il ?\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}",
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
    "question": "Qu'est-ce qui est rendu lorsque show vaut false ?\nfunction Note({ show }) {\n  return <div>{show && <p>Visible</p>}</div>;\n}",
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
    "question": "Quelle sortie est produite lorsque loggedIn vaut true ?\nfunction Status({ loggedIn }) {\n  return <p>{loggedIn ? \"In\" : \"Out\"}</p>;\n}",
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
    "question": "Quel texte apparaît dans la liste ?\nfunction List() {\n  return <ul>{[\"a\", \"b\"].map((x) => <li key={x}>{x}</li>)}</ul>;\n}",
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
    "question": "Que contient value après que l'utilisateur a tapé \"Z\" dans le champ vide ?\nfunction Field() {\n  const [value, setValue] = useState(\"\");\n  return <input value={value} onChange={(e) => setValue(e.target.value)} />;\n}",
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
    "question": "Que rend <Panel><b>Hi</b></Panel> avec ce Panel ?\nfunction Panel({ children }) {\n  return <section>{children}</section>;\n}",
    "options": [
      "Le texte littéral <b>Hi</b> dans un section",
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
    "question": "Combien d'éléments enveloppes DOM supplémentaires ce composant ajoute-t-il ?\nfunction Pair() {\n  return <><dt>A</dt><dd>1</dd></>;\n}",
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
    "question": "Qu'affiche ce Wrap pour <Wrap><a /><b /></Wrap> ?\nimport { Children } from \"react\";\nfunction Wrap(props) {\n  return <div>{Children.count(props.children)}</div>;\n}",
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
    "question": "Quel compteur est affiché après un clic ?\nfunction C() {\n  const [n, setN] = useState(0);\n  const go = () => { setN(c => c + 1); setN(c => c + 1); };\n  return <button onClick={go}>{n}</button>;\n}",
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
    "question": "Quand la ligne de journal est-elle émise ?\nfunction App() {\n  useEffect(() => { console.log(\"effect\"); }, []);\n  return <p>App</p>;\n}",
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
    "question": "Que devient le compteur affiché lorsque le bouton est cliqué ?\nfunction C() {\n  const r = useRef(0);\n  return <button onClick={() => { r.current += 1; }}>{r.current}</button>;\n}",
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
    "question": "À quelle fréquence compute est-il appelé entre les rendus ?\nfunction C({ a }) {\n  const v = useMemo(() => compute(a), [a]);\n  return <p>{v}</p>;\n}",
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
    "question": "Qu'est-ce qui reste référentiellement stable lorsque x est inchangé ?\nfunction C({ x }) {\n  const fn = useCallback(() => doThing(x), [x]);\n  return <button onClick={fn}>Go</button>;\n}",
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
    "question": "Qu'est-ce que state après un dispatch ?\nfunction reducer(s, a) {\n  return a === \"inc\" ? s + 1 : s;\n}\nfunction C() {\n  const [state, dispatch] = useReducer(reducer, 0);\n  return <button onClick={() => dispatch(\"inc\")}>{state}</button>;\n}",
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
    "question": "Qu'affiche Child sans Provider ?\nconst Ctx = createContext(\"light\");\nfunction Child() {\n  const theme = useContext(Ctx);\n  return <p>{theme}</p>;\n}",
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
    "question": "Que renvoie ce Hook personnalisé initialement ?\nfunction useToggle() {\n  const [on, setOn] = useState(false);\n  return [on, () => setOn(v => !v)];\n}",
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
    "question": "Quel avertissement React émet-il pour cette liste ?\nitems.map((x) => <li key=\"same\">{x}</li>)",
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
    "question": "Que se passe-t-il après l'envoi de ce formulaire ?\nfunction F() {\n  return <form onSubmit={(e) => e.preventDefault()}><button>Go</button></form>;\n}",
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
    "question": "Qu'est-ce qui est journalisé lorsque le bouton est cliqué une fois ?\nfunction C() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => { setN(1); console.log(n); }}>Click</button>;\n}",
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
    "question": "Qu'est-ce que user.name après cette mise à jour ?\n// user starts as { name: \"Ada\", age: 30 }\nsetUser({ ...user, name: \"Grace\" });",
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
    "question": "Combien d'éléments de liste sont rendus ?\n[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => <li key={n}>{n}</li>)",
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
    "question": "Quelle est la sortie rendue ?\nfunction Inner() { return <em>inner</em>; }\nfunction Outer() { return <div><Inner /></div>; }",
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
    "question": "Quel attribut DOM ce JSX produit-il ?\n<div className=\"box\" />",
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
    "question": "Quel style en ligne est appliqué ?\n<p style={{ color: \"red\", fontSize: 14 }}>Hi</p>",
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
    "question": "Le bouton est-il désactivé ?\n<button disabled={false}>Save</button>",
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
    "question": "Qu'apparaît-il dans le DOM ?\nfunction Nothing() {\n  return null;\n}",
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
    "question": "Quel est le rôle de la clé dans cet élément de liste ?\nitems.map(x => <Fragment key={x.id}><dt>{x.term}</dt><dd>{x.def}</dd></Fragment>)",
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
    "question": "Combien de fois l'initialiseur est-il appelé au premier rendu ?\nconst [value, setValue] = useState(() => expensive());",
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
    "question": "Que fait la fonction renvoyée ?\nfunction C() {\n  useEffect(() => {\n    const id = setInterval(tick, 1000);\n    return () => clearInterval(id);\n  }, []);\n  return null;\n}",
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
    "question": "À quoi inputRef.current fait-il référence après le montage ?\nfunction F() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}",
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
    "question": "Que doit fournir le parent pour que l'enfant puisse mettre à jour l'état partagé ?\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}",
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
    "question": "Que se passe-t-il avec ce champ ?\n<input value=\"fixed\" />",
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
    "question": "Quand l'enfant mémoïsé saute-t-il le nouveau rendu ?\nconst MemoChild = memo(Child);\n<MemoChild name=\"Ada\" />",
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
    "question": "Où le contenu de la modale est-il placé ?\nfunction Modal() {\n  return createPortal(<div>Hi</div>, document.body);\n}",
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
    "question": "En développement avec le Strict Mode, combien de fois cet effet s'exécute-t-il au montage ?\n<StrictMode><App /></StrictMode>\n// App calls useEffect(() => { ping(); }, [])",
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
    "question": "Combien de nouveaux rendus ce gestionnaire de clic provoque-t-il ?\nfunction C() {\n  const [a, setA] = useState(0);\n  const [b, setB] = useState(0);\n  return <button onClick={() => { setA(1); setB(1); }}>Go</button>;\n}",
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
    "question": "Quelle propriété s'applique à la valeur renvoyée par useId ?\nfunction F() {\n  const id = useId();\n  return <label htmlFor={id}>Name</label>;\n}",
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
    "question": "Qu'est-ce qui est journalisé après avoir tapé \"x\" dans le champ ?\n<input onChange={(e) => console.log(e.target.value)} />",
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
    "question": "Quelle ligne conserve son nœud DOM lorsque l'ordre change ?\nitems.map(item => <Row key={item.id} data={item} />)",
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
    "question": "Qu'est-ce qui est rendu lorsque user vaut null ?\nfunction Greet({ user }) {\n  return <div>{user ? user.name : null}</div>;\n}",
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
    "question": "À quelle fréquence cet effet s'exécute-t-il ?\nfunction C() {\n  useEffect(() => {\n    console.log(\"mounted\");\n  }, []);\n  return null;\n}",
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
    "question": "Pourquoi changer cette clé réinitialise-t-elle l'état du composant ?\n<Counter key={userId} />",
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
    "question": "Que prévient ce gestionnaire d'envoi ?\nfunction F() {\n  return <form onSubmit={(e) => { e.preventDefault(); save(); }}><button>Save</button></form>;\n}",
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
    "question": "Quel élément est rendu ?\nfunction F() {\n  const Tag = \"section\";\n  return <Tag className=\"box\">Hi</Tag>;\n}",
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
    "question": "Quelle est la valeur de la prop title sur le bouton ?\nfunction F() {\n  const props = { title: \"Save\", disabled: true };\n  return <button {...props}>Go</button>;\n}",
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
    "question": "Qu'est-ce qui est affiché avant et après un clic ?\nfunction App() {\n  const [n, setN] = useState(1);\n  return (\n    <>\n      <p>{n * 2}</p>\n      <button onClick={() => setN(n + 1)}>Next</button>\n    </>\n  );\n}",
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
    "explanation": "startTransition de useTransition marque les mises à jour comme non urgentes afin que React puisse les interrompre au profit de la saisie utilisateur. isPending indique le temps que cette transition est encore en cours.",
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
    "question": "Où faut-il placer l'état lorsque deux composants frères ont besoin de la même valeur ?",
    "options": [
      "Dans chaque frère indépendamment",
      "Dans leur parent commun le plus proche",
      "Dans une ref au niveau du module hors de React",
      "Dans un conteneur de portail"
    ],
    "correctIndex": 1,
    "explanation": "Remonter l'état place l'état partagé dans l'ancêtre commun le plus proche, qui transmet la valeur et une fonction de mise à jour vers le bas sous forme de props. Cela conserve une source de vérité unique.",
    "docUrl": "https://react.dev/learn/sharing-state-between-components",
    "topics": [
      "lifting-state",
      "state"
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
    "question": "Quelle est la fonction de hydrateRoot ?",
    "options": [
      "Il attache les gestionnaires d'événements React au balisage généré par le serveur",
      "Il supprime tout le balisage serveur et reconstruit le DOM depuis zéro",
      "Il sérialise l'arbre de composants en chaîne HTML",
      "Il crée un portail dans l'en-tête du document"
    ],
    "correctIndex": 0,
    "explanation": "hydrateRoot indique à React de prendre le contrôle du HTML serveur existant et d'y attacher les gestionnaires d'événements et l'état. Le balisage client doit correspondre au balisage serveur pour éviter les problèmes d'hydratation.",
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
    "question": "Que React Developer Tools peut-il inspecter ?",
    "options": [
      "Uniquement les styles CSS appliqués aux nœuds DOM",
      "L'arbre des composants, les props, l'état et les valeurs des hooks",
      "Uniquement la sortie finale du bundleur",
      "Uniquement les messages de console émis par l'application"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools affiche la hiérarchie des composants et permet d'inspecter les props, l'état et les hooks de chaque composant sélectionné. Le profileur enregistre également les durées de rendu.",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\nÀ partir de 0, quel texte apparaît après deux clics ?",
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
    "question": "function r(s, a) { return a === \"inc\" ? s + 1 : s; }\nfunction App() {\n  const [n, dispatch] = React.useReducer(r, 5);\n  return <button onClick={() => dispatch(\"inc\")}>{n}</button>;\n}\nQuel nombre est affiché après un clic ?",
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
    "question": "function App({ a, label }) {\n  const doubled = React.useMemo(() => a * 2, [a]);\n  return <p>{label}: {doubled}</p>;\n}\nSi a reste à 3 pendant que label change deux fois, combien de fois la fabrique du mémo s'exécute-t-elle sur les trois rendus ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\nAprès le passage de n de 0 à 1, quelle affirmation sur cb est vraie ?",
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
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <C.Provider value=\"dark\"><Child /></C.Provider>; }\nQuel texte Child rend-il ?",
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
    "question": "function useCounter() {\n  const [n, setN] = React.useState(0);\n  return [n, () => setN(n + 1)];\n}\nfunction App() {\n  const [n, inc] = useCounter();\n  return <button onClick={inc}>{n}</button>;\n}\nQu'est-ce qui est affiché après un clic ?",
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
    "question": "function Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nLorsque deux Field se rendent, quelle affirmation sur les ids est vraie ?",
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
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [list, setList] = React.useState([]);\n  return <button onClick={() => start(() => setList([1, 2]))}>{pending ? \"busy\" : list.length}</button>;\n}\nPendant que la transition est en attente, qu'est-ce que le bouton peut afficher ?",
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
    "question": "function App({ ok }) {\n  if (ok) {\n    const [n, setN] = React.useState(0);\n    return <p>{n}</p>;\n  }\n  return <p>none</p>;\n}\nQue se passe-t-il lorsque ok passe de true à false ?",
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
    "question": "function App() {\n  console.log(\"render\");\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nQuel est l'ordre dans la console lors du montage initial ?",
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
    "question": "function App() {\n  const [items, setItems] = React.useState([\"A\", \"B\"]);\n  return <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>;\n}\nAprès setItems([\"X\", \"A\", \"B\"]), que deviennent les nœuds DOM li ?",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  const click = () => { setA(1); setB(2); };\n  return <button onClick={click}>{a + b}</button>;\n}\nCombien de rendus un clic provoque-t-il dans React 18 ?",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setA(1); setB(2); }, 0); }, []);\n  return <p>{a + b}</p>;\n}\nCombien de rendus le timeout provoque-t-il dans React 18 ?",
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
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\nEnveloppé dans StrictMode, qu'est-ce qui est journalisé en développement lors du montage initial ?",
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
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nOù l'élément p est-il placé et par où ses événements de clic remontent-ils ?",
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
    "question": "class B extends React.Component {\n  state = { e: null };\n  static getDerivedStateFromError(e) { return { e }; }\n  render() { return this.state.e ? <p>fallback</p> : this.props.children; }\n}\nSi un enfant de B lève une erreur pendant le rendu, qu'est-ce qui apparaît ?",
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
    "question": "function App() {\n  const n = 0;\n  return <div>{n && <p>hi</p>}</div>;\n}\nQue contient le div ?",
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
    "question": "function App() {\n  return <ul>{[\"a\", \"b\"].map(x => <li>{x}</li>)}</ul>;\n}\nQuel message de console React émet-il ?",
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
    "question": "function App() {\n  return <><td>A</td><td>B</td></>;\n}\nQuel élément DOM supplémentaire ce rendu crée-t-il ?",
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
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\nAprès que l'utilisateur tape x, qu'est-ce qui est vrai ?",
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
    "question": "function App() {\n  return <form onSubmit={e => { e.preventDefault(); console.log(\"go\"); }}><button>Submit</button></form>;\n}\nQue se passe-t-il lors de l'envoi ?",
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
    "question": "function Child({ n }) { n = 5; return <p>{n}</p>; }\nfunction App() { return <Child n={1} />; }\nQu'est-ce que cela rend-il et qu'est-ce qui ne change pas ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(n + 1); setN(n + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nQuel nombre apparaît après un clic ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nQuel nombre apparaît après un clic ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { document.title = String(n); }, [n]);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\nQuand le corps de l'effet s'exécute-t-il ?",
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
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\nAprès deux clics, qu'est-ce qui est journalisé et affiché ?",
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
    "question": "function App() {\n  const [o, setO] = React.useState({ a: 1 });\n  return <button onClick={() => setO({ ...o, a: 2 })}>{o.a}</button>;\n}\nAprès un clic, qu'est-ce qui est vrai de l'état ?",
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
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\nAprès bascule de flag, child est-il journalisé à nouveau ?",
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
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  const value = { theme: \"dark\" };\n  return <C.Provider value={value}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\nQue se passe-t-il pour les consommateurs de C lors de la mise à jour d'état ?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>load</p>}><Lazy /></React.Suspense>;\n}\nPendant que le module Panel charge encore, qu'est-ce qui est affiché ?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nSi Panel.js n'exporte que export function Panel(), que se passe-t-il lorsque Lazy se rend ?",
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
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\nSi le HTML serveur et le balisage client diffèrent dans le contenu textuel, que fait React en développement ?",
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
    "question": "import { renderToString } from \"react-dom/server\";\nconst html = renderToString(<App />);\nQuelle affirmation sur cet appel est vraie ?",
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
    "question": "async function Page() {\n  const data = await fetch(\"/api\");\n  return <p>{String(data)}</p>;\n}\nQuelle affirmation sur Page en tant que Server Component est vraie ?",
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
    "question": "act(() => {\n  root.render(<App />);\n});\nQuel est l'objectif principal d'envelopper le rendu dans act dans les tests ?",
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
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  return <button onClick={() => startTransition(() => setPage(2))}>{page}</button>;\n}\nComment la mise à jour setPage(2) est-elle traitée ?",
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
    "question": "function App() {\n  return <button onClick={useFetch}>Load</button>;\n}\nfunction useFetch() {\n  const [d, setD] = React.useState(null);\n  return d;\n}\nQuel est le problème avec ce code ?",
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
    "question": "function App({ items }) {\n  return <ul>{items.map(x => <li key={React.useId()}>{x}</li>)}</ul>;\n}\nQu'est-ce qui ne va pas ici ?",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\nPourquoi ce motif d'input est-il déconseillé ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const cb = React.useCallback(() => n, []);\n  return <button onClick={() => setN(1)}>{String(cb())}</button>;\n}\nQu'affiche le bouton après le clic ?",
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
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\nÀ quelle fréquence la fabrique s'exécute-t-elle sur des rendus répétés ?",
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
    "question": "function App() {\n  const [s, dispatch] = React.useReducer(r, 0, () => 42);\n  return <p>{s}</p>;\n}\nQuelle est la valeur affichée initialement ?",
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
    "question": "const C = React.createContext(\"x\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\nQu'affiche Child ?",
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
    "question": "function Modal() { return ReactDOM.createPortal(<button>go</button>, document.body); }\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\nEn cliquant sur go, parent est-il journalisé ?",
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
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\nEnveloppé dans une frontière d'erreur, que se passe-t-il au clic ?",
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
    "question": "function App() {\n  const [n] = React.useState(() => { console.log(\"init\"); return 0; });\n  return <p>{n}</p>;\n}\nEn développement StrictMode, combien de fois init est-il journalisé au montage ?",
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
    "question": "function App() {\n  const [a, setA] = React.useState(0);\n  const [b, setB] = React.useState(0);\n  React.useEffect(() => { Promise.resolve().then(() => { setA(1); setB(2); }); }, []);\n  return <p>{a + b}</p>;\n}\nCombien de rendus le callback de promesse provoque-t-il dans React 18 ?",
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
    "question": "function App({ flag }) {\n  return flag ? <Counter /> : <span>off</span>;\n}\nLorsque flag passe de true à false, que devient l'état de Counter ?",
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
    "question": "function Child() { console.log(\"child\"); return <p>c</p>; }\nfunction App() { console.log(\"parent\"); return <Child />; }\nQu'est-ce qui est journalisé pendant la phase de rendu ?",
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
    "question": "function App() {\n  return <SlowList />;\n}\nSi SlowList se rend dans un startTransition, que React peut-il faire pendant ce rendu ?",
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
    "question": "Quelle API est indisponible dans un React Server Component ?",
    "options": [
      "useState",
      "async et await",
      "fetch",
      "La composition JSX"
    ],
    "correctIndex": 0,
    "explanation": "Les Server Components s'exécutent uniquement sur le serveur et ne peuvent pas utiliser d'état interactif ni d'effets. Ils peuvent être async, récupérer des données directement et composer du JSX.",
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
    "question": "Que peuvent inspecter les React Developer Tools ?",
    "options": [
      "Uniquement les règles CSS appliquées aux nœuds DOM",
      "L'arbre de composants, les props, l'état et les valeurs des hooks",
      "Uniquement la sortie finale du bundle de production",
      "Uniquement les messages de console émis par React"
    ],
    "correctIndex": 1,
    "explanation": "React Developer Tools affiche la hiérarchie des composants et permet d'inspecter props, état et hooks. Son profileur enregistre les durées de rendu pour le travail de performance.",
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
    "question": "Quand React préserve-t-il l'état d'un composant pendant la réconciliation ?",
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
    "question": "Pourquoi le nom d'un composant personnalisé doit-il commencer par une majuscule en JSX ?",
    "options": [
      "Les noms en majuscule sont requis pour que les Hooks fonctionnent",
      "Les balises en minuscules sont traitées comme des éléments hôtes intrinsèques",
      "JavaScript interdit les noms de fonction en minuscules",
      "React ne prend en charge que les noms de classes CSS en majuscule"
    ],
    "correctIndex": 1,
    "explanation": "JSX traite les balises en minuscules comme des éléments hôtes tels que div. Les balises en majuscule sont résolues comme des liaisons de composants dans la portée.",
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
    "question": "Quand la fonction de nettoyage d'un useEffect s'exécute-t-elle ?",
    "options": [
      "Avant que l'effet ne s'exécute à nouveau après un changement de dépendances et au démontage",
      "Immédiatement après le corps de l'effet sur le même commit",
      "Pendant la phase de rendu avant le commit",
      "Uniquement lorsque l'onglet du navigateur est fermé"
    ],
    "correctIndex": 0,
    "explanation": "Le nettoyage s'exécute avant que React ne réexécute un effet dont les dépendances ont changé et une fois au démontage. Il permet de libérer les abonnements, les timers et les listeners.",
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
    "explanation": "createPortal change la destination DOM mais garde l'enfant dans le même arbre React. Le bouillonnement d'événements et le contexte suivent donc la hiérarchie React.",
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
    "explanation": "preventDefault annule l'action par défaut du navigateur, telle qu'une navigation complète de page à l'envoi. stopPropagation est l'API pour arrêter le bouillonnement d'événements React.",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\nPendant que le module est en attente, quel texte est affiché ?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Widget\"));\nSi Widget.js n'a que export function Widget() {}, que se passe-t-il lorsque Lazy se rend ?",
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
    "question": "const C = React.createContext(null);\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <C.Provider value={{ n }}><button onClick={() => setN(1)}>{n}</button></C.Provider>;\n}\nQue se passe-t-il pour les consommateurs lorsque le bouton est cliqué ?",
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
    "question": "const C = React.createContext(\"guest\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() { return <Child />; }\nQuel texte est rendu ?",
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
    "question": "function App() {\n  const r = React.useRef(0);\n  const click = () => { r.current += 1; console.log(r.current); };\n  return <button onClick={click}>{r.current}</button>;\n}\nAprès deux clics, qu'est-ce qui est journalisé et montré ?",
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
    "question": "function App() {\n  const setNode = node => console.log(node ? \"attached\" : \"detached\");\n  return <p ref={setNode}>hi</p>;\n}\nQu'est-ce que le montage initial journalise ?",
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
    "question": "function Parent() {\n  const [n, setN] = React.useState(1);\n  return <><Child n={n} onAdd={() => setN(n + 1)} /><p>total {n}</p></>;\n}\nfunction Child({ n, onAdd }) { return <button onClick={onAdd}>{n}</button>; }\nAprès un clic, qu'est-ce qui est affiché ?",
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
    "question": "function App() {\n  const [v, setV] = React.useState(\"\");\n  return <input value={v} onChange={e => setV(e.target.value)} />;\n}\nAprès que l'utilisateur tape z, qu'est-ce qui est vrai ?",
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
    "question": "function App() {\n  const [s, setS] = React.useState({ user: { name: \"A\" } });\n  return <button onClick={() => setS({ ...s, user: { ...s.user, name: \"B\" } })}>{s.user.name}</button>;\n}\nAprès un clic, quel texte apparaît ?",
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
    "question": "const C = React.memo(function C({ n }) { console.log(\"child\"); return <p>{n}</p>; });\nfunction App() {\n  const [flag, setFlag] = React.useState(false);\n  return <><C n={1} /><button onClick={() => setFlag(true)}>{String(flag)}</button></>;\n}\nAprès bascule de flag, child est-il journalisé à nouveau ?",
    "options": [
      "Oui, car chaque rendu du parent re-rend les enfants",
      "Oui, car memo ne fonctionne que dans les composants de classe",
      "Non, car le fragment remonte l'enfant",
      "Non, car la prop n est superficiellement égale"
    ],
    "correctIndex": 3,
    "explanation": "React.memo compare les nouvelles props aux props précédentes. Comme n vaut toujours 1, React ignore le rendu de l'enfant et aucun journal n'apparaît.",
    "docUrl": "https://react.dev/reference/react/memo",
    "topics": [
      "memoization",
      "rendering"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "function App() {\n  const v = React.useMemo(() => ({ x: 1 }), [{ x: 1 }]);\n  return <p>{v.x}</p>;\n}\nÀ quelle fréquence la fabrique s'exécute-t-elle sur des rendus répétés ?",
    "options": [
      "Une fois seulement",
      "Jamais",
      "Tous les deux rendus",
      "À chaque rendu car l'objet de dépendance est nouveau à chaque fois"
    ],
    "correctIndex": 3,
    "explanation": "Le tableau de dépendances contient un littéral d'objet frais à chaque rendu. Il n'est jamais égal selon Object.is à l'objet précédent, donc useMemo recalcule.",
    "docUrl": "https://react.dev/reference/react/useMemo",
    "topics": [
      "useMemo",
      "memoization"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "function App() {\n  const [pending, start] = React.useTransition();\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => start(() => setN(1))}>{pending ? \"wait\" : n}</button>;\n}\nPendant la mise à jour en attente, qu'est-ce que le bouton peut afficher ?",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [, start] = React.useTransition();\n  return <input value={q} onChange={e => start(() => setQ(e.target.value))} />;\n}\nPourquoi ce motif d'input est-il déconseillé ?",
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
    "question": "import { renderToString } from \"react-dom/server\";\nfunction App() {\n  React.useEffect(() => console.log(\"effect\"), []);\n  return <p>hi</p>;\n}\nconst html = renderToString(<App />);\nQu'est-ce qui est vrai ?",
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
    "question": "function App() {\n  const [n] = React.useState(() => Math.random());\n  return <p>{n}</p>;\n}\nhydrateRoot(document.getElementById(\"root\"), <App />);\nQue peut-il se passer en développement ?",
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
    "question": "async function Page() {\n  const res = await fetch(\"/api/user\");\n  const user = await res.json();\n  return <p>{user.name}</p>;\n}\nQuelle affirmation est vraie pour Page en tant que Server Component ?",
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
    "question": "'use client';\nfunction Counter() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(1)}>{n}</button>;\n}\nQue permet la directive ?",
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
    "question": "import { renderToPipeableStream } from \"react-dom/server\";\nconst stream = renderToPipeableStream(<App />);\nstream.pipe(res);\nQue fournit cette API ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\nDans le Profiler de React DevTools, qu'est-ce qui peut être observé après avoir cliqué sur le bouton ?",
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
    "question": "act(() => {\n  root.render(<App />);\n});\nassert(document.body.textContent.includes(\"ready\"));\nPourquoi act est-il utilisé avant l'assertion ?",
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
    "question": "function App() {\n  return <React.Suspense fallback={<p>outer</p>}>\n    <div>\n      <React.Suspense fallback={<p>inner</p>}><Child /></React.Suspense>\n    </div>\n  </React.Suspense>;\n}\nSi Child suspend, quel fallback est le plus proche ?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Panel\"));\nfunction App() {\n  return <React.Suspense fallback={null}><Lazy /></React.Suspense>;\n}\nQu'est-ce qui déclenche l'import dynamique ci-dessus ?",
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
    "question": "function App() {\n  const inputRef = React.useRef(null);\n  return <><input ref={inputRef} /><button onClick={() => inputRef.current.focus()}>Focus</button></>;\n}\nQue se passe-t-il au clic ?",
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
    "question": "function App({ show }) {\n  return show ? <p ref={n => console.log(n ? \"on\" : \"off\")}>hi</p> : null;\n}\nSi show passe de true à false, qu'est-ce qui est journalisé pendant le commit ?",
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
    "question": "function App() {\n  const [text, setText] = React.useState(\"\");\n  return <>\n    <Mirror value={text} />\n    <input value={text} onChange={e => setText(e.target.value)} />\n  </>;\n}\nAprès avoir tapé a dans l'input, que reçoit Mirror ?",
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
    "question": "function App() {\n  const [on, setOn] = React.useState(false);\n  return <input type=\"checkbox\" checked={on} onChange={e => setOn(e.target.checked)} />;\n}\nAprès que l'utilisateur coche la case, qu'est-ce qui est vrai ?",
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
    "question": "function App() {\n  const [tags, setTags] = React.useState([\"a\", \"b\"]);\n  return <button onClick={() => setTags(tags.filter(t => t !== \"a\"))}>{tags.join(\",\")}</button>;\n}\nAprès un clic, quel texte apparaît ?",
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
    "question": "const Row = React.memo(function Row({ onClick }) { console.log(\"row\"); return <button onClick={onClick}>go</button>; });\nfunction App() {\n  const [n, setN] = React.useState(0);\n  return <><Row onClick={() => setN(1)} /><p>{n}</p></>;\n}\nAprès le changement de n, row est-il journalisé à nouveau ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const read = React.useCallback(() => n, [n]);\n  return <button onClick={() => setN(1)}>{String(read())}</button>;\n}\nAprès un clic, qu'est-ce qui est affiché et que devient read ?",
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
    "question": "async function Page() {\n  return <ClientButton label=\"save\" />;\n}\nSi ClientButton est un Client Component, qu'est-ce qui doit être vrai ?",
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
    "question": "import { renderToString } from \"react-dom/server\";\nfunction Field() {\n  const id = React.useId();\n  return <label htmlFor={id}>Name</label>;\n}\nconst html = renderToString(<Field />);\nPourquoi useId est-il utile ici ?",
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
    "question": "hydrateRoot(document.getElementById(\"root\"), <App />);\nfunction App() {\n  return <button onClick={() => console.log(\"click\")}>go</button>;\n}\nQu'ajoute hydrateRoot au balisage existant ?",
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
    "question": "await act(async () => {\n  Promise.resolve().then(() => setReady(true));\n});\nassert(screen.getByText(\"ready\"));\nPourquoi act async est-il utilisé ?",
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
    "question": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [list, setList] = React.useState([]);\n  return <input value={q} onChange={e => { setQ(e.target.value); startTransition(() => setList(bigList(e.target.value))); }} />;\n}\nPourquoi garder setQ hors de la transition ?",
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
    "question": "function App() {\n  const [page, setPage] = React.useState(1);\n  const [pending, start] = React.useTransition();\n  return <button onClick={() => start(() => setPage(2))}>{pending ? \"busy\" : page}</button>;\n}\nPendant que busy est affiché, quel contenu de page peut encore être validé ?",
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
    "question": "function Card({ title }) {\n  const [open, setOpen] = React.useState(false);\n  return <button onClick={() => setOpen(true)}>{open ? title : \"closed\"}</button>;\n}\nQue React DevTools peut-il montrer pour Card ?",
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
    "question": "function App() {\n  return <h1>v1</h1>;\n}\nVous modifiez le texte renvoyé en v2 pendant que le serveur de développement Vite tourne.\nQue se passe-t-il habituellement ?",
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
    "question": "function App() {\n  return <p>hello</p>;\n}\nLorsque Vite build cette app pour la production, qu'est-ce qui est produit ?",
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
    "question": "function Modal() {\n  return ReactDOM.createPortal(<p>hi</p>, document.body);\n}\nfunction App() {\n  return <div onClick={() => console.log(\"parent\")}><Modal /></div>;\n}\nEn cliquant sur hi, parent est-il journalisé ?",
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
    "question": "function App() {\n  return <button onClick={() => { throw new Error(\"x\"); }}>go</button>;\n}\nEnveloppé dans une frontière d'erreur, que se passe-t-il au clic ?",
    "options": [
      "La frontière rend son repli",
      "React journalise un avertissement et continue normalement",
      "Le clic est ignoré",
      "L'erreur n'est pas interceptée par la frontière"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières d'erreur n'interceptent pas les erreurs levées dans les gestionnaires d'événements. L'erreur doit être gérée localement avec try et catch.",
    "docUrl": "https://react.dev/reference/react/Component",
    "topics": [
      "error-boundaries",
      "events"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "function Bad() { throw new Error(\"boom\"); }\nclass B extends React.Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>fallback</p> : this.props.children; }\n}\nRendre Bad dans B montre quoi ?",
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
    "question": "function App() {\n  console.log(\"render\");\n  return <p>hi</p>;\n}\nEnveloppé dans StrictMode, combien de fois render journalise-t-il au montage initial en développement ?",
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
    "question": "function App() {\n  React.useEffect(() => {\n    console.log(\"mount\");\n    return () => console.log(\"cleanup\");\n  }, []);\n  return null;\n}\nEn développement StrictMode, qu'est-ce qui est journalisé au montage initial ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => { setTimeout(() => { setN(1); setN(2); }, 0); }, []);\n  return <p>{n}</p>;\n}\nCombien de rendus le timeout provoque-t-il dans React 18 ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  const click = () => { setN(x => x + 1); setN(x => x + 1); };\n  return <button onClick={click}>{n}</button>;\n}\nQuel nombre apparaît après un clic ?",
    "options": [
      "0",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Les updaters fonctionnels reçoivent la valeur mise en file d'attente la plus récente. Les deux incréments se composent, donc le nombre affiché final est 2.",
    "docUrl": "https://react.dev/reference/react/useState",
    "topics": [
      "state",
      "batching"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "function App() {\n  return <React.Suspense fallback={<p>loading</p>}><Profile /></React.Suspense>;\n}\nAu montage initial, Profile lit une promesse en attente. Qu'est-ce qui est rendu ?",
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
    "question": "const Lazy = React.lazy(() => import(\"./Chart\"));\nfunction App() {\n  return <React.Suspense fallback={<p>loading</p>}><Lazy /></React.Suspense>;\n}\nAprès la résolution de l'import, qu'est-ce que Suspense rend ?",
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
    "question": "const C = React.createContext(\"light\");\nfunction Child() { return <p>{React.useContext(C)}</p>; }\nfunction App() {\n  return <C.Provider value=\"dark\"><Child /><C.Provider value=\"blue\"><Child /></C.Provider></C.Provider>;\n}\nQuels deux textes sont rendus ?",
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
    "question": "function Item({ id }) {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => setN(n + 1)}>{id}:{n}</button>;\n}\nfunction App({ ids }) {\n  return <>{ids.map(id => <Item key={id} id={id} />)}</>;\n}\nSi les ids sont réordonnés, que devient l'état de chaque Item ?",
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
    "question": "function App() {\n  const [n, setN] = React.useState(0);\n  return <button onClick={() => startTransition(() => setN(1))}>{n}</button>;\n}\nDans un test, qu'est-ce qui devrait envelopper le clic et stabiliser la transition ?",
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
  }
];
