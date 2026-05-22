"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type AuthModalsProps = {
  loginOpen: boolean;
  signupOpen: boolean;
  onLoginOpenChange: (open: boolean) => void;
  onSignupOpenChange: (open: boolean) => void;
};

export const AuthModals = ({
  loginOpen,
  signupOpen,
  onLoginOpenChange,
  onSignupOpenChange,
}: AuthModalsProps) => {
  const handleLoginChange = (open: boolean) => {
    onLoginOpenChange(open);
    if (open) {
      onSignupOpenChange(false);
    }
  };

  const handleSignupChange = (open: boolean) => {
    onSignupOpenChange(open);
    if (open) {
      onLoginOpenChange(false);
    }
  };

  return (
    <>
      <Dialog open={loginOpen} onOpenChange={handleLoginChange}>
        <DialogContent aria-labelledby="login-title">
          <DialogHeader>
            <DialogTitle id="login-title">LOG IN</DialogTitle>
            <form>
              <AuthFields includeName />
              <div className="form-popup__center flex justify-center">
                <Button type="submit">Start</Button>
              </div>
            </form>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={signupOpen} onOpenChange={handleSignupChange}>
        <DialogContent aria-labelledby="signup-title">
          <DialogHeader>
            <DialogTitle id="signup-title">SIGN UP</DialogTitle>
            <form>
              <AuthFields />
              <a
                href="#"
                className="form-popup__forget mb-2.5 block text-center text-xs text-brand-dark underline hover:opacity-80"
              >
                Forgot Password
              </a>
              <div className="form-popup__center flex justify-center">
                <Button type="submit">Start</Button>
              </div>
            </form>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

const AuthFields = ({ includeName = false }: { includeName?: boolean }) => (
  <>
    {includeName && (
      <>
        <label className="visually-hidden" htmlFor="login-name">
          Enter your name
        </label>
        <input
          id="login-name"
          className="auth-field"
          required
          type="text"
          name="name"
          placeholder="Name"
        />
        <label className="visually-hidden" htmlFor="login-last-name">
          Enter your last name
        </label>
        <input
          id="login-last-name"
          className="auth-field"
          required
          type="text"
          name="last-name"
          placeholder="Last name"
        />
      </>
    )}
    <label className="visually-hidden" htmlFor="auth-email">
      Enter your email
    </label>
    <input
      id="auth-email"
      className="auth-field"
      required
      type="email"
      name="email"
      placeholder="Email"
    />
    <label className="visually-hidden" htmlFor="auth-password">
      Enter your password
    </label>
    <input
      id="auth-password"
      className="auth-field auth-field--last"
      required
      type="password"
      name="password"
      placeholder="Password"
    />
  </>
);

export const useAuthModals = () => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

  const handleOpenLogin = () => {
    setSignupOpen(false);
    setLoginOpen(true);
  };

  const handleOpenSignup = () => {
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const handleClose = () => {
    setLoginOpen(false);
    setSignupOpen(false);
  };

  return {
    loginOpen,
    signupOpen,
    handleOpenLogin,
    handleOpenSignup,
    handleClose,
    setLoginOpen,
    setSignupOpen,
  };
};
