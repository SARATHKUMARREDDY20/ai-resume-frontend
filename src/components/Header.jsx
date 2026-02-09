import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header className="header">
      <img src={logo} alt="Company Logo" />
      <h1>AI Resume Screening System</h1>
    </header>
  );
}
