import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Image
        src="https://i.imgur.com/o6lS0jR.png"
        alt="Método Sono Militar Logo"
        width={64}
        height={64}
        className="h-16 w-16"
      />
      <h1 className="text-2xl font-bold text-foreground font-headline">Método Sono Militar</h1>
    </div>
  );
}
