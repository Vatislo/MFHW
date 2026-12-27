import { Component } from 'react';
import { createPortal } from 'react-dom';
import { Alert } from './Alert.jsx';
import { Button } from './ui/button.jsx';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      error: null,
    };
    this.handleRetry = this.handleRetry.bind(this);
  }

  static getDerivedStateFromError(error) {
    return { error: true };
  }

  componentDidCatch(error, info) {
    console.error('Ошибка в ErrorBoundary:', error, info);
  }

  handleRetry() {
    this.setState(() => ({
      error: null,
    }));
  }

  render() {
    if (this.state.error) {
      const fallbackContent = (
        <div className="unBlock flex flex-col items-center gap-2">
          <Alert>
            {this.props.fallbackMessage || 'Не удалось загрузить погоду'}: {this.state.error.message}
          </Alert>
          <Button variant="outline" onClick={this.handleRetry}>
            Попробовать ещё раз
          </Button>
        </div>
      );

      return document.querySelector('#main-box') ? createPortal(fallbackContent, document.querySelector('#main-box')) : fallbackContent;
    }

    return <>{this.props.children}</>;
  }
}
