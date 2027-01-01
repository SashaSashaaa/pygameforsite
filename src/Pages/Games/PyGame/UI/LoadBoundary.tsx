import type { ReactNode } from "react";
import { Component } from "react";

type Props = { message: string; retry: string; children: ReactNode };

export default class LoadBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="screen waiting" role="alert">
        <p>{this.props.message}</p>
        <button type="button" className="button button-main" onClick={() => window.location.reload()}>
          {this.props.retry}
        </button>
      </main>
    );
  }
}
