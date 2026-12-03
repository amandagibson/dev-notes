// Wraps Docusaurus's note layout to put the note's name in the window title bar.
// Uses the sidebar label when there is one, so the title bar matches the sidebar.
import Layout from "@theme-original/DocItem/Layout";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import WindowTitle from "@site/src/components/WindowTitle";

export default function LayoutWrapper(props) {
  const { metadata, frontMatter } = useDoc();
  return (
    <>
      <WindowTitle>{frontMatter.sidebar_label ?? metadata.title}</WindowTitle>
      <Layout {...props} />
    </>
  );
}
