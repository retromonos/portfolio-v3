const HeroSquare = ({filled, shift=false, className}:{filled:number, shift?: boolean, className?: string}) => {
  return (
    filled ?
    (<div className={`${filled === 3 ? 'footer-overlay' : filled === 2 ? 'hero-overlay-deep2' : 'hero-overlay-deep'} ${shift ? 'hover-shift' : ''} w-10 h-10 ${className ?? ''}`}></div>)
    :
    (<div className={`bg-transparent pointer-events-none w-10 h-10 ${className ?? ''}`}></div>)
  );
};

export default HeroSquare;
