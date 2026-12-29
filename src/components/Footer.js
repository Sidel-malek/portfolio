const socials = [
  { label: "GitHub", href: "https://github.com/Sidel-malek" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/malek-sidel-mrabet-520909222/" },
  { label: "Instagram", href: "https://www.instagram.com/sidel_malek/" },
  { label: "Facebook", href: "https://www.facebook.com/share/18gonbpkp8/" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} Sid El Mrabet Malek Aya</p>
        <ul>
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
