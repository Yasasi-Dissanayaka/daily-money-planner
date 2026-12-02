import Link from "next/link";

type ProfileAvatarProps = {
  email?: string | null;
};

export default function ProfileAvatar({ email }: ProfileAvatarProps) {
  const initials = (email?.slice(0, 1) || "M").toUpperCase();

  return (
    <Link
      href="/dashboard/profile"
      aria-label="Open user profile"
      title={email || "User profile"}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-700 ring-2 ring-white transition hover:bg-purple-200"
    >
      <span aria-hidden="true">{initials}</span>
    </Link>
  );
}
