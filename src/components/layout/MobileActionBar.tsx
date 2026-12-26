import { company } from '../../data/company';
import { useEnquiry } from '../../hooks/useEnquiry';

const action = 'flex h-14 items-center justify-center font-semibold';

export const MobileActionBar = () => {
  const { openEnquiry } = useEnquiry();
  return (
    <div role="group" aria-label="Quick contact" className="no-print sticky bottom-0 z-20 grid grid-cols-3 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <a href={company.phones[0].href} className={action}>Call</a>
      <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={`${action} border-x border-line`}>WhatsApp</a>
      <button type="button" onClick={() => openEnquiry()} className={`${action} bg-lime text-ink-deep`}>Enquire</button>
    </div>
  );
};
