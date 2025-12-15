import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div style={{ height: '40px', width: 'auto' }}>
          <Image
            src="https://i.imgur.com/o6lS0jR.png"
            alt="Método Sono Militar Logo"
            width={40}
            height={40}
            className="block h-10 w-auto"
            style={{ objectFit: 'contain' }}
          />
      </div>
      <h1 className="hidden text-xl font-bold text-foreground font-headline sm:block">Método Sono Militar</h1>
    </div>
  );
}
