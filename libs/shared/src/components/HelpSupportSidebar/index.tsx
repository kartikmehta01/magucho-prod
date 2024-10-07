import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SUPPORT_MENU } from '../../constants/static';

export default function HelpSupportSidebar() {
  const pathName = usePathname();
  return (
    <div className="help-left">
      <ul>
        {SUPPORT_MENU.map((link) => (
          <li className="nav-item" key={link.path}>
            <Link
              className={`nav-link ${pathName === link.path ? 'active' : ''}`}
              href={link.path}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
