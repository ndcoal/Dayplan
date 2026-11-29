export function ThemeInitScript() {
  const script =
    "(function(){try{var t=localStorage.getItem('daywise-theme');" +
    "var d=t==='dark'||(t!=='light'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);" +
    "if(d)document.documentElement.classList.add('dark')}catch(e){}})();";
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
