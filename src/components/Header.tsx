export default function Header() {
  return (
    <div className="max-w-(--window-max-width) w-full border-0 md:border-x border-frame border-dashed flex items-center justify-between px-3">
      <div className="flex items-center gap-3">
        <img src="favicon.svg" className="w-7 h-7" />
        <h3 className="text-xl font-bold">Copernicus</h3>
      </div>
      <div className="h-full items-center">
        <button className="text-sm h-full bg-accent-100 hover:bg-primary hover:text-background px-4 transition-colors duration-200">
          Sign In
        </button>
      </div>
    </div>
  );
}
