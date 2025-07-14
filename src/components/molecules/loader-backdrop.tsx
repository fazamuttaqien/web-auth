import { Spinner } from '../ui/spinner';

export function LoaderBackdrop() {
  return (
    <div className="fixed z-[99] inset-0 w-full h-full top-0 left-0 flex justify-center items-center">
      <div className="fixed inset-0 bg-slate-950 opacity-30 z-[99]" />
      <div className="fixed z-[99]">
        <Spinner />
      </div>
    </div>
  );
}
