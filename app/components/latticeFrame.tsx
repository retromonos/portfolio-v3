import HeroSquare from "./heroSquare";

const LatticeFrame = ({variant=1, className, children}:{variant?: number, className?: string, children?: React.ReactNode}) => {
  return (
    variant === 1 ? (
    <div className={`relative ${className}`}>
        <div className="absolute bg-neutral-700 -top-4 -left-4 h-20 w-30 rounded-tl-xl pointer-events-none"/>
        <HeroSquare filled={1} className="absolute -top-4 -left-4 h-20 w-30 rounded-tl-xl pointer-events-none"/>
        <div className="absolute bg-neutral-700 -bottom-4 -right-4 h-30 w-20 pointer-events-none"/>
        <HeroSquare filled={2} className="absolute -bottom-4 -right-4 h-30 w-20 pointer-events-none"/>
        <div className="relative z-20 bg-white p-2">
            <div className="absolute -top-2 -right-2 w-30 h-12 bg-purple-600 opacity-10 pointer-events-none"/>
            <div className="absolute -top-2 -right-2 w-30 h-12 hero-overlay-half2 pointer-events-none"/>
            <div className="absolute -bottom-2 -left-2 w-30 h-12 bg-lime-600 opacity-10 pointer-events-none"/>
            <div className="absolute -bottom-2 -left-2 w-30 h-12 hero-overlay-half pointer-events-none"/>
            {children}
        </div>
    </div>
    ) : variant === 2 ? (
    <div className={`relative w-fit h-fit ${className}`}>
        <div className="absolute bg-neutral-700 -top-0 -left-2 h-full w-16"/>
        <HeroSquare filled={1} className="absolute -top-0 -left-2 h-full w-16"/>
        {/* <div className="absolute bg-neutral-700 -bottom-2 -right-2 h-8 w-12"/>
        <HeroSquare filled={2} className="absolute -bottom-2 -right-2 h-8 w-12"/> */}
        <div className="relative z-20 w-fit h-fit">
            {/* <div className="absolute -top-2 -right-2 w-30 h-12 bg-purple-600 opacity-10"/>
            <div className="absolute -top-2 -right-2 w-30 h-12 hero-overlay-half2"/> */}
            {/* <div className="absolute -bottom-2 -left-2 w-24 h-4 bg-purple-600 opacity-10"/>
            <div className="absolute -bottom-2 -left-2 w-24 h-4 hero-overlay-half2"/> */}
            {children}
        </div>
    </div>
    ) : variant === 3 ? (
    <div className={`relative ${className}`}>
        <div className="absolute bg-neutral-700 -top-2 -left-2 h-10 w-15 rounded-tl-xl pointer-events-none"/>
        <HeroSquare filled={2} className="absolute -top-2 -left-2 h-10 w-15 rounded-tl-xl pointer-events-none"/>
        <div className="absolute bg-neutral-700 -bottom-2 -right-2 h-15 w-10 pointer-events-none"/>
        <HeroSquare filled={1} className="absolute -bottom-2 -right-2 h-15 w-10 pointer-events-none"/>
        <div className="relative z-20 bg-white p-2">
            <div className="absolute -top-0 -right-0 w-16 h-4 bg-lime-600 opacity-10 pointer-events-none"/>
            <div className="absolute -top-0 -right-0 w-16 h-4 hero-overlay-half pointer-events-none"/>
            <div className="absolute -bottom-2 -left-2 w-20 h-4 bg-purple-600 opacity-10 pointer-events-none"/>
            <div className="absolute -bottom-2 -left-2 w-20 h-4 hero-overlay-half2 pointer-events-none"/>
            {children}
        </div>
    </div>
    ) : null
  );
};

export default LatticeFrame;
