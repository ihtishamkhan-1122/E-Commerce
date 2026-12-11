import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080808] text-[#F5F0E7] flex flex-col items-center justify-center px-6 text-center">
          <p className="text-xs uppercase tracking-[0.34em] text-[#D6B56D] mb-3">Ihtisham Perfumes</p>
          <h1 className="font-serif text-4xl mb-4">Something went wrong</h1>
          <p className="text-sm text-[#F5F0E7]/70 max-w-md mb-6">
            An unexpected display error occurred. Please reload the page to return to the fragrance showroom.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-7 py-3 rounded-full bg-[#D6B56D] text-[#080808] font-semibold text-xs uppercase tracking-[0.2em]"
          >
            Reload Showroom
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
