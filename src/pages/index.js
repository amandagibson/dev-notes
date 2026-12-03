import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useAllDocsData } from "@docusaurus/plugin-content-docs/client";
import Layout from "@theme/Layout";
import Stars from "@site/src/components/Stars";
import styles from "./index.module.css";

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Each top-level folder in docs/ becomes a folder icon on the desktop window,
// linking to that folder's generated index page (or its first note if it has none).
function useCategories() {
  const version = useAllDocsData().default.versions[0];
  // Generated category index pages are listed alongside the notes, with ids like "/category/git".
  const indexPages = version.docs.filter((doc) => doc.id.startsWith("/"));
  const notes = version.docs.filter((doc) => !doc.id.startsWith("/"));

  const byFolder = new Map();
  for (const note of notes) {
    const [folder, rest] = note.id.split("/");
    if (!rest) continue;
    if (!byFolder.has(folder)) byFolder.set(folder, []);
    byFolder.get(folder).push(note);
  }

  const categories = [...byFolder].map(([label, folderNotes]) => ({
    label,
    count: folderNotes.length,
    to:
      indexPages.find((page) => page.id === `/category/${slug(label)}`)?.path ??
      folderNotes[0].path,
  }));
  const start = version.sidebars?.docsSidebar?.link?.path ?? categories[0]?.to;
  return { categories, total: notes.length, start };
}

function FolderIcon() {
  return (
    <svg className={styles.folderIcon} viewBox="0 0 40 32" aria-hidden="true">
      <path d="M1 5h14l3 3h21v23H1z" fill="#a9b6ef" stroke="#223" strokeWidth="1.2" />
      <path d="M1 11h38v20H1z" fill="#c8d0f7" stroke="#223" strokeWidth="1.2" />
    </svg>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const { categories, total, start } = useCategories();

  return (
    <Layout description={siteConfig.tagline}>
      <main className={styles.desktop}>
        <Stars />
        <div className="platinum-window">
          <div className="platinum-titlebar">
            <span className="platinum-titlebar__name">{siteConfig.title}</span>
          </div>
          <div className="platinum-infobar">
            <span>{categories.length} items</span>
            <span>{total} notes</span>
          </div>
          <div className={`platinum-pane ${styles.pane}`}>
            <h1 className={styles.title}>{siteConfig.title}</h1>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <ul className={styles.folders}>
              {categories.map(({ label, count, to }) => (
                <li key={label}>
                  <Link className={styles.folder} to={to} title={`${count} notes`}>
                    <FolderIcon />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <Link className="platinum-button platinum-button--default" to={start}>
                Open Docs
              </Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
