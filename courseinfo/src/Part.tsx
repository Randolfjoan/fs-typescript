import { assertNever } from './assertNever';
import type { CoursePart } from './types';

interface PartProps {
  part: CoursePart;
}

const Part = (props: PartProps) => {
  const part = props.part;

  switch (part.kind) {
    case "basic":
      return (
        <article className="part-card">
          <h2 className="part-title">
            {part.name} {part.exerciseCount}
          </h2>
          <p className="part-meta">
            <em>{part.description}</em>
          </p>
        </article>
      );
    case "group":
      return (
        <article className="part-card">
          <h2 className="part-title">
            {part.name} {part.exerciseCount}
          </h2>
          <p className="part-meta">project exercises {part.groupProjectCount}</p>
        </article>
      );
    case "background":
      return (
        <article className="part-card">
          <h2 className="part-title">
            {part.name} {part.exerciseCount}
          </h2>
          <p className="part-meta">
            <em>{part.description}</em>
          </p>
          <p className="part-meta">
            submit to{' '}
            <a
              href={part.backgroundMaterial}
              target="_blank"
              rel="noreferrer noopener"
            >
              {part.backgroundMaterial}
            </a>
          </p>
        </article>
      );
    case "special":
      return (
        <article className="part-card">
          <h2 className="part-title">
            {part.name} {part.exerciseCount}
          </h2>
          <p className="part-meta">
            <em>{part.description}</em>
          </p>
          <p className="part-meta">
            required skills: {part.requirements.join(", ")}
          </p>
        </article>
      );
    default:
      return assertNever(part);
  }
};

export default Part;
