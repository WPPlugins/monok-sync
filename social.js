/* Optional social embed formatting. Loaded only when explicitly enabled. */
document.querySelectorAll('p').forEach(function (paragraph) {
  var match = paragraph.textContent.match(/https?:\/\/twitter\.com\/(?:#!\/)?(\w+)\/status(?:es)?\/(\d+)/g);
  if (!match) return;
  var blockquote = document.createElement('blockquote');
  blockquote.className = 'twitter-tweet';
  var link = document.createElement('a');
  link.href = match[0];
  link.textContent = 'View post';
  blockquote.appendChild(link);
  paragraph.replaceWith(blockquote);
});
