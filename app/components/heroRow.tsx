import HeroSquare from "./heroSquare";

const HeroRow = ({data}:{data:number[]}) => {
  return (
    <div>
      {data.map((v,i) => (
        <HeroSquare shift key={i} filled={v} />
      ))}
    </div>
  );
};

export default HeroRow;

