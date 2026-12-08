import createCompiler from '/api/web-compiler';

let compiler;
self.onmessage = async ({ data }) => {
  try {
    if (typeof data !== 'string' || new TextEncoder().encode(data).length > 131072) throw new Error('Web source must be at most 128 KiB.');
    compiler ||= await createCompiler();
    const result = JSON.parse(compiler.ccall('se_web_compile', 'string', ['string'], [data]));
    self.postMessage(result);
  } catch (error) {
    self.postMessage({ error: error instanceof Error ? error.message : String(error) });
  }
};
