// Wraps Docusaurus's section index page to put the section's name in the window title bar.
import DocCategoryGeneratedIndexPage from "@theme-original/DocCategoryGeneratedIndexPage";
import WindowTitle from "@site/src/components/WindowTitle";

export default function DocCategoryGeneratedIndexPageWrapper(props) {
  return (
    <>
      <WindowTitle>{props.categoryGeneratedIndex.title}</WindowTitle>
      <DocCategoryGeneratedIndexPage {...props} />
    </>
  );
}
