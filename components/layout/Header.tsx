"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AuthModals, useAuthModals } from "@/components/auth/AuthModals";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const {
    loginOpen,
    signupOpen,
    handleOpenLogin,
    handleOpenSignup,
    handleClose,
    setLoginOpen,
    setSignupOpen,
  } = useAuthModals();

  useEffect(() => {
    document.body.style.overflow = isNavOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isNavOpen]);

  const handleCloseNav = () => setIsNavOpen(false);

  const handleOpenLoginWithNav = () => {
    handleCloseNav();
    handleOpenLogin();
  };

  const handleOpenSignupWithNav = () => {
    handleCloseNav();
    handleOpenSignup();
  };

  const handleCloseAll = () => {
    handleCloseNav();
    handleClose();
  };

  return (
    <header className="site-header">
      <h1>Travel Haven</h1>
      <button
        id="open"
        type="button"
        className="menu-open"
        onClick={() => setIsNavOpen(true)}
        aria-expanded={isNavOpen}
        aria-controls="nav"
        aria-label="Open menu"
      >
        <MenuIcon />
      </button>

      {isNavOpen ? (
        <button
          type="button"
          className="nav-backdrop"
          aria-label="Close menu backdrop"
          onClick={handleCloseNav}
          tabIndex={0}
        />
      ) : null}

      <nav id="nav" className={cn("nav", isNavOpen && "is-open")}>
        <button
          type="button"
          id="close"
          className="menu-close"
          onClick={handleCloseAll}
          aria-label="Close menu"
        >
          <CloseMenuIcon />
        </button>
        <ul className="nav-list">
          <li>
            <Link href="/" prefetch onClick={handleCloseNav}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/destinies" prefetch onClick={handleCloseNav}>
              Destinies
            </Link>
          </li>
          <li>
            <Button onClick={handleOpenLoginWithNav}>Log in</Button>
          </li>
          <li>
            <Button onClick={handleOpenSignupWithNav}>Sign up</Button>
          </li>
        </ul>
      </nav>

      <AuthModals
        loginOpen={loginOpen}
        signupOpen={signupOpen}
        onLoginOpenChange={setLoginOpen}
        onSignupOpenChange={setSignupOpen}
      />
    </header>
  );
};

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden>
    <path fill="#000" d="M2 18h20v-2H2v2zM2 13h20v-2H2v2zM2 6v2h20V6H2z" />
  </svg>
);

const CloseMenuIcon = () => (
  <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden>
    <path
      fill="#ffff"
      d="M19 6.4L17.6 5L12 10.6L6.4 5L5 6.4l5.6 5.6L5 17.6l1.4 1.4l5.6-5.6l5.6 5.6l1.4-1.4l-5.6-5.6L19 6.4z"
    />
  </svg>
);
