import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex flex-col items-center">
      <div className="mb-5" style={{ height: '88px', width: 'auto', maxWidth: '140px', margin: '0 auto 20px auto' }}>
          <Image
            src="https://i.imgur.com/o6lS0jR.png"
            alt="Método Sono Militar Logo"
            width={88}
            height={88}
            className="block h-[88px] w-auto"
            style={{ objectFit: 'contain' }}
          />
      </div>
      <h1 className="text-2xl font-bold text-foreground font-headline">Método Sono Militar</h1>
    </div>
  );
}
