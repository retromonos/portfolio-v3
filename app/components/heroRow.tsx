import HeroSquare from "./heroSquare";

const HeroRow = ({data}:{data:number[]}) => {
  return (
    <div className="opacity-25 sm:opacity-75">
      {data.map((v,i) => (
        <HeroSquare shift key={i} filled={v} />
      ))}
    </div>
  );
};

export default HeroRow;

