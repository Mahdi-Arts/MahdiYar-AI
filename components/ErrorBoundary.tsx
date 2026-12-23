import React from 'react';

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" dir="rtl" className="p-8 text-center">
        <p className="mb-4">مشکلی در نمایش برنامه پیش آمد.</p>
        <button type="button" className="min-h-11 rounded-xl border px-4" onClick={() => window.location.reload()}>
          بارگذاری دوباره
        </button>
      </div>
    );
  }
}
