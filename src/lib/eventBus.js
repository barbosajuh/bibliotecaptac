/**
 * Cria um barramento de eventos simples no padrão Observer.
 * @returns {{ subscribe: Function, emit: Function }}
 */
function createEventBus() {
  const listeners = new Map();

  /**
   * Inscreve um ouvinte para um evento e retorna a função de cancelamento.
   * @param {string} eventName
   * @param {Function} callback
   * @returns {Function}
   */
  function subscribe(eventName, callback) {
    if (!listeners.has(eventName)) {
      listeners.set(eventName, new Set());
    }
    const eventListeners = listeners.get(eventName);
    eventListeners.add(callback);

    // Retorna unsubscribe para evitar inscrições duplicadas no cleanup do useEffect
    return () => {
      eventListeners.delete(callback);
      if (eventListeners.size === 0) {
        listeners.delete(eventName);
      }
    };
  }

  /**
   * Emite um payload para todos os ouvintes inscritos no evento.
   * @param {string} eventName
   * @param {*} payload
   */
  function emit(eventName, payload) {
    const eventListeners = listeners.get(eventName);
    if (!eventListeners) return;

    eventListeners.forEach((callback) => {
      callback(payload);
    });
  }

  return { subscribe, emit };
}

export const eventBus = createEventBus();