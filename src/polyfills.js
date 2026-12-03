// pdf.js 6 calls Promise.withResolvers as soon as a document opens, and its legacy build does not
// polyfill it. Missing before Chrome 119, Firefox 121, Safari/iOS 17.4 and Node 22.

if (typeof Promise.withResolvers !== "function") {
  Promise.withResolvers = function withResolvers() {
    let resolve, reject;
    const promise = new this((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}
