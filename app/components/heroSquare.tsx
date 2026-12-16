const HeroSquare = ({filled, className}:{filled:number, className?: string}) => {
  return (
    filled ?
    (<div className={`${filled === 3 ? 'footer-overlay' : filled === 2 ? 'hero-overlay-deep2' : 'hero-overlay-deep'} pointer-events-none w-10 h-10 ${className ?? ''}`}></div>)
    :
    (<div className={`bg-transparent pointer-events-none w-10 h-10 ${className ?? ''}`}></div>)
  );
};

export default HeroSquare;
