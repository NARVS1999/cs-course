// Auto-builds the sidebar from window.LESSONS.
// Include this script in every lesson page (after lessons-data.js).
(function() {
  if (!window.LESSONS || !LESSONS.length) return;

  var sidebar = document.getElementById('lesson-sidebar');
  if (!sidebar) return;

  // Resolve relative path to lesson files based on current page location.
  // - Root (index.html)          → prepend "lessons/"
  // - Inside lessons/            → same directory (no prefix)
  // - Inside reference/ or other → prepend "../lessons/"
  function lessonPath(filename) {
    var path = window.location.pathname;
    var dirs = path.split('/');
    dirs.pop(); // remove filename

    // Check if we're inside a subdirectory
    if (dirs.length > 0) {
      var last = dirs[dirs.length - 1];
      if (last === 'lessons') return filename;
      if (last === 'reference' || last === 'learning-records') return '../lessons/' + filename;
    }
    return 'lessons/' + filename;
  }

  // Extract the current lesson ID from the filename.
  // Convention: filename starts with the ID followed by a dash,
  // e.g. "0001-lesson-name.html" → id "0001".
  var filename = window.location.pathname.split('/').pop() || '';
  var currentId = filename.split('-')[0];
  var currentIdx = -1;

  var html =
    '<div class="sidebar-section">' +
      '<div class="sidebar-header">Course</div>' +
      '<nav class="sidebar-nav"><ul>';

  for (var i = 0; i < LESSONS.length; i++) {
    var l = LESSONS[i];
    if (l.id === currentId) currentIdx = i;

    var cls = 'sidebar-link';
    if (l.id === currentId) cls += ' current';

    html +=
      '<li><a href="' + lessonPath(l.file) + '" class="' + cls + '">' +
        '<span class="sidebar-num">' + l.id + '</span>' +
        '<span class="sidebar-title">' + l.title + '</span>' +
      '</a></li>';
  }

  html +=
      '</ul></nav>' +
    '</div>';

  // "Next Up" box
  if (currentIdx >= 0 && currentIdx < LESSONS.length - 1) {
    var next = LESSONS[currentIdx + 1];
    html +=
      '<div class="sidebar-featured">' +
        '<div class="featured-label">Next Up</div>' +
        '<a href="' + lessonPath(next.file) + '" class="featured-link">' +
          next.id + ': ' + next.title +
        '</a>' +
      '</div>';
  }

  sidebar.innerHTML = html;
})();