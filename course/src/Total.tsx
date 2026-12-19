interface TotalProps {
  total: number;
}

const Total = (props: TotalProps) => {
  return <p className="course-total">Number of exercises {props.total}</p>;
};

export default Total;
