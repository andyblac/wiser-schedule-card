// Load the History panel's own chunk without mounting it or navigating away.
// HA does not expose a public loader for this component; keep this internal
// route-loader dependency guarded so an HA change gives a retryable error.
let loading: Promise<void> | undefined;
export function loadHaHistoryPicker(): Promise<void> {
  if (customElements.get('ha-date-range-nav')) return Promise.resolve();
  if (!loading) {
    loading = (async () => {
      const resolver = customElements.get('partial-panel-resolver') as
        | (CustomElementConstructor & {
            prototype: {
              _getRoutes?: (panels: Record<string, unknown>) => {
                routes?: Record<string, { load?: () => Promise<unknown> }>;
              };
            };
          })
        | undefined;
      const load = resolver?.prototype._getRoutes?.({
        history: { component_name: 'history', url_path: 'history' },
      }).routes?.history?.load;
      if (!load) throw new Error('Home Assistant History picker loader is unavailable');
      await load();
      if (!customElements.get('ha-date-range-nav')) throw new Error('Home Assistant History picker is unavailable');
    })().catch((error) => {
      loading = undefined;
      throw error;
    });
  }
  return loading;
}
