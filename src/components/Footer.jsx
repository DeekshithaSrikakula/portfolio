import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>
          &copy; {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
        </span>
        <a href="#home" className="back-to-top">
          <span>Back to top</span>
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
