// The server for rianbutala.xyz.
//
// Run it with:  npm start
// Then open:    http://localhost:3000
//
// Where everything lives:
//   views/            the pages, written in EJS (HTML with a few <% %> tags)
//   content/projects  one markdown file per project
//   content/blog      one markdown file per blog post
//   public/           images, the resume, robots.txt, sitemap.xml (sent as-is)

const path = require('node:path');
const express = require('express');
const content = require('./load-content.js');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Send files from public/ exactly as they are, like /img/vesta.png or /resume.pdf.
// (On Vercel, files in public/ are sent before a request ever reaches this server.)
app.use(express.static(path.join(__dirname, 'public')));

// Let Vercel keep a copy of each page for a day, so it doesn't have to run
// this server for every visitor. Every new deploy starts with fresh copies.
app.use(function (req, res, next) {
  res.set('Cache-Control', 's-maxage=86400');
  next();
});


// ---------- Old and messy addresses ----------

// These pages were on the old site. Their content is on the home page now.
app.get('/about', function (req, res) {
  res.redirect(301, '/');
});
app.get('/contact', function (req, res) {
  res.redirect(301, '/#contact');
});

// removeEnding('/blog.html', '.html') gives '/blog'
function removeEnding(text, ending) {
  return text.slice(0, text.length - ending.length);
}

// Tidy up addresses so every page has exactly one:
//   /blog.html            ->  /blog
//   /projects/vesta.html  ->  /projects/vesta
//   /index.html           ->  /
//   /projects/            ->  /projects
app.use(function (req, res, next) {
  let tidyPath = req.path;

  if (tidyPath.endsWith('.html')) {
    tidyPath = removeEnding(tidyPath, '.html');
  }
  if (tidyPath === '/index') {
    tidyPath = '/';
  }
  if (tidyPath.endsWith('/') && tidyPath !== '/') {
    tidyPath = removeEnding(tidyPath, '/');
  }

  if (tidyPath === req.path) {
    // The address was already tidy, so carry on to the pages below.
    next();
  } else if (tidyPath.startsWith('//')) {
    // Something strange like "//example.com/". Don't redirect it: browsers
    // treat an address starting with "//" as a link to a different website.
    next();
  } else {
    res.redirect(301, tidyPath);
  }
});


// ---------- Pages ----------

app.get('/', function (req, res) {
  res.render('home', {posts: content.getAllBlogPosts()});
});

app.get('/projects', function (req, res) {
  res.render('projects', { projects: content.getFeaturedProjects() });
});

app.get('/other-projects', function (req, res) {
  res.render('other-projects', { projects: content.getOtherProjects() });
});

app.get('/projects/:slug', function (req, res, next) {
  const project = content.getProject(req.params.slug);
  if (project === null) {
    // There's no project with this name, so let the 404 page below handle it.
    next();
    return;
  }
  res.render('project', { project: project });
});

app.get('/blog', function (req, res) {
  res.render('blog', { posts: content.getAllBlogPosts() });
});


app.get('/blog/:slug', function (req, res, next) {
  const post = content.getBlogPost(req.params.slug);
  if (post === null) {
    // There's no post with this name, so let the 404 page below handle it.
    next();
    return;
  }
  // console.log(post)
  res.render('blog-post', { post: post });
});

// If nothing above matched, the page doesn't exist.
app.use(function (req, res) {
  res.status(404).render('404');
});


// ---------- Start ----------

const port = process.env.PORT || 3000;

app.listen(port, function () {
  console.log('serving on http://localhost:' + port);
});

// Vercel uses this to run the site.
module.exports = app;
