export function getCurrentTime(request: Request): Date {
  if (process.env.TEST_MODE === "1") {
    const headerTime = request.headers.get("x-test-now-ms");
    if (headerTime) {
      return new Date(Number(headerTime));
    }
  }
  return new Date();
}
