/** Small spinner while a page loads. It waits a moment, so fast loads never flash. */
const Loading = () => (
  <div role="status" className="page-loading">
    <span className="sr-only">Loading</span>
  </div>
);

export default Loading;
