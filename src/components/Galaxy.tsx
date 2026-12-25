import { useEffect, useRef, type CSSProperties } from 'react';

// Desktop and mobile centers, apparent radius, and tilt in atlas order.
const bodies = [
  [3.5, 21.5, 1.5, 17, 95, 0], // Sun
  [15, 18, 22, 19, 8, 0],
  [26.5, 14, 37, 13, 15, .2],
  [71, 90, 63, 87.5, 31, .3],
  [39.5, 88, 34, 87, 13, .1],
  [13.5, 79, 7.5, 73.5, 60, .19],
  [85, 22, 84, 23.5, 47, -.36],
  [88.1, 46, 94, 66.5, 20, -.4],
  [66, 14.7, 65, 14.5, 17, .3],
] as const;

function launch(rock: HTMLElement) {
  const angle = .32 + Math.random() * .55;
  const distance = 165;
  rock.style.left = (25 + Math.random() * 105) + '%';
  rock.style.width = (3 + Math.random() * 4) + 'px';
  rock.style.setProperty('--angle', -angle + 'rad');
  rock.style.setProperty('--dx', -distance * Math.cos(angle) + 'cqmax');
  rock.style.setProperty('--dy', distance * Math.sin(angle) + 'cqmax');
}

export default function Galaxy() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sky = ref.current!;
    sky.querySelectorAll<HTMLElement>('.asteroid').forEach(launch);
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
      {bodies.map(([x,y,mx,my,r,tilt], id) => (
        <div key={id} className={id === 0 ? 'planet sun' : 'planet'}
          style={{
            '--x': x + '%', '--y': y + '%', '--mx': mx + '%', '--my': my + '%',
            '--size': r * (id === 6 ? 4.8 : 2.56), // Extra space for Saturn's rings
            rotate: tilt + 'rad',
            backgroundPosition: (id % 3) * 50 + '% ' + Math.floor(id / 3) * 50 + '%',
            animationDelay: -id * 3.6 + 's',
          } as CSSProperties} />
      ))}
      {[0,1,2].map(i => (
        <div key={i} className="asteroid"
          style={{ animationDelay: (.6 + i * 1.8) + 's', animationDuration: (5 + i * .6) + 's' }}
          onAnimationIteration={e => launch(e.currentTarget)} />
      ))}
    </div>
  );
}
