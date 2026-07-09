import { useState } from "react";

type Props = {
  data: string[];
  onSelect?: (elementos: string) => void;
};

function List({ data, onSelect }: Props) {
  const [index, setIndex] = useState(1);

  const handleClick = (i: number, elementos: string) => {
    setIndex(i);
    onSelect?.(elementos);
  };
  return (
    <ul className="list-group">
      {data.map((elementos, i) => (
        <li
          onClick={() => handleClick(i, elementos)}
          key={elementos}
          className={`list-group-item ${index == i ? "active" : ""}`}
        >
          {elementos}
        </li>
      ))}
    </ul>
  );
}

export default List;
