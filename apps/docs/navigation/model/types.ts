/**
 * Each app declares its own unions, so a typo in a key fails the build. `icon` is optional: an app
 * that leaves it out accepts any icon string.
 */
export type NavApp = { condition: string; value: string; icon?: string };

/** The app's icon keys, or any string if its NavApp doesn't declare `icon`. */
export type NavIcon<App extends NavApp> = App extends {
  icon: infer I extends string;
}
  ? I
  : string;

export type Condition<App extends NavApp> =
  | { type: "key"; key: App["condition"] }
  | { type: "all"; conditions: readonly Condition<App>[] }
  | { type: "any"; conditions: readonly Condition<App>[] }
  | { type: "not"; condition: Condition<App> };

export type HideGate<App extends NavApp> = {
  type: "hide";
  unless: Condition<App>;
};
/** Keeps the node in place but disabled. What a disabled row says or offers is up to the app. */
export type DisableGate<App extends NavApp> = {
  type: "disable";
  unless: Condition<App>;
};
export type Gate<App extends NavApp> = HideGate<App> | DisableGate<App>;

export type Href<App extends NavApp> =
  | { type: "url"; url: string }
  | { type: "value"; key: App["value"] };

export type NavNode<App extends NavApp> =
  | {
      type: "group";
      id: string;
      label: string;
      icon?: NavIcon<App>;
      gates?: readonly HideGate<App>[];
      children: readonly NavNode<App>[];
    }
  | {
      type: "page";
      id: string;
      label: string;
      icon?: NavIcon<App>;
      gates?: readonly Gate<App>[];
      /** Relative to the app's base path, with [param] segments, unless `absolute`. */
      route: string;
      /** The route sits outside the app's base path (e.g. "/account"). */
      absolute?: true;
      /** Added to links, ignored when matching the active page. */
      query?: Record<string, string>;
      keywords?: readonly string[];
      children?: readonly NavNode<App>[];
    }
  | {
      type: "detail";
      id: string;
      fallbackLabel: string;
      /** Relative to the app's base path, like a page's, unless `absolute`. Not relative to the parent page. */
      route: string;
      absolute?: true;
    }
  | {
      type: "external";
      id: string;
      label: string;
      icon?: NavIcon<App>;
      gates?: readonly Gate<App>[];
      href: Href<App>;
    };

/** A panel is a top-level list of nodes the sidebar can show, keyed by any id (e.g. "workspace", "settings"). */
export type NavPanel<App extends NavApp> = {
  id: string;
  label: string;
  children: readonly NavNode<App>[];
};
export type NavTree<App extends NavApp> = readonly NavPanel<App>[];

// Stops at a widened `string` id: NavNode's children are NavNode again, so recursing would never end.
type NodeIds<Node> = Node extends { id: infer Id extends string }
  ? string extends Id
    ? string
    : | Id
      | (Node extends { children?: ArrayLike<infer Child> }
          ? NodeIds<Child>
          : never)
  : never;

/**
 * Every node id in a tree, details included. Only literal for a tree declared
 * `as const satisfies NavTree<App>`; a tree annotated as `NavTree<App>` gives `string`.
 */
export type NavId<Tree extends NavTree<NavApp>> = NodeIds<
  Tree[number]["children"][number]
>;
export type NavPanelId<Tree extends NavTree<NavApp>> = Tree[number]["id"];

// `Partial<Record<never, V>>` is `{}`, which accepts any keys. An index signature of `never` only accepts `{}`.
type KeyedRecord<K extends string, V> = [K] extends [never]
  ? Record<string, never>
  : Partial<Record<K, V>>;

export type NavConditions<App extends NavApp> = KeyedRecord<
  App["condition"],
  boolean
>;
export type NavValues<App extends NavApp> = KeyedRecord<
  App["value"],
  string | null | undefined
>;
export type NavContext<App extends NavApp> = {
  conditions: NavConditions<App>;
  values: NavValues<App>;
};

/** The key types a resolved tree carries. Each defaults to `string`. */
export type ResolvedNavKeys = { icon: string; id: string; panelId: string };
export type ResolvedNavKeysOf<App extends NavApp, Tree extends NavTree<App>> = {
  icon: NavIcon<App>;
  id: NavId<Tree>;
  panelId: NavPanelId<Tree>;
};

export type ResolvedNavNode<K extends ResolvedNavKeys = ResolvedNavKeys> =
  | {
      type: "group";
      id: K["id"];
      label: string;
      icon?: K["icon"];
      children: ResolvedNavNode<K>[];
    }
  | {
      type: "page";
      id: K["id"];
      label: string;
      icon?: K["icon"];
      route: string;
      absolute?: true;
      query?: Record<string, string>;
      keywords?: string[];
      children?: ResolvedNavNode<K>[];
      disabled?: true;
    }
  | {
      type: "detail";
      id: K["id"];
      fallbackLabel: string;
      route: string;
      absolute?: true;
    }
  | {
      type: "external";
      id: K["id"];
      label: string;
      icon?: K["icon"];
      href: string;
      disabled?: true;
    };

export type ResolvedNavPanel<K extends ResolvedNavKeys = ResolvedNavKeys> = {
  id: K["panelId"];
  label: string;
  children: ResolvedNavNode<K>[];
};
export type ResolvedNavTree<K extends ResolvedNavKeys = ResolvedNavKeys> =
  ResolvedNavPanel<K>[];
