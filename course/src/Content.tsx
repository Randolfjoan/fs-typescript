import Part from './Part';
import type { CoursePart } from './types';

interface ContentProps {
  parts: CoursePart[];
}

const Content = (props: ContentProps) => {
  if (props.parts.length === 0) {
    return (
      <section aria-label="Course parts">
        <p role="status">No course parts available.</p>
      </section>
    );
  }

  return (
    <section className="parts-list" aria-label="Course parts">
      {props.parts.map((part) => (
        <Part key={part.name} part={part} />
      ))}
    </section>
  );
};

export default Content;
