import { Component } from 'react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { ROUTES } from '@/config/routes'

export default class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-xl border border-wisteria/70 bg-white p-8 text-center sm:p-12">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
              Unexpected Issue
            </p>
            <h1 className="mt-3 font-display text-4xl text-ink">
              Something went wrong
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              We encountered an unexpected error loading this view. Return home or reload the
              page to continue browsing ÉLORA.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                to={ROUTES.home}
                onClick={() => this.setState({ hasError: false })}
              >
                Back to home
              </Button>
              <Button
                variant="secondary"
                onClick={() => window.location.reload()}
              >
                Reload page
              </Button>
            </div>
          </div>
        </Container>
      )
    }

    return this.props.children
  }
}
