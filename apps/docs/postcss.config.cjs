const path = require("node:path");

const NAVIGATION = path.join(__dirname, "navigation") + path.sep;

/**
 * Wraps the sidebar's CSS modules in UIID's component layer, the layer they
 * were written to share with the components they style, so style props still
 * beat them. Existing `@layer` blocks stay at the top level. The app's own
 * CSS is left unlayered.
 */
const layerNavigation = {
  postcssPlugin: "layer-navigation",
  Once(root, { AtRule, result }) {
    const from = result.opts.from;
    if (!from || !from.startsWith(NAVIGATION)) return;

    const layer = new AtRule({ name: "layer", params: "uiid.components" });
    for (const node of root.nodes.slice()) {
      if (node.type === "atrule" && node.name === "layer") continue;
      node.remove();
      layer.append(node);
    }
    if (layer.nodes?.length) root.append(layer);
  },
};

module.exports = { plugins: [layerNavigation] };
