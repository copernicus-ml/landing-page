export default function Footer() {
  return (
    <div className="max-w-(--window-max-width) w-full border-0 md:border-x border-frame border-dashed px-4 flex items-center">
      <p>Copernicus ML © {new Date().getFullYear()}</p>
    </div>
  );
}
