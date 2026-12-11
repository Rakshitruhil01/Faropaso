/** Home-page anchors ("#work") only resolve on the home page; from any other page they point back at it ("/#work"). */
export function fromHome(href: string, offHome: boolean): string {
  return offHome && href.startsWith("#") ? `/${href}` : href;
}

