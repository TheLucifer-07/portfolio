import { siCodechef, siCodeforces, siGithub, siLeetcode } from "simple-icons";

const icons = { codechef: siCodechef, codeforces: siCodeforces, github: siGithub, leetcode: siLeetcode };

// LinkedIn is not in the icon set, so it gets a plain "in" mark rather than an invented logo.
function ProfileIcon({ id, size = 22, className = "" }) {
  const icon = icons[id];
  if (!icon) {
    // LinkedIn is not in the icon set: a plain "in" drawn as paths, so it adds no text to the link.
    return (
      <svg role="img" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <circle cx="5.2" cy="5.2" r="2.2" />
        <rect x="3.2" y="9" width="4" height="11" rx="1" />
        <path d="M10 9h3.8v1.7c.6-1.1 1.9-2 3.8-2 3.1 0 4.4 1.9 4.4 5V20h-4v-5.2c0-1.4-.5-2.3-1.8-2.3-1.3 0-2.2.9-2.2 2.4V20H10z" />
      </svg>
    );
  }
  return (
    <svg role="img" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={icon.path} />
    </svg>
  );
}

export default ProfileIcon;
