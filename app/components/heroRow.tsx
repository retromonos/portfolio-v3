import HeroSquare from "./heroSquare";

const HeroRow = ({data}:{data:number[]}) => {
  return (
    <div>
      {data.map((v,i) => (
        <HeroSquare key={i} filled={v} />
      ))}
    </div>
  );
};

export default HeroRow;

