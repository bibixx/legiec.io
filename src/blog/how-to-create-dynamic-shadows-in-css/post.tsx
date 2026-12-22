import { Demo } from "@/components/blog/Demo";
import { Excerpt } from "./excerpt";

const demos = import.meta.glob<string>("./demos/**/*", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const Body = () => (
  <>
    <Excerpt />
    <h2 id="box-shadow">
      <code>box-shadow</code>
    </h2>
    <p>
      Let’s start with recap of <code>box-shadow</code> then.
      <br />
      This CSS property accepts up to 5 parameters
    </p>
    <ol>
      <li>offset-x</li>
      <li>offset-y</li>
      <li>blur-radius</li>
      <li>spread-radius</li>
      <li>color</li>
    </ol>
    <p>
      Two first specifies whether the shadow will be slightly moved to one
      direction.
      <br />
      Another one is how “blurry” will our blur be.
      <br />
      And the last but one is how far from element the blur will start.
    </p>
    <p>
      The last one is the most important here – <code>color</code>.<br />
      According specification a <code>color</code> can be defined in any of the
      following ways:
    </p>
    <blockquote>
      <p>
        &bull; Using a keyword (such as blue or transparent)
        <br />
        &bull; Using the RGB cubic-coordinate system (via the #-hexadecimal or
        the rgb() and rgba() functional notations)
        <br />
        &bull; Using the HSL cylindrical-coordinate system (via the hsl() and
        hsla() functional notations)
        <br />
        <cite>
          <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value">
            MDN web docs
          </a>
        </cite>
      </p>
    </blockquote>
    <p>Unfortunately no gradient here 😞</p>
    <h2 id="solution">Solution</h2>
    <p>
      So how to tackle this?
      <br />
      <code>filter</code> and pseudo-elements come to rescue!
    </p>
    <h3 id="filter">
      <code>filter</code>
    </h3>
    <p>
      This property allows to apply graphical filters on the element. We can
      change hue (with{" "}
      <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/filter#hue-rotate%28%29_2">
        hue-rotate
      </a>
      ), or make the image black-and-white (with{" "}
      <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/filter#grayscale%28%29_2">
        grayscale
      </a>
      ) but the one we want is{" "}
      <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/filter#blur%28%29_2">
        blur
      </a>
      . As the name suggests it applies a Gaussian blur.
    </p>
    <p>Thanks to that great feature we can achieve the shadow like this.</p>
    <Demo files={demos} name="filter" tabs={["scss"]} background="#151515" />
    <p>
      Firstly we create wrapper for a gradient. Then we create{" "}
      <code>::before</code> and <code>::after</code>. These two will be the core
      of whole effect.
    </p>
    <h3 id="after">
      <code>::after</code>
    </h3>
    <p>
      This element is to display actual image. We have to create this one due to
      the{" "}
      <a href="https://philipwalton.com/articles/what-no-one-told-you-about-z-index/">
        way <code>z-index</code> works
      </a>{" "}
      – we cannot create a descendant that will be underneath the parent that
      would normally display image.
    </p>
    <h3 id="before">
      <code>::before</code>
    </h3>
    <p>
      This one will create the shadow. We give it a desired background and apply
      filter with value of <code>blur(50px)</code>. This will create some nice
      looking blurred image that imitates shadow.
    </p>
    <Demo files={demos} name="before" tabs={["scss"]} background="#151515" />
    <h2 id="but-there-is-one-more-thing">But there is one more thing…</h2>
    <p>
      Obviously it works not only with gradients but also with any image
      supported by <code>background-image</code>.
    </p>
    <Demo
      files={demos}
      name="one-more-thing"
      tabs={["scss"]}
      background="#151515"
    />
    <p>
      And it even works with gifs! So we can create something like those fancy
      tvs with leds behind that were quite popular some time ago. (NOTE: Chrome
      doesn’t handle it very well, however on Firefox it works ok).
    </p>
    <blockquote>
      <p>
        <strong>Update (December 2026):</strong> More than 8 years later Chrome
        still doesn’t handle it very well.
      </p>
    </blockquote>
    <Demo files={demos} name="gif" background="#151515" height={634} />
  </>
);
