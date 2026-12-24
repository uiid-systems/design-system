import type {
  Condition,
  Gate,
  Href,
  NavApp,
  NavConditions,
  NavContext,
  NavNode,
  NavPanel,
  NavTree,
  NavValues,
  ResolvedNavKeysOf,
  ResolvedNavNode,
  ResolvedNavTree,
} from "./types";

/** Reads only the record's own keys, so nothing inherited counts as a condition or value the server sent. */
function own(record: object, key: string): unknown {
  return Object.hasOwn(record, key)
    ? (record as Record<string, unknown>)[key]
    : undefined;
}

/** `undefined` is unknown: the condition depends on a key the context doesn't set to `true` or `false`. */
type Truth = boolean | undefined;

/**
 * Three-valued, so a key the server forgot to send can't open a gate through `not`: `not(unknown)`
 * stays unknown, and a gate only passes when its condition is definitely `true`.
 */
function evaluate<App extends NavApp>(
  condition: Condition<App>,
  conditions: NavConditions<App>,
): Truth {
  switch (condition.type) {
    case "key": {
      const value = own(conditions, condition.key);
      return value === true || value === false ? value : undefined;
    }
    case "not": {
      const value = evaluate(condition.condition, conditions);
      return value === undefined ? undefined : !value;
    }
    case "all": {
      let result: Truth = true;
      for (const part of condition.conditions) {
        const value = evaluate(part, conditions);
        if (value === false) return false;
        if (value === undefined) result = undefined;
      }
      return result;
    }
    case "any": {
      let result: Truth = false;
      for (const part of condition.conditions) {
        const value = evaluate(part, conditions);
        if (value === true) return true;
        if (value === undefined) result = undefined;
      }
      return result;
    }
  }
}

function passes<App extends NavApp>(
  gate: Gate<App>,
  conditions: NavConditions<App>,
): boolean {
  return evaluate(gate.unless, conditions) === true;
}

type NavNodes<App extends NavApp> = NavPanel<App>["children"];
type Gates<App extends NavApp> = Extract<
  NavNode<App>,
  { type: "page" }
>["gates"];

function fails<App extends NavApp>(
  type: Gate<App>["type"],
  gates: Gates<App>,
  conditions: NavConditions<App>,
): boolean {
  return (
    gates?.some((gate) => gate.type === type && !passes(gate, conditions)) ??
    false
  );
}

function resolveHref<App extends NavApp>(
  href: Href<App>,
  values: NavValues<App>,
): string | undefined {
  if (href.type === "url") return href.url;
  const value = own(values, href.key);
  return typeof value === "string" && value !== "" ? value : undefined;
}

function resolveNode<App extends NavApp>(
  node: NavNode<App>,
  context: NavContext<App>,
): ResolvedNavNode | undefined {
  const { conditions } = context;

  switch (node.type) {
    case "detail":
      return {
        type: "detail",
        id: node.id,
        fallbackLabel: node.fallbackLabel,
        route: node.route,
        ...(node.absolute && { absolute: true }),
      };

    case "group": {
      if (fails("hide", node.gates, conditions)) return undefined;
      const children = resolveNodes(node.children, context);
      // Details aren't shown in the sidebar, so a group of only details would render as an empty heading.
      if (!children.some((child) => child.type !== "detail")) return undefined;
      return {
        type: "group",
        id: node.id,
        label: node.label,
        ...(node.icon !== undefined && { icon: node.icon }),
        children,
      };
    }

    case "page": {
      if (fails("hide", node.gates, conditions)) return undefined;
      const disabled = fails("disable", node.gates, conditions);
      // Nothing under a disabled page is reachable, from the sidebar, Cmd+K or active-page matching.
      const children =
        disabled || !node.children ? [] : resolveNodes(node.children, context);
      return {
        type: "page",
        id: node.id,
        label: node.label,
        ...(node.icon !== undefined && { icon: node.icon }),
        route: node.route,
        ...(node.absolute && { absolute: true }),
        ...(node.query && { query: { ...node.query } }),
        ...(node.keywords && { keywords: [...node.keywords] }),
        ...(children.length > 0 && { children }),
        ...(disabled && { disabled: true }),
      };
    }

    case "external": {
      if (fails("hide", node.gates, conditions)) return undefined;
      const href = resolveHref(node.href, context.values);
      if (href === undefined) return undefined;
      return {
        type: "external",
        id: node.id,
        label: node.label,
        ...(node.icon !== undefined && { icon: node.icon }),
        href,
        ...(fails("disable", node.gates, conditions) && { disabled: true }),
      };
    }
  }
}

function resolveNodes<App extends NavApp>(
  nodes: NavNodes<App>,
  context: NavContext<App>,
): ResolvedNavNode[] {
  return nodes.flatMap((node) => resolveNode(node, context) ?? []);
}

/**
 * Returns the resolver for one app. It's curried because TypeScript can't infer `App` from the
 * arguments and has no partial type-argument inference: a single `resolveNav<App, Tree>` call would
 * fall back to `NavApp`, accept unknown context keys and widen the resolved ids and icons to `string`.
 *
 * The resolver fails closed:
 * - A hide gate that doesn't pass drops the node and everything under it. Hide beats disable.
 * - A disable gate that doesn't pass keeps the node in place with `disabled: true` and drops its children.
 * - A condition key that's missing or not a boolean is unknown, and an unknown condition never passes a gate.
 * - An external whose value is missing, `null` or `""` is dropped.
 * - A group left with no visible children is dropped. A panel stays, even when empty.
 */
export function createResolveNav<App extends NavApp>() {
  return <const Tree extends NavTree<App>>(
    tree: Tree,
    context: NavContext<App>,
  ): ResolvedNavTree<ResolvedNavKeysOf<App, Tree>> =>
    tree.map((panel) => ({
      id: panel.id,
      label: panel.label,
      children: resolveNodes(panel.children, context),
    })) as ResolvedNavTree<ResolvedNavKeysOf<App, Tree>>;
}
