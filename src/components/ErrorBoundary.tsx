import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected interface error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F7] text-[#1C1A18] flex items-center justify-center px-6">
          <div className="max-w-md w-full border border-[#E6E2DC] bg-white p-8 text-center">
            <h1 className="font-display text-2xl font-medium tracking-tight mb-3">
              D&apos; Color Nation
            </h1>
            <p className="text-sm text-[#66615B] leading-relaxed mb-6">
              Something interrupted the studio interface. Please reload to continue your visit.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 text-sm font-medium bg-[#1C1A18] text-white hover:bg-[#332F2B] transition-colors"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
