'use client';

import Link from 'next/link';

const Footer = () => {
  return (
    <footer
      className="
        hidden md:flex 
        mx-auto md:w-[700px] lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl 
        flex-wrap justify-between items-center gap-4 
        p-6 md:p-6 
        text-xs 
        transition-colors duration-300
      "
      style={{ backgroundColor: 'var(--bg-color)' }}
    >
      {/* Left side */}
      <div className="flex flex-wrap items-center gap-x-2 font-medium" style={{ color: 'var(--text-color)' }}>
        <span>+254 716 909 815</span>
        <span className="text-blue-500 dark:text-blue-400 text-[10px]">|</span>
        <span>georgeralak@gmail.com</span>
        <span className="text-blue-500 dark:text-blue-400 text-[10px]">|</span>
        <a
          href="https://www.linkedin.com/in/george-s-ralak-28051552/"
          target="_blank"
          rel="noopener noreferrer"
          className="group border-b border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          LinkedIn
        </a>
        <span className="text-blue-500 dark:text-blue-400 text-[10px]">|</span>
        <a
          href="https://www.behance.net/georgeralak"
          target="_blank"
          rel="noopener noreferrer"
          className="group border-b border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Behance
        </a>
        <span className="text-blue-500 dark:text-blue-400 text-[10px]">|</span>
        <a
          href="https://dribbble.com/sid_ralak"
          target="_blank"
          rel="noopener noreferrer"
          className="group border-b border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Dribbble
        </a>
      </div>

      {/* Right side */}
      <div className="text-center md:text-right w-full md:w-auto mt-4 md:mt-0">
        <p className="font-medium" style={{ color: 'var(--text-color)' }}>
          Developed by{' '}
          <Link
            href="mailto:wallaceralak@gmail.com"
            className="text-orange-600 dark:text-orange-400 border-b border-orange-600 dark:border-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
          >
            Wallace Ralak
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;