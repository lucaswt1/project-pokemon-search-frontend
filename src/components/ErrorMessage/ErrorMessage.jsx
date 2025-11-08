import './ErrorMessage.css';

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message">
      <div className="error-message__container">
        <div className="error-message__icon">⚠️</div>
        <h3 className="error-message__title">Oops!</h3>
        <p className="error-message__text">{message}</p>
        {onRetry && (
          <button 
            className="error-message__button"
            onClick={onRetry}
            type="button"
          >
            Tentar Novamente
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorMessage;
