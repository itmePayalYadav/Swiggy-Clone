"use client";

import Logo from '@/components/common/Logo';
import BaseSheet from '@/components/common/BaseSheet';

const Header = () => {
  return (
    <div className="bg-primary">
      <header className="container py-6 flex items-center justify-between">
        <Logo />
        <BaseSheet/>
      </header>
    </div>
  );
};

export default Header;
