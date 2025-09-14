function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-white">⚛️ React Practice</span>
        </div>
        <p className="text-sm text-gray-400 mt-4 md:mt-0">
          Learning React step by step — one hook at a time!
        </p>
        <p className="text-sm text-gray-500 mt-4 md:mt-0">
          © {new Date().getFullYear()} React Practice. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
