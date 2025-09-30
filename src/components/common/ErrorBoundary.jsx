import React, { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // React will call this if an error happens in child
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  // Optional: log the error (e.g., to server)
  componentDidCatch(error, errorInfo) {
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full flex flex-col items-center justify-center h-[calc(100vh-73px)] p-6 bg-red-50 rounded-lg shadow z-50">
          <h2 className="text-2xl font-bold text-red-600 mb-2">
            ⚠️ Something went wrong.
          </h2>
          <p className="text-red-500">
            Please try again later or contact support.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
