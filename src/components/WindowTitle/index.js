/**
 * The name shown in a docs window's title bar.
 *
 * The title bar itself (ridges, close and zoom boxes) is drawn in CSS on the
 * docs container (see custom.css). This label is positioned against that
 * container, so it must be rendered as the container's direct child: the
 * DocItem/Layout and DocCategoryGeneratedIndexPage wrappers do that.
 */
export default function WindowTitle({ children }) {
  return (
    <span className="platinum-titlebar__name platinum-titlebar__name--docs" aria-hidden="true">
      {children}
    </span>
  );
}
