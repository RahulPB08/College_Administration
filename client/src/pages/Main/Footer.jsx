const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-1">    
      <div className="border-t border-gray-700 pt-5 text-center text-gray-400">
        © {new Date().getFullYear()} Team Cypers. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
