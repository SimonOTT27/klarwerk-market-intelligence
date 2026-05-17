import { LinkButton } from "@/components/ui/link-button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-[rgba(39,105,90,0.12)] border border-[rgba(114,200,174,0.15)] flex items-center justify-center mb-5">
        <svg viewBox="0 0 24 24" fill="none" stroke="#72c8ae" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      </div>
      <h3 className="font-semibold text-base mb-2">{title}</h3>
      <p className="text-sm text-[#849990] max-w-xs mb-6">{description}</p>
      {actionLabel && actionHref && (
        <LinkButton href={actionHref}>{actionLabel}</LinkButton>
      )}
    </div>
  );
}
