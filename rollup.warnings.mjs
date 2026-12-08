/** Keep actionable warnings while ignoring known FormatJS compiler helpers. */
export default function onwarn(warning, defaultHandler) {
  const id = String(warning.id || "").replaceAll("\\", "/");
  if (
    warning.code === "THIS_IS_UNDEFINED" &&
    /\/node_modules\/@formatjs\/intl-utils\/lib\/src\/(diff|resolve-locale)\.js$/.test(id) &&
    /this && this\.__(assign|extends)\b/.test(warning.frame || "")
  ) {
    // These generated helpers fall back to local implementations when module
    // scope has no `this`. Keep Rollup's standard ES module semantics.
    return;
  }
  defaultHandler(warning);
}
