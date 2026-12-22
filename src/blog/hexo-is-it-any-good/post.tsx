import { Code } from "@/components/blog/Code";
import { Excerpt } from "./excerpt";

export const Body = () => (
  <>
    <aside>
      <p>
        <strong>Update (December 2026):</strong> I am no longer using Hexo. This
        blog is now a part of my website, which is built with{" "}
        <a href="https://tanstack.com/start">TanStack Start</a> and runs on{" "}
        <a href="https://workers.cloudflare.com/">Cloudflare Workers</a>. If
        you’d like to see how it works you can find all of the code{" "}
        <a href="https://github.com/bibixx/legiec.io">on GitHub</a>. And since I
        have written this post in 2018 some things in it may be out of date.
      </p>
    </aside>
    <Excerpt />
    <h2 id="setup">Setup</h2>
    <p>
      Initially all I wanted to do when I installed Hexo was to check it out.
      But then I thought “I have a blog already running on my computer. I should
      finally do it.”
    </p>
    <p>
      Setting up Hexo is definitely an important point why I started. Getting it
      all up and running was to simply run 3 (actually 4 but let’s not count{" "}
      <code>cd</code>) commands.
    </p>
    <Code
      lang="bash"
      code={`npm install hexo-cli -g
hexo init blog
cd blog && hexo server`}
    />
    <p>
      Personally I don’t like installing packages globally, so in fact I used{" "}
      <a href="https://medium.com/@maybekatz/introducing-npx-an-npm-package-runner-55f7d4bd282b">
        npx
      </a>
      , simply added npm script to <code>package.json</code> and then run this.
    </p>
    <Code
      lang="bash"
      code={`npx hexo-cli init blog
cd blog && yarn hexo server`}
    />
    <h2 id="language-independency">Language independency</h2>
    <p>
      Nice thing about Hexo is that it automatically compiles your theme. And
      even nicer thing is that it is not dependent on any particular language.
      Default theme was created with{" "}
      <a href="http://www.embeddedjs.com/">EJS</a> and{" "}
      <a href="http://stylus-lang.com/">stylus</a>. However with just one
      package you can add your own compiler. I have stayed with EJS because I
      wanted to reuse the mainframe of default theme, however I added my
      favourite CSS preprocessor – <a href="https://sass-lang.com/">SASS</a> and
      all I had to do was simply:
    </p>
    <Code lang="bash" code={`yarn add hexo-renderer-sass`} />
    <p>
      The same could be done for EJS. You can easily change it to eg.{" "}
      <a href="https://pugjs.org">pug</a> using a plugin from{" "}
      <a href="https://hexo.io/plugins/">https://hexo.io/plugins/</a>{" "}
    </p>
    <h2 id="plugins">Plugins</h2>
    <p>
      As I am writing this post there are 260 of them currently listed on Hexo’s
      page. Apart from using the one mentioned in previous section I am using
      three more.
    </p>
    <h3 id="hexo-symbols-count-time">hexo-symbols-count-time</h3>
    <p>
      First one adds this nice feature that you can see just under the title –
      time that it would take to read a post. And as always there had to be a
      problem when making a project – it had a small bug where it would fail to
      pad minutes with a 0 (make “01” from a “1”) but I dug into a code of this
      plugin, found a problem and fixed it topping it all with a nice PR 😉
    </p>
    <h3 id="hexo-filter-github-emojis">hexo-filter-github-emojis</h3>
    <p>
      Did you see that in the end of previous paragraph? Yes it is emoji and it
      is all (oh, maybe not but it helps) thanks to the second plugin. It allows
      to insert emojis in a Github or Slack style by writing emoji name wrapped
      in semicolons. It looks something like this: <code>:​wink​:</code>. Neat!
    </p>
    <h3 id="hexo-prism-plugin">hexo-prism-plugin</h3>
    <p>
      Last one is plugin that enables syntax highlighting with backticks in
      markdown using <a href="https://prismjs.com/">prism.js</a>. Despite me
      using a custom theme for prism this plugin has few themes built in out of
      the box. You can choose one in <code>_config.yml</code> file.
    </p>
    <h2 id="final-configuration">Final configuration</h2>
    <p>
      Configuration of Hexo is really simple – all of it sits inside of{" "}
      <code>_config.yml</code>. You can set there your name, output path for
      generated files etc. Nice thing is that all of it is available then for a
      theme so you don’t have to hardcode your details and can make your theme
      universal.
    </p>
    <h2 id="writing-posts">Writing posts</h2>
    <p>
      Ok so we have set up our blog. Now let’s write something. And to do so you
      use good old markdown — precisely{" "}
      <a href="https://github.com/markedjs/marked">marked</a> compiler. However
      if somehow you have hatred of it, you can easily change it with… you
      guessed it – plugin.
    </p>
    <p>
      Also when you create a post there is also this header part at the begging
      of <code>.md</code> file surrounded by dashes. Inside of it you specify
      all metadata that will be also passed into the theme. Default once are
      date, title and tags. However if you feel that you need something else you
      can simply add it and it will be passed to theme. This is how I have
      created the image banner at the top.
    </p>
    <h2 id="fin">Fin</h2>
    <p>
      Personally I am very happy with using it for now. I hope that it won’t
      change after time.
    </p>
    <p>
      GitHub repository for this project:{" "}
      <a href="https://github.com/bibixx/blog.legiec.io">
        https://github.com/bibixx/blog.legiec.io
      </a>
    </p>
  </>
);
