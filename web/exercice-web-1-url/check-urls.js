const BASE_URL = 'https://example.com/blog/2026/article.html';
const relativeUrls = ['image.png', '/image.png', '../image.png', '?page=2', '#comments'];
for (const relative of relativeUrls) {
  console.log(relative + ' -> ' + new URL(relative, BASE_URL).href);
}
