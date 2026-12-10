import type { SatteriProcessorOptions } from "@astrojs/markdown-satteri";
import remarkLinkCard from "remark-link-card-plus";

type MdastPlugin = NonNullable<SatteriProcessorOptions["mdastPlugins"]>[number];
type LinkCardOptions = Parameters<typeof remarkLinkCard>[0];
type MdastNode = { type: string; value?: string; children?: MdastNode[] };
type Transform = (tree: MdastNode) => Promise<unknown>;

/**
 * remark-link-card-plus を Sätteri で使うためのアダプター。
 * 元のプラグインは root 直下の段落だけを見て html ノードに置き換えるので、
 * 段落を1つだけ持つ root を作って渡し、置き換わったときだけ反映する。
 */
export function linkCard(options: LinkCardOptions): MdastPlugin {
  const transform = (
    remarkLinkCard as unknown as (options: LinkCardOptions) => Transform
  )(options);

  return {
    name: "link-card",
    async paragraph(node, ctx) {
      if (ctx.parent(node)?.type !== "root" || node.children.length !== 1) {
        return;
      }

      // Sätteri のノードは読み取り専用なので、複製を渡す
      const children: MdastNode[] = [
        { type: "paragraph", children: structuredClone([...node.children]) },
      ];
      await transform({ type: "root", children });

      const [result] = children;
      if (result.type === "html" && result.value) {
        ctx.replaceNode(node, { type: "html", value: result.value });
      }
    },
  };
}
