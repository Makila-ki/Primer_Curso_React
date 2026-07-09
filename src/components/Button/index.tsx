import { ReactNode } from "react";
import styles from "./Button.module.css";
import styled from "styled-components";

type BtnProps = {
  $isLoading?: boolean;
};

const Btn = styled.button<BtnProps>`
  background-color: ${(props) => (props.$isLoading ? "gray" : "red")};
  padding: 25px 35px;
`;

type Props = {
  children: ReactNode;
  isLoading?: boolean;
  onClick: () => void;
};

console.log(styles);
function Button({ children, isLoading, onClick }: Props) {
  // const className = [
  //   `btn btn-${isLoading ? "secondary" : "primary"}`,
  //   styles.button,
  // ].join(" "); // si es codigo es mas grande implementas este cambio
  return (
    <Btn
      onClick={onClick}
      disabled={isLoading}
      $isLoading={isLoading}
      type="button"
      // className={[styles.button, styles.padded].join(" ")} si es pequeña generas esto
      // className={className}
    >
      {isLoading ? "Cargando..." : children}
    </Btn>
  );
}

export default Button;
