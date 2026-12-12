// Each folder src/date/<version>/ holds the unchanged files of one DATE release.
const specificationPage = /\/date\/\d+\.\d+\.\d+\/index\.html$/;

export function registerDate(config) {
  config.addPassthroughCopy('src/date/*/{contexts,vocab,schemas}/**');
  config.addPassthroughCopy('src/date/*/LICENSE');
  config.addPassthroughCopy({ 'src/date/.htaccess': 'date/.htaccess' });
  config.addTransform('date-anchors', function (content) {
    if (!specificationPage.test(this.page.outputPath ?? '')) return content;
    const seen = new Map();
    return content
      .replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (_, level, label) => {
        const base = label.replace(/<[^>]*>/g, '').toLowerCase()
          .replace(/[^\p{L}\p{N}_ -]/gu, '').replace(/ /g, '-');
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        const id = count ? `${base}-${count}` : base;
        return `<h${level} id="${id}">${label}</h${level}>`;
      })
      .replace(/(<h2 id="contents">[\s\S]*?)(?=<h2 id="1-introduction">)/,
        '<nav id="contents-list">$1</nav>')
      .replace('<pre><code class="language-text">', '<pre class="text"><code>');
  });
}
