'use client';

const BEE_INFO = {
  firstName: "Dan F'n",
  lastName: 'Gallagher',
  phone: '+17087103961',
  note: 'Protect the hive',
};

const SMS_MESSAGE = 'Welcome to the Beehive network. You are saved in the hive!';

const isAppleDevice = () =>
  typeof navigator !== 'undefined' &&
  /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);

const buildVcard = () =>
  [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${BEE_INFO.lastName};${BEE_INFO.firstName};;;`,
    `FN:${BEE_INFO.firstName} ${BEE_INFO.lastName}`,
    'ORG:Bee Farmer',
    'TITLE:Bee Farmer',
    `TEL;TYPE=CELL:${BEE_INFO.phone}`,
    `NOTE:${BEE_INFO.note}`,
    'END:VCARD',
  ].join('\n');

const triggerVcardDownload = () => {
  const blob = new Blob([buildVcard()], { type: 'text/vcard' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Dan-Gallagher-Bee-Farmer.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const launchSmsIntent = () => {
  const smsUrl = isAppleDevice()
    ? `sms:${BEE_INFO.phone}&body=${encodeURIComponent(SMS_MESSAGE)}`
    : `sms:${BEE_INFO.phone}?body=${encodeURIComponent(SMS_MESSAGE)}`;
  window.location.href = smsUrl;
};

const handleSaveContact = () => {
  triggerVcardDownload();
  setTimeout(launchSmsIntent, 350);
};

export default function Home() {
  return (
    <main className="relative flex w-full max-w-md flex-col items-center">
      <article className="relative isolate w-full overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-gunmetal-light via-gunmetal to-gunmetal-dark p-8 text-white shadow-card">
        <div className="pointer-events-none absolute inset-1 rounded-[24px] border border-white/10"></div>
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,_rgba(57,255,20,0.7),_transparent_65%)] blur-xl" aria-hidden="true"></div>
        <header className="relative mb-7">
          <span className="inline-flex items-center gap-1 rounded-full bg-neon px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gunmetal">
            Bee Farmer
          </span>
          <h1 className="mt-4 text-3xl font-semibold text-white tracking-wide">
            Dan F&apos;n Gallagher
          </h1>
        </header>

        <div className="my-10 h-px w-full bg-white/10" aria-hidden="true"></div>

        <p className="mb-7 flex items-center gap-2 text-sm text-white/70">
          <span className="inline-flex h-2 w-2 rounded-full bg-neon shadow-accent" aria-hidden="true"></span>
          {BEE_INFO.note}
        </p>

        <div className="relative flex flex-col gap-4">
          <button
            type="button"
            onClick={handleSaveContact}
            className="w-full rounded-2xl bg-neon px-6 py-4 text-base font-extrabold uppercase tracking-[0.3em] text-gunmetal shadow-[0_15px_25px_rgba(57,255,20,0.35)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon animate-jiggle"
          >
            Save Contact
          </button>
        </div>

        <footer className="relative mt-8 border-t border-white/10 pt-5 text-center text-sm text-white/70">
          Built in America, on earth.
          <em className="mt-1 block text-xs italic text-white/80">
            Making relationships built to last, the American Way.
          </em>
        </footer>
      </article>
    </main>
  );
}
