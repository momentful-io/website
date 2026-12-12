// The title and address of each specification come from its folder, src/date/<version>/.
function version(data) {
  const match = data.page.inputPath.match(
    /\/date\/(\d+\.\d+\.\d+)\/specification\.md$/,
  );
  if (!match) throw new Error(`Unexpected DATE page: ${data.page.inputPath}`);
  return match[1];
}

export default {
  layout: 'date.njk',
  eleventyComputed: {
    title: (data) => `DATE ${version(data)}`,
    permalink: (data) => `/date/${version(data)}/index.html`,
  },
};
