import Silk from "./Silk";

function PageHeader({ title, children }) {
  return (
    <header className="page-header">
      <Silk />
      <div className="wrap">
        <h1 className="page-title">{title}</h1>
        {children}
      </div>
    </header>
  );
}

export default PageHeader;
