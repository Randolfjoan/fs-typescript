interface HeaderProps {
  name: string;
}

const Header = (props: HeaderProps) => {
  return (
    <header className="course-header">
      <h1>{props.name}</h1>
    </header>
  );
};

export default Header;
