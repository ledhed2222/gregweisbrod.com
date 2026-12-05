// Compiled by the markdown plugin in vite.config.ts.
declare module '*.md' {
  const post: import('./posts').CompiledPost
  export default post
}
