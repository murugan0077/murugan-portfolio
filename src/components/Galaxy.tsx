import { useEffect, useRef } from 'react';

export default function Galaxy() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sky = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      sky.classList.toggle('paused', !entry.isIntersecting);
    });
    observer.observe(sky);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="galaxy" aria-hidden="true" ref={ref}>
      <div className="starfield" />
      <div className="starfield distant" />
    </div>
  );
}
