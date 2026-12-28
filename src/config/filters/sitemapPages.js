// Only list indexable pages in sitemap.xml: drop anything marked `noindex`,
// and the blog index while it has no posts (it is noindexed in that state too).
function filterSitemapPages(pages, posts = []) {
	return pages.filter(
		(item) => !item.data.noindex && !(item.url === "/blog/" && posts.length === 0),
	);
}

module.exports = filterSitemapPages;
