import { useReveal } from '../hooks/useReveal';

export default function RevealSection({ children, className = '', id }) {
  const [ref, visible] = useReveal();

  return (
    <section
      id={id}
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
