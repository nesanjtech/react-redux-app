export default function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="page-heading mb-4">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      {description && <p className="text-secondary mb-0">{description}</p>}
    </div>
  );
}
