import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}


interface ErrorBoundaryProps extends React.PropsWithChildren<{}> {}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // You can log error info here if needed
    // console.error(error, errorInfo);
  }

  render() {
    const children = (this as any).props.children;
    if (this.state.hasError) {
      return (
        <div style={{ padding: 32, textAlign: "center" }}>
          <h1>Something went wrong.</h1>
          <pre style={{ color: "#c00" }}>{this.state.error?.message}</pre>
        </div>
      );
    }
    return children;
  }
}
