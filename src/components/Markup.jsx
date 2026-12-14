export default function Markup({ html, className, id }) {
  return <div id={id} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
