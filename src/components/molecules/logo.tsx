import Image from 'next/image';

const Logo = () => {
  return (
    <div className="flex gap-2 items-center">
      <Image width={24} height={29} alt="assistX" src={`/assets/logo/logo.svg`} />
      <div className="">
        <p className="text-lg text-neutral-300 font-semibold">Config</p>
        <p className="text-sm text-neutral-300">Dashboard AI by AssistX</p>
      </div>
    </div>
  );
};

export default Logo;
