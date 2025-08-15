import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err, info) {
    console.error("Unhandled error:", err, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container my-4">
          <h1>Something went wrong.</h1>
          <p>Try refreshing the page. If the problem persists, check your Firebase config.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
