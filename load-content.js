// Reads the projects and blog posts out of the markdown files in content/.
//
// Every markdown file starts with some settings between two "---" lines,
// and the rest of the file is the page itself, written in markdown:
//
//   ---
//   title: Vesta, surveillance engine
//   source: https://github.com/flappybird1084/vesta
//   ---
//
//   Vesta is a single-page Flask app that...
//
// The files are read again every time someone loads a page. That's slower
// than it needs to be, but it's simple, and edits show up without a restart.

const fs = require('node:fs');
const path = require('node:path');
const { marked } = require('marked');

const PROJECTS_FOLDER = path.join(__dirname, 'content', 'projects');
const BLOG_FOLDER = path.join(__dirname, 'content', 'blog');


// ---------- Projects ----------

// Every project, sorted by the "order:" setting in its file (1 comes first).
function getAllProjects() {
  const projects = readAllMarkdownFiles(PROJECTS_FOLDER);
  projects.sort(function (a, b) {
    // A negative answer puts a first, a positive answer puts b first.
    return Number(a.order) - Number(b.order);
  });
  return projects;
}

// The projects with "featured: yes". These go on /projects.
function getFeaturedProjects() {
  const featured = [];
  for (const project of getAllProjects()) {
    if (project.featured === 'yes') {
      featured.push(project);
    }
  }
  return featured;
}

// All the other projects. These go on /other-projects.
function getOtherProjects() {
  const others = [];
  for (const project of getAllProjects()) {
    if (project.featured !== 'yes') {
      others.push(project);
    }
  }
  return others;
}

// The project from content/projects/<slug>.md, or null if there isn't one.
function getProject(slug) {
  for (const project of getAllProjects()) {
    if (project.slug === slug) {
      return project;
    }
  }
  return null;
}


// ---------- Blog posts ----------

// Every blog post, newest first.
function getAllBlogPosts() {
  const posts = readAllMarkdownFiles(BLOG_FOLDER);
  posts.sort(function (a, b) {
    // Dates are written like 2026-10-10, so comparing them as text
    // gives the same answer as comparing them as dates.
    if (a.date > b.date) {
      return -1; // a is newer, so a goes first
    }
    if (a.date < b.date) {
      return 1; // b is newer, so b goes first
    }
    return 0;
  });
  return posts;
}

// The post from content/blog/<slug>.md, or null if there isn't one.
function getBlogPost(slug) {
  for (const post of getAllBlogPosts()) {
    if (post.slug === slug) {
      return post;
    }
  }
  return null;
}


// ---------- Reading markdown files ----------

// Reads every .md file in a folder.
function readAllMarkdownFiles(folder) {
  const pages = [];
  for (const fileName of fs.readdirSync(folder)) {
    if (fileName.endsWith('.md')) {
      pages.push(readMarkdownFile(folder, fileName));
    }
  }
  return pages;
}

// Reads one markdown file and returns everything in it. For vesta.md:
//
//   {
//     slug: 'vesta',
//     title: 'Vesta, surveillance engine',
//     source: 'https://github.com/flappybird1084/vesta',
//     html: '<p>Vesta is a single-page Flask app that...</p>',
//   }
function readMarkdownFile(folder, fileName) {
  const text = fs.readFileSync(path.join(folder, fileName), 'utf8');
  const lines = text.split('\n');

  // The slug is the file name without ".md", so "vesta.md" becomes "vesta".
  // It's the last part of the page's address: /projects/vesta
  const page = {
    slug: fileName.slice(0, fileName.length - '.md'.length),
  };

  // The first line has to be "---".
  if (lines[0].trim() !== '---') {
    throw new Error(fileName + ' should start with a line that says ---');
  }

  // Find the second "---" line, where the settings end.
  let endOfSettings = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      endOfSettings = i;
      break;
    }
  }
  if (endOfSettings === -1) {
    throw new Error(fileName + ' needs a second --- line after its settings');
  }

  // Read each setting between the two "---" lines.
  // A setting looks like "title: Vesta, surveillance engine". The name is
  // everything before the first colon, and the value is everything after it.
  for (let i = 1; i < endOfSettings; i++) {
    const line = lines[i].trim();

    if (line === '') {
      continue; // skip blank lines
    }

    const colon = line.indexOf(':');
    if (colon === -1) {
      throw new Error(fileName + ' has a setting with no colon in it: ' + line);
    }

    const name = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();
    page[name] = value;
  }

  // Everything after the second "---" is the page itself.
  const markdown = lines.slice(endOfSettings + 1).join('\n');
  page.html = marked.parse(markdown);

  return page;
}


// ---------- Turning markdown into HTML ----------

// marked turns markdown into HTML. We change two things about how it does that:
marked.use({
  renderer: {
    // 1. Links to other websites open in a new tab. Links to pages on this
    //    site (the ones starting with "/") open in the same tab.
    link(link) {
      const text = this.parser.parseInline(link.tokens);
      if (link.href.startsWith('/')) {
        return '<a href="' + link.href + '">' + text + '</a>';
      } else {
        return '<a target="_blank" href="' + link.href + '">' + text + '</a>';
      }
    },

    // 2. Code blocks get a scrollbar instead of running off the side of the page.
    code(block) {
      return '<pre style="overflow-x: auto"><code>' + escapeHtml(block.text) + '</code></pre>\n';
    },
  },
});

// Makes text safe to put inside HTML, so something like "x < y" shows up
// as text instead of being read as the start of an HTML tag.
function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}


module.exports = {
  getFeaturedProjects,
  getOtherProjects,
  getProject,
  getAllBlogPosts,
  getBlogPost,
};
