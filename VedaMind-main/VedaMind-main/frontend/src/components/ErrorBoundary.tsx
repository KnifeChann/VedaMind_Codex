import React from 'react';
import { GlassCard } from './GlassCard';
import { AlertTriangle } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />;
      }

      return (
        <GlassCard hover={false} className="p-6 max-w-md mx-auto text-center">
          <AlertTriangle size={48} className="text-veda-coral mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Something went wrong</h3>
          <p className="text-muted text-sm mb-4">
            We encountered an unexpected error. Please try refreshing the page.
          </p>
          <button
            onClick={this.resetError}
            className="btn-primary"
          >
            Try Again
          </button>
          {this.state.error && (
            <details className="mt-4 text-left">
              <summary className="text-xs text-muted cursor-pointer">Error Details</summary>
              <pre className="text-xs bg-black/10 dark:bg-white/10 p-2 rounded mt-2 overflow-auto">
                {this.state.error.stack}
              </pre>
            </details>
          )}
        </GlassCard>
      );
    }

    return this.props.children;
  }
}