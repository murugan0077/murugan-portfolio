import { useId } from 'react';

export default function ChatPilot({
  intro = true,
  flying = false,
}: {
  intro?: boolean;
  flying?: boolean;
}) {
  const id = useId();
  const red = `url(#${id}-red)`;
  const gold = `url(#${id}-gold)`;
  const className = `chat-pilot${intro ? ' pilot-intro' : ''}${flying ? ' pilot-flying' : ''}`;
  return (
    <svg className={className} viewBox="0 0 60 72" aria-hidden="true">
      <defs>
        <linearGradient id={id+'-red'} x2=".35" y2="1">
          <stop stopColor="#ff8371"/><stop offset=".25" stopColor="#ee2533"/>
          <stop offset=".7" stopColor="#a30927"/><stop offset="1" stopColor="#510d24"/>
        </linearGradient>
        <linearGradient id={id+'-gold'} x2=".95" y2=".35">
          <stop stopColor="#b46b16"/><stop offset=".33" stopColor="#fff3ad"/>
          <stop offset=".67" stopColor="#e9ae36"/><stop offset="1" stopColor="#985118"/>
        </linearGradient>
        <linearGradient id={id+'-jet'} x2="0" y2="1">
          <stop stopColor="white"/><stop offset=".25" stopColor="#54efff"/><stop offset="1" stopColor="#248cff" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path className="jets" fill={`url(#${id}-jet)`} d="M14 68L21 108L27 68Z M33 68L39 108L46 68Z"/>
      <g stroke="#350e1c" strokeWidth="1.5" strokeLinejoin="round">
        <path fill="#591728" d="M15 48H45V68H33V58H27V68H15Z"/>
        {[false,true].map(flip=><g key={String(flip)} transform={flip?'translate(60 0) scale(-1 1)':undefined}>
          <rect x="14" y="54" width="14" height="12" rx="2" fill={gold}/>
          <path d="M14 59L28 61V71H11V66L14 64Z" fill={red}/>
          <path d="M17 32L7 34L3 49L12 52L18 42Z" fill={gold}/>
          <path d="M18 30Q5 29 4 41L15 43Z M3 46L14 49L12 57L2 54Z" fill={red}/>
          <path d="M5 52L10 53" stroke="#ff7272" strokeWidth="1"/>
        </g>)}
        <path d="M15 32H45L43 54L30 57L17 54Z" fill={red}/>
        <path d="M16 42L30 49L44 42M18 50L30 53L42 50" fill="none"/>
        <circle cx="30" cy="43" r="5.4" fill="#83dfff"/>
        <circle cx="30" cy="43" r="3.5" fill="white" stroke="none" className="pilot-light"/>
        <rect x="22" y="1" width="16" height="7" rx="2" fill={red}/>
        <path d="M10 10L16 4H44L50 10V26L41 36H19L10 26Z" fill={red}/>
        <path d="M14 12L17 6H23L25 12H35L37 6H43L46 12L45 24L39 33L35 30H25L21 33L15 24Z" fill={gold}/>
        <path d="M14 16L27 18H33L46 16L43 22L33 23H27L17 22Z" fill="#231d30"/>
        <path className="pilot-eyes pilot-light" fill="#edffff" stroke="#81eaff" strokeWidth=".8"
          d="M17 18L27 19.5L26 21.5L18 20.5Z M43 18L33 19.5L34 21.5L42 20.5Z"/>
        <path d="M21 30L24 27H36L39 30" fill="none"/>
      </g>
    </svg>
  );
}
