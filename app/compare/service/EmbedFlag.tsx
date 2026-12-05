// When a version page is shown inside the comparison viewer's iframe, hide the
// gallery bar so the frame shows only the practice's page.
export function EmbedFlag() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html:
          "try{if(window.self!==window.top){document.documentElement.setAttribute('data-embed','');var s=document.createElement('style');s.textContent='[data-gallery-bar]{display:none!important}';document.head.appendChild(s)}}catch(e){}",
      }}
    />
  );
}
