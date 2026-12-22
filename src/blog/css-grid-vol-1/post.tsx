import { Code } from "@/components/blog/Code";
import { Demo } from "@/components/blog/Demo";
import caniuseSrc from "./caniuse-grid.png?w=1600&format=webp&quality=80&url";
import { Excerpt } from "./excerpt";

const demos = import.meta.glob<string>("./demos/**/*", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const Body = () => (
  <>
    <Excerpt />
    <h2 id="compatibility">Compatibility</h2>
    <p>And here is where I was wrong.</p>
    <figure>
      <img
        src={caniuseSrc}
        width={2490}
        height={518}
        loading="lazy"
        alt="Compatibility table of CSS Grid Layout. All major browsers support it. Except IE 11 has limited support"
      />
      <figcaption>
        Source:{" "}
        <a href="https://caniuse.com/#feat=css-grid">https://caniuse.com/</a>
      </figcaption>
    </figure>
    <p>
      I was quite surprised that even IE 10 “supports” it. Of course with some
      caveats but I’ll talk about this later.
    </p>
    <h2 id="but-for-real-what-is-this-grid-layout">
      But, for real. What is this Grid layout?
    </h2>
    <blockquote>
      <p>
        “A grid is an intersecting set of horizontal and vertical lines – one
        set defining columns and the other rows. Elements can be placed onto the
        grid, respecting these column and row lines.”
        <br />
        <cite>
          <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Basic_Concepts_of_Grid_Layout">
            MDN web docs
          </a>
        </cite>
      </p>
    </blockquote>
    <p>
      So this is what docs say about it. But how do we use it in CSS? Firstly
      you create a wrapper and give it <code>display: grid</code>. Automatically
      all of its children will become grid items.
    </p>
    <Demo files={demos} name="intro" tabs={["css"]} />
    <p>
      You might think that we have been creating grid layouts like this forever.
      And you would be right. However aside from ease of declaring layout CSS
      Grid it gives us some features that weren’t possible earlier.
    </p>
    <h2 id="grid-template-columns-and-grid-template-rows">
      <code>grid-template-columns</code> and <code>grid-template-rows</code>
    </h2>
    <p>
      As I mentioned earlier CSS Grid makes it much easier to define layouts.
    </p>
    <p>
      Say we’d like to create 3 columns: First with width of 300px, and next 2
      to have equal widths. With flexbox we’d do it something like this.
    </p>
    <Demo files={demos} name="3-columns-flex" tabs={["css", "html"]} />
    <p>And with grid we can simply do it like this.</p>
    <Demo files={demos} name="3-columns-grid" tabs={["css", "html"]} />
    <p>
      Notice that we don’t have to use 2 wrappers now. Similar thing can be done
      with rows.
    </p>
    <Demo files={demos} name="rows-grid" tabs={["css"]} />
    <p>
      Using <code>grid-template-*</code> gives us a way to declare all of column
      sizes in one place – in a parent element. <code>grid-template-*</code>{" "}
      accepts as many arguments as you wish and each argument specifies width of
      each column/row.
    </p>
    <h2 id="fr">fr</h2>
    <p>
      You may have noticed the new unit – <code>fr</code>. As you may have also
      concluded from examples it works kind like <code>flex: n</code>. It
      represents a fraction of the leftover space in the grid container. So if
      you’d like to to make columns of 1, 2, 3 units of width than you’d do{" "}
      <code>grid-template-columns: 1fr 2fr 3fr</code>.
    </p>
    <h2 id="positioning-elements-in-grid">Positioning elements in grid</h2>
    <p>
      So next thing that different in grid opposed to flexbox is the fact that
      you can basically place elements inside the grid however you want. Here is
      an example of simple blog layout.
    </p>
    <Demo files={demos} name="example-layout" tabs={["css", "html"]} />
    <p>
      Using grid we can tell every element to be placed at specific positions.
      Here we make element start at grid one and end at 4.
    </p>
    <Code
      lang="css"
      code={`#element {
  grid-column-start: 1;
  grid-column-end: 4;
}`}
    />
    <p>You can even use this shorthand.</p>
    <Code
      lang="css"
      code={`#element {
  grid-column: 1 / 4;
}`}
    />
    <p>Or even</p>
    <Code
      lang="css"
      code={`#element {
  grid-column: 1 / -1;
}`}
    />
    <p>
      Negative numbers as <code>grid-column-*</code> counts from end. So{" "}
      <code>-1</code> is last, <code>-2</code> last but one.
    </p>
    <p>
      As you may again have deduced we can do it also with rows using{" "}
      <code>grid-row-*</code>.
    </p>
    <h2 id="grid-template-area">
      <code>grid-template-area</code>
    </h2>
    <p>
      But who wants to deal with column numbers? We can add names to areas with{" "}
      <code>grid-template-area</code>!
    </p>
    <Demo files={demos} name="named-columns" tabs={["css"]} />
    <p>
      You can see I have declared another property{" "}
      <code>grid-template-areas</code> on wrapper. So if we take{" "}
      <code>grid-template-columns: 1fr 70vw 1fr</code> we will have following
      areas: “start” with width of 1fr, “main” with width of 70vw and finally
      “end” with width of 1fr. It also applies to rows. To create named rows we
      can do it like this
    </p>
    <Demo files={demos} name="named-rows" tabs={["css", "html"]} />
    <p>
      Also here I had to use <code>grid-area</code> which is next shorthand.
      This time for
    </p>
    <Code
      lang="css"
      code={`#element {
  grid-area: main;
  grid-row-start: main;
  grid-column-start: main;
  grid-row-end: main;
  grid-column-end: main;
}`}
    />
    <p>
      Property <code>grid-template-areas</code> can be given more than one
      value. Each value surrounded by <code>"</code> and spaced with space is
      responsible for each row. So{" "}
      <code>
        grid-template-areas: "header header header header" "start main nav end"
        "footer footer footer footer"
      </code>{" "}
      would give us something like this
    </p>
    <Demo files={demos} name="merged-grid" tabs={["css"]} height={450} />
    <h2 id="thank-you-for-now">Thank you… For now</h2>
    <p>
      I think that it is enough for the first encounter to CSS Grid. Actually it
      is most of properties that are currently available in browsers. The second
      part will probably be released in a few days and I will write there about
      some few neat things that CSS gives us to even more improve creating
      layouts.
    </p>
  </>
);
