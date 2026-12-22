declare module "virtual:cms/contact" {
  const content: import("./lib/cms").ContactMeans[];
  export default content;
}

declare module "virtual:cms/landing" {
  const content: import("./lib/cms").LandingContent;
  export default content;
}

declare module "virtual:cms/speaker" {
  const content: import("./lib/cms").SpeakerInfo | null;
  export default content;
}

declare module "*&as=srcset" {
  const srcSet: string;
  export default srcSet;
}

declare module "*&url" {
  const src: string;
  export default src;
}
